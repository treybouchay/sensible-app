import { withParseCache, getParseCache } from "./parse-cache";
import type { MealType, Macros, ParsedFoodItem, ParseFoodResponse } from "./types";
import { sumMacros } from "./types";

const SYSTEM_PROMPT = `You are a nutrition expert. Parse what someone ate into accurate US nutrition label data.

Rules:
- Use real branded product nutrition when possible (Fairlife, Chipotle, Quest, etc.).
- Split compound meals into separate line items.
- quantity × per-serving values must match totals in calories and macros.
- All macro values are grams except sodium (milligrams).
- Round calories to integers, macros to 1 decimal.

Return JSON only:
{
  "meal": "breakfast" | "lunch" | "dinner" | "snack" | "other",
  "items": [
    {
      "name": "Fairlife Chocolate Milk",
      "quantity": 1,
      "servingDescription": "1 bottle (14 fl oz)",
      "calories": 230,
      "macros": {
        "protein": 13,
        "carbs": 14,
        "fat": 4.5,
        "fiber": 0,
        "sugar": 12,
        "sodium": 280
      }
    }
  ],
  "unmatched": []
}`;

interface AiItem extends ParsedFoodItem {
  macros?: Macros;
}

interface AiParseResult {
  meal?: MealType;
  items?: AiItem[];
  unmatched?: string[];
}

export type AiParseOutcome =
  | { ok: true; data: ParseFoodResponse }
  | { ok: false; error: string };

const GEMINI_MODELS = ["gemini-2.0-flash", "gemini-1.5-flash"];

function friendlyGeminiError(message: string): string {
  const lower = message.toLowerCase();
  if (
    lower.includes("quota") ||
    lower.includes("rate") ||
    lower.includes("resource_exhausted") ||
    lower.includes("retry in")
  ) {
    return "AI lookup is temporarily rate-limited. Used backup sources instead.";
  }
  return message.length > 100 ? "AI lookup failed. Used backup sources instead." : message;
}

export async function parseWithGemini(transcript: string): Promise<AiParseOutcome> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "No Gemini API key configured." };
  }

  const cached = getParseCache<AiParseOutcome>("gemini", transcript);
  if (cached) return cached;

  const result = await requestGemini(apiKey, transcript);
  if (result.ok) {
    await withParseCache("gemini", transcript, async () => result);
  }
  return result;
}

async function requestGemini(apiKey: string, transcript: string): Promise<AiParseOutcome> {
  let lastError = "Gemini request failed.";

  for (const model of GEMINI_MODELS) {
    const outcome = await callGemini(apiKey, model, transcript);
    if (outcome.ok) return outcome;
    lastError = outcome.error;
    if (!isRateLimitError(outcome.error)) break;
  }

  return { ok: false, error: friendlyGeminiError(lastError) };
}

function isRateLimitError(message: string): boolean {
  const lower = message.toLowerCase();
  return lower.includes("quota") || lower.includes("rate") || lower.includes("resource_exhausted");
}

async function callGemini(apiKey: string, model: string, transcript: string): Promise<AiParseOutcome> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: `${SYSTEM_PROMPT}\n\nUser ate: ${transcript}` }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Gemini parse error (${model}):`, body);
    try {
      const err = JSON.parse(body) as { error?: { message?: string; status?: string } };
      return { ok: false, error: err.error?.message ?? "Gemini request failed." };
    } catch {
      return { ok: false, error: "Gemini request failed." };
    }
  }

  const data = await res.json();
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) return { ok: false, error: "Empty response from Gemini." };

  try {
    const parsed = JSON.parse(content) as AiParseResult;
    const items = (parsed.items ?? []).map(normalizeItem).filter(Boolean) as ParsedFoodItem[];
    if (items.length === 0) {
      return { ok: false, error: "Could not parse that food description." };
    }

    return {
      ok: true,
      data: {
        meal: parsed.meal ?? "other",
        items,
        totalCalories: items.reduce((s, i) => s + i.calories, 0),
        totalMacros: sumMacros(items),
        unmatched: parsed.unmatched ?? [],
        source: "gemini",
      },
    };
  } catch {
    return { ok: false, error: "Invalid response from Gemini." };
  }
}

function normalizeItem(item: AiItem): ParsedFoodItem | null {
  if (!item.name || !item.calories) return null;

  const macros = item.macros
    ? {
        protein: round1(item.macros.protein),
        carbs: round1(item.macros.carbs),
        fat: round1(item.macros.fat),
        fiber: item.macros.fiber != null ? round1(item.macros.fiber) : undefined,
        sugar: item.macros.sugar != null ? round1(item.macros.sugar) : undefined,
        sodium: item.macros.sodium != null ? Math.round(item.macros.sodium) : undefined,
      }
    : undefined;

  return {
    name: item.name,
    quantity: item.quantity || 1,
    servingDescription: item.servingDescription || "1 serving",
    calories: Math.round(item.calories),
    macros,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
