import { withParseCache } from "./parse-cache";
import type { Macros, ParsedFoodItem } from "./types";

interface OffNutriments {
  "energy-kcal_serving"?: number;
  "energy-kcal"?: number;
  "energy-kcal_100g"?: number;
  proteins_serving?: number;
  carbohydrates_serving?: number;
  fat_serving?: number;
  fiber_serving?: number;
  sugars_serving?: number;
  sodium_serving?: number;
  proteins_100g?: number;
  carbohydrates_100g?: number;
  fat_100g?: number;
  fiber_100g?: number;
  sugars_100g?: number;
  sodium_100g?: number;
}

interface OffProduct {
  product_name?: string;
  brands?: string;
  serving_size?: string;
  nutriments?: OffNutriments;
}

interface OffSearchResponse {
  products?: OffProduct[];
}

export async function lookupOpenFoodFacts(query: string): Promise<ParsedFoodItem | null> {
  if (!query.trim()) return null;
  return withParseCache("off", query, () => fetchOpenFoodFacts(query));
}

async function fetchOpenFoodFacts(query: string): Promise<ParsedFoodItem | null> {
  const url = new URL("https://world.openfoodfacts.org/cgi/search.pl");
  url.searchParams.set("search_terms", query);
  url.searchParams.set("search_simple", "1");
  url.searchParams.set("action", "process");
  url.searchParams.set("json", "1");
  url.searchParams.set("page_size", "10");

  try {
    const res = await fetch(url.toString(), {
      headers: { "User-Agent": "SensibleApp/1.0" },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = (await res.json()) as OffSearchResponse;
    const products = (data.products ?? []).filter((p) => getCalories(p) > 0);
    if (products.length === 0) return null;

    const product = pickBestProduct(products, query);
    if (!product) return null;

    const calories = getCalories(product);
    const name = formatName(product, query);
    const serving = product.serving_size?.trim() || "1 serving";
    const macros = extractMacros(product);

    return {
      name,
      quantity: 1,
      servingDescription: serving,
      calories: Math.round(calories),
      macros,
    };
  } catch {
    return null;
  }
}

function pickBestProduct(products: OffProduct[], query: string): OffProduct | null {
  const q = query.toLowerCase();
  const qWords = q.split(/\s+/).filter((w) => w.length > 2);

  let best: OffProduct | null = null;
  let bestScore = -1;

  for (const p of products) {
    const label = `${p.brands ?? ""} ${p.product_name ?? ""}`.toLowerCase();
    let score = 0;
    for (const word of qWords) {
      if (label.includes(word)) score += 3;
    }
    if (q.includes("fairlife") && label.includes("fairlife")) score += 10;
    if (q.includes("chocolate") && label.includes("chocolate")) score += 2;
    if (getCalories(p) > 0) score += 1;

    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }

  return best;
}

function formatName(product: OffProduct, query: string): string {
  const brand = product.brands?.split(",")[0]?.trim();
  const productName = product.product_name?.trim();
  if (brand && productName && !productName.toLowerCase().includes(brand.toLowerCase())) {
    return `${brand} ${productName}`;
  }
  return productName || brand || query;
}

function getCalories(product: OffProduct): number {
  const n = product.nutriments;
  if (!n) return 0;
  return n["energy-kcal_serving"] ?? n["energy-kcal"] ?? n["energy-kcal_100g"] ?? 0;
}

function extractMacros(product: OffProduct): Macros | undefined {
  const n = product.nutriments;
  if (!n) return undefined;

  const protein = n.proteins_serving ?? n.proteins_100g;
  const carbs = n.carbohydrates_serving ?? n.carbohydrates_100g;
  const fat = n.fat_serving ?? n.fat_100g;

  if (protein == null && carbs == null && fat == null) return undefined;

  return {
    protein: round1(protein ?? 0),
    carbs: round1(carbs ?? 0),
    fat: round1(fat ?? 0),
    fiber: n.fiber_serving != null ? round1(n.fiber_serving) : undefined,
    sugar: n.sugars_serving != null ? round1(n.sugars_serving) : undefined,
    sodium: n.sodium_serving != null ? Math.round(n.sodium_serving * 1000) : undefined,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
