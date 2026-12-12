// A cuisine's dishes, best first (2026-12-12). Every dish the globe lists under the cuisine, from
// src/data/explorer-pages.json (generated before each build), leaving out what isn't a dish
// (scripts/dish-names.json), ranked by src/lib/dish-rank.mjs: dishes of this cuisine alone before
// ones shared with many, then the ones with the most recipes named for them, a photo and a list
// of what goes in them, and whether its quoted intro calls it this cuisine's. Kept apart from explorer.ts so cuisines.ts can read it without a loop.
import data from './explorer-pages.json';
import recipeLinks from './recipe-links.json';
import { namedIn, rankDishes } from '../lib/dish-rank.mjs';
import type { Photo } from './images';

type Link = [string, string];
interface DishItem {
  slug: string;
  name: string;
  photo?: Photo;
  intro?: string;
  from?: Link[];
  ingredients?: Link[];
  hidden?: boolean;
}
export interface CuisineDish {
  slug: string;
  name: string;
  href: string;
  photo?: Photo;
  /** "Made with nori, raw fish and sumeshi." from the globe's links, never Wikipedia's words. */
  line?: string;
}

const RECIPES = (recipeLinks as { dishes: Record<string, { count: number }> }).dishes;
const and = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : (xs[0] ?? ''));
const madeWith = (d: DishItem) => {
  const names = (d.ingredients ?? []).slice(0, 3).map(([n]) => n.replace(/\s*\(.*?\)/g, '').toLowerCase());
  return names.length ? `Made with ${and(names)}.` : undefined;
};

const byCuisine = new Map<string, CuisineDish[]>();
{
  const lists = new Map<string, (DishItem & { cuisines: number; recipes: number; made: boolean; named?: string })[]>();
  for (const d of (data as { dishes: DishItem[] }).dishes) {
    if (d.hidden || !d.from?.length) continue;
    const item = { ...d, cuisines: d.from.length, recipes: RECIPES[d.slug]?.count ?? 0, made: Boolean(d.ingredients?.length), photo: d.photo };
    const names = d.from.map(([n]) => n);
    for (const [n, ref] of d.from) {
      const slug = ref.replace(/^cuisine\//, '');
      if (!lists.has(slug)) lists.set(slug, []);
      lists.get(slug)!.push({ ...item, named: namedIn(d.intro, n, names) });
    }
  }
  for (const [slug, list] of lists) {
    byCuisine.set(
      slug,
      rankDishes(list).map((d) => {
        const line = madeWith(d);
        return { slug: d.slug, name: d.name, href: `/dishes/${d.slug}/`, ...(d.photo ? { photo: d.photo } : {}), ...(line ? { line } : {}) };
      }),
    );
  }
}

/** A cuisine's dishes, best first. */
export const dishesOfCuisine = (slug: string): CuisineDish[] => byCuisine.get(slug) ?? [];
