import type { Macros } from "../types";

export interface FoodDefinition {
  name: string;
  aliases: string[];
  caloriesPerServing: number;
  servingDescription: string;
  macrosPerServing?: Macros;
  branded?: boolean;
  brand?: string;
  category?: string;
}

export function macros(
  protein: number,
  carbs: number,
  fat: number,
  extra?: Pick<Macros, "fiber" | "sugar" | "sodium">
): Macros {
  return { protein, carbs, fat, ...extra };
}

/** Shorthand to define a food entry with consistent shape. */
export function food(
  name: string,
  calories: number,
  serving: string,
  p: number,
  c: number,
  f: number,
  opts?: {
    aliases?: string[];
    branded?: boolean;
    brand?: string;
    category?: string;
    fiber?: number;
    sugar?: number;
    sodium?: number;
  }
): FoodDefinition {
  const { aliases = [], branded, brand, category, fiber, sugar, sodium } = opts ?? {};
  return {
    name,
    aliases,
    caloriesPerServing: calories,
    servingDescription: serving,
    macrosPerServing: macros(p, c, f, { fiber, sugar, sodium }),
    branded,
    brand,
    category,
  };
}
