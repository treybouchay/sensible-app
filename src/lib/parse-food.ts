import { lookupFoodWithScore, searchFoodMatches } from "./foods";
import type { Macros, MealType, ParseFoodResponse, ParsedFoodItem } from "./types";
import { hasMacros, sumMacros } from "./types";

const WORD_NUMBERS: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  half: 0.5,
  quarter: 0.25,
  couple: 2,
  few: 3,
};

const MEAL_KEYWORDS: Record<MealType, string[]> = {
  breakfast: ["breakfast", "this morning", "for breakfast"],
  lunch: ["lunch", "for lunch", "at lunch"],
  dinner: ["dinner", "for dinner", "supper", "tonight"],
  snack: ["snack", "as a snack", "for a snack"],
  other: [],
};

function detectMeal(text: string): MealType {
  const lower = text.toLowerCase();
  for (const [meal, keywords] of Object.entries(MEAL_KEYWORDS) as [MealType, string[]][]) {
    if (meal === "other") continue;
    if (keywords.some((kw) => lower.includes(kw))) return meal;
  }
  return "other";
}

function stripMealPhrases(text: string): string {
  let result = text.toLowerCase();
  for (const keywords of Object.values(MEAL_KEYWORDS)) {
    for (const kw of keywords) {
      result = result.replace(new RegExp(`\\b${kw}\\b`, "gi"), " ");
    }
  }
  return result.replace(/\s+/g, " ").trim();
}

function parseQuantity(segment: string): { quantity: number; remainder: string } {
  const trimmed = segment.trim();
  const numericMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s+(.+)$/);
  if (numericMatch) {
    return { quantity: parseFloat(numericMatch[1]), remainder: numericMatch[2] };
  }

  const words = trimmed.split(/\s+/);
  const first = words[0]?.toLowerCase();
  if (first && first in WORD_NUMBERS) {
    return {
      quantity: WORD_NUMBERS[first],
      remainder: words.slice(1).join(" "),
    };
  }

  return { quantity: 1, remainder: trimmed };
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

function splitSegments(text: string): string[] {
  return text
    .split(/\s*(?:,| and | with | plus )\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function getFoodSegments(transcript: string): string[] {
  return splitSegments(stripMealPhrases(transcript));
}

export function parseSingleSegment(segment: string): ParsedFoodItem | null {
  return parseSingleSegmentWithConfidence(segment)?.item ?? null;
}

export function parseSingleSegmentWithConfidence(
  segment: string
): { item: ParsedFoodItem; score: number } | null {
  const parsed = parseSegment(segment);
  if (!parsed) return null;
  return { item: parsed.item, score: parsed.score };
}

function parseSegment(segment: string): { item: ParsedFoodItem; score: number } | null {
  const cleaned = segment
    .replace(/\b(for|had|ate|eating|i|my|some|the)\b/gi, " ")
    .replace(/\b(slices?|cups?|glasses?|bottles?|servings?|pieces?|tablespoons?|teaspoons?|tbsp|tsp)\s+of\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return null;

  const { quantity, remainder } = parseQuantity(cleaned);
  let match = lookupFoodWithScore(remainder);
  let score = match?.score ?? 0;

  if (!match) {
    const matches = searchFoodMatches(cleaned, 1);
    if (matches[0]) {
      match = { food: matches[0].food, score: matches[0].score };
      score = matches[0].score;
    }
  }

  if (!match) return null;

  const food = match.food;
  const calories = Math.round(food.caloriesPerServing * quantity);
  const qtyLabel = quantity === 1 ? "" : `${quantity}× `;

  return {
    score,
    item: {
      name: food.name,
      quantity,
      servingDescription: `${qtyLabel}${food.servingDescription}`,
      calories,
      macros: food.macrosPerServing ? scaleMacros(food.macrosPerServing, quantity) : undefined,
    },
  };
}

export function parseFoodTranscript(transcript: string): ParseFoodResponse {
  const meal = detectMeal(transcript);
  const stripped = stripMealPhrases(transcript);
  const segments = splitSegments(stripped);

  const items: ParsedFoodItem[] = [];
  const unmatched: string[] = [];

  for (const segment of segments) {
    const parsed = parseSegment(segment);
    if (parsed) {
      items.push(parsed.item);
    } else if (segment.length > 2) {
      unmatched.push(segment);
    }
  }

  const totalCalories = items.reduce((sum, item) => sum + item.calories, 0);
  const totalMacros = sumMacros(items);

  return {
    meal,
    items,
    totalCalories,
    totalMacros: hasMacros(totalMacros) ? totalMacros : undefined,
    unmatched,
  };
}
