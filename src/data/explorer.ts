// The globe's dishes and ingredients as pages here (Kyle, 2026-12-06: "move over the entire
// explore page and everything from aha"): /dishes/<slug>/ for every dish, and every ingredient on
// the Ingredients list, either on the catalog page that claims it (src/data/ingredients.ts) or on
// a page of its own at /ingredients/<slug>/. src/data/explorer-pages.json is generated before
// each build from vendor/explore/ by scripts/explorer-pages.mjs. Links between them use the
// globe's refs ("dish/kasha"), turned into addresses here.
import data from './explorer-pages.json';
import recipeLinks from './recipe-links.json';
import { cuisineBySlug, cuisineHref } from './cuisines';
import { articleFits, explorerIngredientHref, explorerSlugOf, notAnIngredient, pageForExplorer, type IngredientPage } from './ingredients';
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
  /** Not an ingredient ("Charcoal") or not a dish (a restaurant): the page stays, off the lists and out of search engines. */
  hidden?: boolean;
}

const PAGES = data as { dishes: ExplorerPage[]; ingredients: ExplorerPage[]; dishAliases: Record<string, string> };
const LINKS = recipeLinks as { dishes: Record<string, { name: string; count: number }> };

export const dishes: ExplorerPage[] = PAGES.dishes;
/** The dishes for lists, the home page and search: not the restaurants and houses the globe files as dishes. */
export const listedDishes: ExplorerPage[] = dishes.filter((d) => !d.hidden);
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

/** Its photo: ours, else the globe's. A photo that came with a wrong article is wrong too, wherever we got it from (Duck showed a wild bufflehead). */
export function ingredientPhoto(p: IngredientPage): Photo | undefined {
  const globe = explorerFor(p)?.photo;
  if (articleFits(p)) return p.fact.photo ?? globe;
  return globe?.path === p.fact.photo?.path ? undefined : globe;
}

/** A dish's page; a merged duplicate (speculoos) goes to the one it was merged into. */
export const dishHref = (slug: string) => `/dishes/${PAGES.dishAliases?.[slug] ?? slug}/`;

/**
 * A globe ingredient with next to nothing on its page (Moose, Guayusa: a name and a "Mentioned in"
 * line): no quoted opening, no dishes, no partners, no recipes, no growing figures. Its page stays
 * and stays on the lists, but out of search engines, the way thin cuisines are.
 */
export const isThin = (p: ExplorerPage) =>
  p.kind === 'ingredient' && !p.intro && !p.cooked?.length && !p.with?.length && !p.grown && !p.catalog && !p.cook?.length;

/** Whether the page shows any of the globe's lists (ExplorerSections.astro), for its Sources note. */
export const hasLists = (p: ExplorerPage) =>
  Boolean(p.from?.length || p.ingredients?.length || p.cooked?.length || p.with?.length || p.more?.links.length || p.mentioned?.length);

/** "Burgo (food)" reads "Burgo"; other brackets say which one is meant, so they stay. */
export const plainName = (name: string) => name.replace(/\s*\((?:food|dish|cuisine|ingredient)\)$/i, '');

// Words the quoted intros use in lower case mid-sentence ("an Italian dish made with pizza dough"):
// a dish whose first word is one of them is a common noun, so it reads in lower case inside a
// sentence ("Find recipes for pizza"), while "Caesar salad" and "Hainanese chicken rice" keep
// their capital, since no intro ever writes "caesar" or "hainanese".
const lowerWords = new Set<string>();
for (const p of [...PAGES.dishes, ...PAGES.ingredients]) for (const w of p.intro?.match(/(?<=[a-z,;] )[a-zà-ÿ][\p{L}-]*/gu) ?? []) lowerWords.add(w);
/** A dish's name inside a sentence: "pizza", "pad thai", but "Caesar salad". */
export function lowerDish(name: string): string {
  const first = name.split(/[\s-]/)[0];
  return lowerWords.has(first.toLowerCase()) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}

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
export const globeFor = (p: ExplorerPage) => (p.globe ? `/globe/app/#${p.globe}` : undefined);

/**
 * A few dishes for the home page's plates, the same all week and different the next (2026-12-10):
 * dishes with a photo, a cuisine with a page here and enough recipes to be known, shuffled by the
 * week's number, one per cuisine.
 */
export function dishesOfTheWeek(n: number, now = new Date()): { page: ExplorerPage; cuisine: string }[] {
  const week = Math.floor((now.getTime() / 86_400_000 + 3) / 7); // weeks since 1970, from Monday
  const pool = listedDishes
    .filter((p) => p.photo && dishRecipes(p) && p.from?.length)
    .map((p) => ({ page: p, cuisine: cuisineBySlug(p.from![0][1].replace(/^cuisine\//, ''))?.name }))
    .filter((x): x is { page: ExplorerPage; cuisine: string } => Boolean(x.cuisine));
  // A small seeded shuffle (mulberry32), so the pick doesn't depend on the order of the data.
  let t = week * 2654435761;
  const rand = () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  const sorted = [...pool].sort((a, b) => a.page.slug.localeCompare(b.page.slug));
  for (let i = sorted.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
  }
  const seen = new Set<string>();
  return sorted.filter((x) => !seen.has(x.cuisine) && seen.add(x.cuisine)).slice(0, n);
}
