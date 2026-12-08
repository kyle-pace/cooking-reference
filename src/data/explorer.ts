// The globe's dishes and ingredients as pages here (Kyle, 2026-12-06: "move over the entire
// explore page and everything from aha"): /dishes/<slug>/ for every dish, and every ingredient on
// the Ingredients list, either on the catalog page that claims it (src/data/ingredients.ts) or on
// a page of its own at /ingredients/<slug>/. src/data/explorer-pages.json is generated before
// each build from vendor/explore/ by scripts/explorer-pages.mjs. Links between them use the
// globe's refs ("dish/kasha"), turned into addresses here.
import data from './explorer-pages.json';
import recipeLinks from './recipe-links.json';
import { cuisineBySlug, cuisineHref } from './cuisines';
import { explorerIngredientHref, explorerSlugOf, notAnIngredient, pageForExplorer, type IngredientPage } from './ingredients';
import type { Photo } from './images';

export type Link = [name: string, ref: string];
export interface CookRow {
  name: string;
  url: string;
  shape: 'site' | 'book';
  note?: string;
  sub?: string;
}
export interface Grown {
  what: string;
  years: string;
  url: string;
  world: number;
  top: [country: string, ref: string, tonnes: number][];
}
export interface ExplorerPage {
  kind: 'dish' | 'ingredient';
  slug: string;
  name: string;
  intro?: string;
  wiki?: { title: string; url: string };
  photo?: Photo;
  globe?: string;
  /** An ingredient's grocery id, for its recipes. */
  catalog?: string;
  cooked?: [cuisine: string, ref: string, dishes: Link[]][];
  with?: Link[];
  grown?: Grown;
  from?: Link[];
  ingredients?: Link[];
  cook?: CookRow[];
  more?: { h: string; links: Link[] };
  mentioned?: Link[];
  /** An ingredient's merged duplicates' slugs (scripts/explorer-pages-lib.mjs, mergeIngredients). */
  also?: string[];
  /** The names those went by ("Aubergine", "Brinjal" on Eggplant). */
  alsoNames?: string[];
  /** Not an ingredient ("Charcoal"): the page stays, off the lists and out of search engines. */
  hidden?: boolean;
}

const PAGES = data as { dishes: ExplorerPage[]; ingredients: ExplorerPage[] };
const LINKS = recipeLinks as { dishes: Record<string, { name: string; count: number }> };

export const dishes: ExplorerPage[] = PAGES.dishes;
const ingredientItems = new Map(PAGES.ingredients.map((p) => [p.slug, p]));
/** The globe's ingredients with no catalog page to show them: each gets its own page. */
export const ownIngredients: ExplorerPage[] = PAGES.ingredients.filter((p) => !pageForExplorer(p.slug));
const ingredientNames = new Map(PAGES.ingredients.map((p) => [p.slug, p.name]));
/** A globe ingredient's name, as its page here has it. */
export const ingredientName = (slug: string) => ingredientNames.get(slug);
/** The ones that belong on the lists: real ingredients. */
export const listedIngredients: ExplorerPage[] = ownIngredients.filter((p) => !p.hidden);
export { notAnIngredient };
/** The globe's page for an ingredient a catalog page here is about. */
export const explorerFor = (p: IngredientPage): ExplorerPage | undefined => ingredientItems.get(explorerSlugOf(p));

export const dishHref = (slug: string) => `/dishes/${slug}/`;

/** "Burgo (food)" reads "Burgo"; other brackets say which one is meant, so they stay. */
export const plainName = (name: string) => name.replace(/\s*\((?:food|dish|cuisine|ingredient)\)$/i, '');

/** A globe ref's page here, or undefined when there's none (a cuisine with no page). */
export function refHref(ref: string): string | undefined {
  const [kind, slug] = ref.split('/');
  if (!slug) return undefined;
  if (kind === 'dish') return dishHref(slug);
  if (kind === 'ingredient') return explorerIngredientHref(slug);
  if (kind === 'cuisine') {
    const c = cuisineBySlug(slug);
    return c ? cuisineHref(c) : undefined;
  }
  return undefined;
}

/** Recipes for a dish, when the recipe search has three or more. */
export function dishRecipes(p: ExplorerPage): { href: string; count: number } | undefined {
  const d = LINKS.dishes[p.slug];
  return d ? { href: `https://recipeaha.com/?q=${encodeURIComponent(d.name)}`, count: d.count } : undefined;
}
/** Recipes with an ingredient, by its grocery id. */
export const ingredientRecipes = (p: ExplorerPage) => (p.catalog ? `https://recipeaha.com/?with=${encodeURIComponent(p.catalog)}` : undefined);
export const globeFor = (p: ExplorerPage) => (p.globe ? `/globe/#${p.globe}` : undefined);
