import { withParseCache } from "./parse-cache";
import type { Macros, ParsedFoodItem } from "./types";

interface UsdaNutrient {
  nutrientName?: string;
  value?: number;
  unitName?: string;
}

interface UsdaFood {
  description?: string;
  servingSize?: number;
  servingSizeUnit?: string;
  foodNutrients?: UsdaNutrient[];
}

interface UsdaSearchResponse {
  foods?: UsdaFood[];
}

function nutrientValue(nutrients: UsdaNutrient[], ...names: string[]): number | undefined {
  for (const name of names) {
    const n = nutrients.find((x) => x.nutrientName?.toLowerCase() === name.toLowerCase());
    if (n?.value != null) return n.value;
  }
  return undefined;
}

function toParsedItem(food: UsdaFood): ParsedFoodItem | null {
  const nutrients = food.foodNutrients ?? [];
  const calories = nutrientValue(nutrients, "Energy", "Energy (Atwater General Factors)", "Energy (Atwater Specific Factors)");
  if (!calories || calories <= 0) return null;

  const protein = nutrientValue(nutrients, "Protein") ?? 0;
  const carbs = nutrientValue(nutrients, "Carbohydrate, by difference") ?? 0;
  const fat = nutrientValue(nutrients, "Total lipid (fat)") ?? 0;
  const fiber = nutrientValue(nutrients, "Fiber, total dietary");
  const sugar = nutrientValue(nutrients, "Sugars, total including NLEA", "Total Sugars");
  const sodium = nutrientValue(nutrients, "Sodium, Na");

  const serving =
    food.servingSize && food.servingSizeUnit
      ? `${food.servingSize} ${food.servingSizeUnit}`
      : "1 serving";

  const macros: Macros = {
    protein: round1(protein),
    carbs: round1(carbs),
    fat: round1(fat),
    fiber: fiber != null ? round1(fiber) : undefined,
    sugar: sugar != null ? round1(sugar) : undefined,
    sodium: sodium != null ? Math.round(sodium) : undefined,
  };

  return {
    name: food.description?.trim() || "Unknown food",
    quantity: 1,
    servingDescription: serving,
    calories: Math.round(calories),
    macros,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function pickBestUsdaFood(foods: UsdaFood[], query: string): UsdaFood | null {
  const q = query.toLowerCase();
  const qWords = q.split(/\s+/).filter((w) => w.length > 2);

  let best: UsdaFood | null = null;
  let bestScore = -1;

  for (const food of foods) {
    const label = (food.description ?? "").toLowerCase();
    let score = 0;
    for (const word of qWords) {
      if (label.includes(word)) score += word.length;
    }
    if (label.startsWith(q)) score += 50;
    if (label === q) score += 200;

    if (score > bestScore) {
      bestScore = score;
      best = food;
    }
  }

  return bestScore > 0 ? best : foods[0] ?? null;
}

async function fetchUsda(query: string): Promise<ParsedFoodItem | null> {
  const apiKey = process.env.USDA_API_KEY || "DEMO_KEY";
  const url = new URL("https://api.nal.usda.gov/fdc/v1/foods/search");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("query", query);
  url.searchParams.set("pageSize", "8");
  url.searchParams.set("dataType", "Foundation,SR Legacy,Survey (FNDDS),Branded");

  try {
    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) return null;

    const data = (await res.json()) as UsdaSearchResponse;
    const foods = (data.foods ?? []).filter((f) => (f.foodNutrients?.length ?? 0) > 0);
    if (foods.length === 0) return null;

    const best = pickBestUsdaFood(foods, query);
    if (!best) return null;

    return toParsedItem(best);
  } catch {
    return null;
  }
}

export async function lookupUsda(query: string): Promise<ParsedFoodItem | null> {
  if (!query.trim()) return null;
  return withParseCache("usda", query, () => fetchUsda(query));
}
