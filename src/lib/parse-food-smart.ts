import { parseWithGemini } from "./ai-parse-food";
import { HIGH_CONFIDENCE_SCORE } from "./foods";
import { lookupOpenFoodFacts } from "./open-food-facts";
import { getFoodSegments, parseFoodTranscript, parseSingleSegmentWithConfidence } from "./parse-food";
import { lookupUsda } from "./usda-food-data";
import type { Macros, MealType, ParsedFoodItem, ParseFoodResponse } from "./types";
import { hasMacros, sumMacros } from "./types";

export type ParseSource = "local" | "openfoodfacts" | "usda" | "ai" | "gemini" | "mixed";

export interface EnrichedParseFoodResponse extends ParseFoodResponse {
  source: ParseSource;
  warning?: string;
}

function hasGeminiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

function scaleItem(item: ParsedFoodItem, quantity: number): ParsedFoodItem {
  if (quantity <= 1) return item;

  return {
    ...item,
    quantity,
    calories: Math.round(item.calories * quantity),
    servingDescription: `${quantity}× ${item.servingDescription}`,
    macros: item.macros ? scaleMacros(item.macros, quantity) : undefined,
  };
}

function scaleMacros(macros: Macros, quantity: number): Macros {
  return {
    protein: round1(macros.protein * quantity),
    carbs: round1(macros.carbs * quantity),
    fat: round1(macros.fat * quantity),
    fiber: macros.fiber != null ? round1(macros.fiber * quantity) : undefined,
    sugar: macros.sugar != null ? round1(macros.sugar * quantity) : undefined,
    sodium: macros.sodium != null ? Math.round(macros.sodium * quantity) : undefined,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function segmentQuantity(segment: string): number {
  const cleaned = segment.trim();
  const numericMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s+/);
  if (numericMatch) return parseFloat(numericMatch[1]);

  const first = cleaned.split(/\s+/)[0]?.toLowerCase();
  const words: Record<string, number> = {
    a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5,
    six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5,
  };
  return first && first in words ? words[first] : 1;
}

function segmentQuery(segment: string): string {
  return segment
    .replace(/\b(for|had|ate|eating|i|my|some|the)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveSource(sources: Set<ParseSource>): ParseSource {
  if (sources.size > 1) return "mixed";
  if (sources.has("openfoodfacts")) return "openfoodfacts";
  if (sources.has("usda")) return "usda";
  if (sources.has("gemini")) return "gemini";
  return "local";
}

function buildResponse(
  meal: MealType,
  items: ParsedFoodItem[],
  unmatched: string[],
  sources: Set<ParseSource>,
  warning?: string
): EnrichedParseFoodResponse {
  const totals = sumMacros(items);
  return {
    meal,
    items,
    totalCalories: items.reduce((sum, i) => sum + i.calories, 0),
    totalMacros: hasMacros(totals) ? totals : undefined,
    unmatched,
    source: resolveSource(sources),
    warning,
  };
}

async function resolveSegment(segment: string): Promise<{
  item: ParsedFoodItem | null;
  source: ParseSource | null;
}> {
  const qty = segmentQuantity(segment);
  const query = segmentQuery(segment);
  const local = parseSingleSegmentWithConfidence(segment);

  if (local && local.score >= HIGH_CONFIDENCE_SCORE) {
    return { item: local.item, source: "local" };
  }

  const off = await lookupOpenFoodFacts(query);
  if (off) {
    return { item: scaleItem(off, qty), source: "openfoodfacts" };
  }

  const usda = await lookupUsda(query);
  if (usda) {
    return { item: scaleItem(usda, qty), source: "usda" };
  }

  if (local) {
    return { item: local.item, source: "local" };
  }

  return { item: null, source: null };
}

async function resolveBySegments(transcript: string): Promise<EnrichedParseFoodResponse | null> {
  const local = parseFoodTranscript(transcript);
  const segments = getFoodSegments(transcript);
  const items: ParsedFoodItem[] = [];
  const unmatched: string[] = [];
  const sources = new Set<ParseSource>();

  for (const segment of segments) {
    const { item, source } = await resolveSegment(segment);
    if (item && source) {
      items.push(item);
      sources.add(source);
    } else if (segment.length > 2) {
      unmatched.push(segment);
    }
  }

  if (items.length === 0) return null;

  return buildResponse(local.meal, items, unmatched, sources);
}

async function tryOnlineWhole(transcript: string, meal: MealType): Promise<EnrichedParseFoodResponse | null> {
  const off = await lookupOpenFoodFacts(transcript);
  if (off) {
    return buildResponse(meal, [off], [], new Set(["openfoodfacts"]));
  }

  const usda = await lookupUsda(transcript);
  if (usda) {
    return buildResponse(meal, [usda], [], new Set(["usda"]));
  }

  return null;
}

function needsGemini(
  local: ParseFoodResponse,
  segmented: EnrichedParseFoodResponse | null
): boolean {
  if (segmented) {
    return segmented.unmatched.length > 0;
  }
  return local.items.length === 0 || local.unmatched.length > 0;
}

export async function parseFoodSmart(transcript: string): Promise<EnrichedParseFoodResponse> {
  const local = parseFoodTranscript(transcript);
  let warning: string | undefined;

  // 1. Complete local match (no internet)
  if (local.items.length > 0 && local.unmatched.length === 0) {
    return { ...local, source: "local" };
  }

  // 2. Per-segment: local → Open Food Facts → USDA
  const segmented = await resolveBySegments(transcript);
  if (segmented && segmented.unmatched.length === 0) {
    return segmented;
  }

  // 3. Whole-transcript online lookup if segments found nothing
  if (!segmented || segmented.items.length === 0) {
    const online = await tryOnlineWhole(transcript, local.meal);
    if (online) return online;
  }

  // 4. Gemini last — only when local + online didn't fully resolve
  if (hasGeminiKey() && needsGemini(local, segmented)) {
    const ai = await parseWithGemini(transcript);
    if (ai.ok) {
      return { ...ai.data, source: "gemini" };
    }
    warning = ai.error;
  }

  // 5. Return best partial result
  if (segmented && segmented.items.length > 0) {
    return { ...segmented, warning };
  }

  if (local.items.length > 0) {
    return { ...local, source: "local", warning };
  }

  return {
    meal: local.meal,
    items: [],
    totalCalories: 0,
    unmatched: [transcript],
    source: "local",
    warning: warning ?? "Couldn't identify that food. Try a brand and product name.",
  };
}
