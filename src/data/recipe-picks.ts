// A few recipes for each page that has a fit (Kyle, 2026-12-10), from src/data/recipe-picks.json,
// which `npm run recipe-picks [recipe-aha clone]` writes from the recipe search's index
// (scripts/recipe-picks-lib.mjs). Build-time only: the pages are prerendered.
import data from './recipe-picks.json';
import terms from '../../scripts/recipe-terms.json';
import { fold, notMatcher } from '../../scripts/recipe-picks-lib.mjs';
import { blends, guides, ratios, guideHref, ratioHref } from './foundations';
import { equipment, gearHref } from './equipment';
import { B } from './types';
import { coreRecipes, coreHref } from './core-recipes';

const D = data as {
  sites: string[];
  recipes: [site: number, name: string, href: string, minutes: number, photo?: string][];
  picks: Record<string, { r: number[]; more: boolean }>;
};

export interface RecipePick {
  name: string;
  href: string;
  site: string;
  minutes: number;
  /** The recipe site's own photo (an https address on a host in .agents/allowed-hosts.txt), or ''. */
  photo: string;
}

/** The recipes for a key ("words:/techniques/confit/", "with:garlic", "cuisine:korean",
 *  "dish:bibimbap"), and whether there are more to find. */
export function recipesFor(key: string): { list: RecipePick[]; more: boolean } | undefined {
  const p = D.picks[key];
  if (!p) return undefined;
  // A page's "not" words (recipe-terms.json) apply here too, so a fix there shows before the
  // picks are made again.
  const fits = key.startsWith('words:') ? notMatcher(TERMS[key.slice('words:'.length)]?.not) : () => true;
  const list = p.r
    .map((i) => {
      const [s, name, href, minutes, photo = ''] = D.recipes[i];
      // A photo on the recipe's own host is stored from "/".
      return { name, href, site: D.sites[s], minutes, photo: photo.startsWith('/') ? new URL(href).origin + photo : photo };
    })
    .filter((r) => fits(fold(r.name)));
  if (!list.length) return undefined;
  return { list, more: p.more || list.length < p.r.length };
}

/** "45 minutes", "1 hour 30 minutes", or nothing when the site doesn't say. */
export function timeOf(min: number): string {
  if (!min) return '';
  const h = Math.floor(min / 60);
  const m = min % 60;
  const hours = h ? `${h} hour${h > 1 ? 's' : ''}` : '';
  const mins = m ? `${m} minute${m > 1 ? 's' : ''}` : '';
  return [hours, mins].filter(Boolean).join(' ');
}

const TERMS = terms as unknown as Record<string, { words?: string[]; with?: string[]; not?: string[] }>;

/** Recipes.astro's props for a technique, ratio, blend or equipment page, by its address
 *  (scripts/recipe-terms.json); "More recipes like these" searches the first word. */
export function pageRecipes(path: string) {
  const first = TERMS[path]?.words?.[0];
  return { pick: `words:${path}`, more: first ? `https://recipeaha.com/?q=${encodeURIComponent(first)}` : undefined, moreLabel: 'like these' };
}

// Every address recipe-terms.json names must be a page here, so a renamed page fails the build
// instead of quietly losing its recipes.
const real = new Set([...guides.map(guideHref), ...ratios.map(ratioHref), ...blends.map((b) => `${B}${b.slug}/`), ...equipment.map(gearHref), ...coreRecipes.map((r) => coreHref(r))]);
const unknown = Object.keys(TERMS).filter((k) => !k.startsWith('_') && !real.has(k));
if (unknown.length) throw new Error(`scripts/recipe-terms.json names pages that don't exist: ${unknown.join(', ')}`);
