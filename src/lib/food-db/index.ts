import { BRANDED_FOODS } from "./branded";
import { BRANDED_FOODS_EXTRA } from "./branded-extra";
import { GENERIC_FOODS } from "./generic";
import { GENERIC_FOODS_EXTRA } from "./generic-extra";
import type { FoodDefinition } from "./helpers";
import {
  buildBrandKeywords,
  HIGH_CONFIDENCE_SCORE,
  lookupFood as lookup,
  lookupFoodWithScore as scoreLookup,
  searchFoods as search,
} from "./lookup";

/** Branded items first so menu items beat generic ingredients when both match. */
export const FOOD_DATABASE: FoodDefinition[] = [
  ...BRANDED_FOODS,
  ...BRANDED_FOODS_EXTRA,
  ...GENERIC_FOODS,
  ...GENERIC_FOODS_EXTRA,
];

export const BRAND_KEYWORDS = buildBrandKeywords(FOOD_DATABASE);

export { HIGH_CONFIDENCE_SCORE };

export function lookupFood(query: string): FoodDefinition | null {
  return lookup(query, FOOD_DATABASE, BRAND_KEYWORDS);
}

export function lookupFoodWithScore(query: string) {
  return scoreLookup(query, FOOD_DATABASE, BRAND_KEYWORDS);
}

export function searchFoodMatches(query: string, limit = 5) {
  return search(query, FOOD_DATABASE, BRAND_KEYWORDS, limit);
}

export type { FoodDefinition } from "./helpers";
export { GENERIC_FOODS } from "./generic";
export { BRANDED_FOODS } from "./branded";
