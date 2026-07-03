export type MealType = "breakfast" | "lunch" | "dinner" | "snack" | "other";

export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

export interface ParsedFoodItem {
  name: string;
  quantity: number;
  servingDescription: string;
  calories: number;
  macros?: Macros;
}

export interface FoodEntry {
  id: string;
  transcript: string;
  meal: MealType;
  items: ParsedFoodItem[];
  totalCalories: number;
  totalMacros?: Macros;
  source?: "local" | "openfoodfacts" | "usda" | "ai" | "gemini" | "mixed";
  loggedAt: string;
}

export interface DailyLog {
  date: string;
  calorieGoal: number;
  entries: FoodEntry[];
}

export interface ParseFoodResponse {
  meal: MealType;
  items: ParsedFoodItem[];
  totalCalories: number;
  totalMacros?: Macros;
  unmatched: string[];
  source?: "local" | "openfoodfacts" | "usda" | "ai" | "gemini" | "mixed";
  warning?: string;
}

export function sumMacros(items: ParsedFoodItem[]): Macros {
  const raw = items.reduce(
    (acc, item) => {
      const m = item.macros;
      if (!m) return acc;
      return {
        protein: acc.protein + m.protein,
        carbs: acc.carbs + m.carbs,
        fat: acc.fat + m.fat,
        fiber: (acc.fiber ?? 0) + (m.fiber ?? 0),
        sugar: (acc.sugar ?? 0) + (m.sugar ?? 0),
        sodium: (acc.sodium ?? 0) + (m.sodium ?? 0),
      };
    },
    { protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 }
  );

  return {
    protein: roundMacro(raw.protein),
    carbs: roundMacro(raw.carbs),
    fat: roundMacro(raw.fat),
    fiber: raw.fiber ? roundMacro(raw.fiber) : undefined,
    sugar: raw.sugar ? roundMacro(raw.sugar) : undefined,
    sodium: raw.sodium ? Math.round(raw.sodium) : undefined,
  };
}

export function roundMacro(n: number): number {
  return Math.round(n * 10) / 10;
}

export function formatMacroGram(n: number): string {
  const rounded = roundMacro(n);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function hasMacros(m?: Macros): boolean {
  if (!m) return false;
  return m.protein > 0 || m.carbs > 0 || m.fat > 0;
}
