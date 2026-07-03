import type { FoodDefinition } from "./helpers";

const STOP_WORDS = new Set([
  "a", "an", "the", "of", "with", "and", "or", "some", "my", "i", "had", "ate",
  "for", "on", "in", "to", "from", "about", "large", "medium", "small", "extra",
  "serving", "servings", "piece", "pieces", "slice", "slices", "cup", "cups",
  "bowl", "bowls", "plate", "plates", "oz", "ounce", "ounces", "gram", "grams",
]);

const SYNONYMS: Record<string, string> = {
  grill: "grilled",
  grilled: "grilled",
  fry: "fried",
  fries: "fries",
  chips: "fries",
  pop: "soda",
  coke: "soda",
  cola: "soda",
  yoghurt: "yogurt",
  pb: "peanut butter",
  oj: "orange juice",
  mcd: "mcdonalds",
  mcdonald: "mcdonalds",
  macdonalds: "mcdonalds",
  chikfila: "chick fil a",
  chik: "chick",
  chikfil: "chick fil a",
  tbell: "taco bell",
  bk: "burger king",
  dq: "dairy queen",
  ff: "french fries",
  choc: "chocolate",
  avo: "avocado",
  avocados: "avocado",
  nana: "banana",
  taters: "potato",
  spuds: "potato",
};

const MENU_ITEM_WORDS = [
  "wrap", "mcwrap", "burger", "mcflurry", "big mac", "quarter pounder",
  "happy meal", "burrito", "bowl", "combo", "meal", "sandwich", "sub",
  "quesadilla", "nuggets", "mcnuggets", "frappuccino", "latte", "macchiato",
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function expandSynonyms(text: string): string {
  return text
    .split(/\s+/)
    .map((w) => SYNONYMS[w] ?? w)
    .join(" ");
}

function tokenize(text: string): string[] {
  const expanded = expandSynonyms(normalize(text));
  return expanded
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const next = Math.min(row[j] + 1, prev + 1, row[j - 1] + cost);
      row[j - 1] = prev;
      prev = next;
    }
    row[b.length] = prev;
  }
  return row[b.length];
}

function fuzzyWordMatch(queryWord: string, candidateWord: string): boolean {
  if (queryWord === candidateWord) return true;
  if (queryWord.length < 4 || candidateWord.length < 4) return false;
  const maxDist = queryWord.length <= 5 ? 1 : 2;
  return levenshtein(queryWord, candidateWord) <= maxDist;
}

function scoreCandidate(normalized: string, queryTokens: string[], candidate: string, food: FoodDefinition): number {
  const candNorm = expandSynonyms(normalize(candidate));
  if (!candNorm) return 0;

  if (normalized === candNorm) return 20_000 + candNorm.length;
  if (normalized.includes(candNorm)) return 10_000 + candNorm.length;
  if (candNorm.includes(normalized) && normalized.length >= 6) return 8_000 + normalized.length;

  const candTokens = tokenize(candNorm);
  if (candTokens.length === 0 || queryTokens.length === 0) return 0;

  let matchedWeight = 0;
  let matchedCount = 0;

  for (const ct of candTokens) {
    for (const qt of queryTokens) {
      if (ct === qt || fuzzyWordMatch(qt, ct)) {
        matchedWeight += ct.length;
        matchedCount++;
        break;
      }
    }
  }

  if (matchedCount === 0) return 0;

  const coverage = matchedCount / candTokens.length;
  const queryCoverage = matchedCount / queryTokens.length;
  let score = matchedWeight * 10 * coverage;

  if (matchedCount === candTokens.length) score += 500;
  if (matchedCount === queryTokens.length && queryTokens.length >= 2) score += 300;
  if (queryCoverage >= 0.7) score += 200;

  if (food.branded && food.brand) {
    const brandNorm = normalize(food.brand);
    if (normalized.includes(brandNorm)) score += 800;
  }

  return score;
}

function isBrandedQuery(normalized: string, brandKeywords: string[]): boolean {
  return brandKeywords.some((b) => normalized.includes(b));
}

function isMenuItemQuery(normalized: string): boolean {
  return MENU_ITEM_WORDS.some((w) => normalized.includes(w));
}

export function buildBrandKeywords(foods: FoodDefinition[]): string[] {
  const brands = new Set<string>();
  for (const f of foods) {
    if (f.brand) brands.add(normalize(f.brand));
    if (f.branded) {
      const first = normalize(f.name).split(/\s+/)[0];
      if (first.length >= 4) brands.add(first);
    }
  }
  return [...brands];
}

export function searchFoods(
  query: string,
  database: FoodDefinition[],
  brandKeywords: string[],
  limit = 5
): Array<{ food: FoodDefinition; score: number }> {
  const normalized = expandSynonyms(normalize(query));
  if (!normalized) return [];

  const queryTokens = tokenize(normalized);
  const hasBrand = isBrandedQuery(normalized, brandKeywords);
  const hasMenuItem = isMenuItemQuery(normalized);
  const results: Array<{ food: FoodDefinition; score: number }> = [];

  for (const food of database) {
    if (!food.branded && hasMenuItem && hasBrand) continue;
    if (!food.branded && hasMenuItem && normalized.includes("wrap")) continue;

    let best = 0;
    const candidates = [food.name, ...food.aliases];
    for (const candidate of candidates) {
      best = Math.max(best, scoreCandidate(normalized, queryTokens, candidate, food));
    }

    if (best > 0) results.push({ food, score: best });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

export const HIGH_CONFIDENCE_SCORE = 500;

export function lookupFood(
  query: string,
  database: FoodDefinition[],
  brandKeywords: string[]
): FoodDefinition | null {
  const results = searchFoods(query, database, brandKeywords, 1);
  const top = results[0];
  if (!top || top.score < 80) return null;
  return top.food;
}

export function lookupFoodWithScore(
  query: string,
  database: FoodDefinition[],
  brandKeywords: string[]
): { food: FoodDefinition; score: number } | null {
  const results = searchFoods(query, database, brandKeywords, 1);
  const top = results[0];
  if (!top || top.score < 80) return null;
  return top;
}
