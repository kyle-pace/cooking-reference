// Which ingredient ids have a page on finDish (src/data/findish-ingredients.json, refreshed with
// npm run findish-pages). Each page has "Goes well with": what the ingredient is cooked with,
// counted from finDish's recipes (moved there from this reference's Pairings on 2026-11-29).
// Build-time only: the pages are prerendered, so this never reaches a browser.
import ids from './../data/findish-ingredients.json';
import { hasPairs } from '../data/ingredients';

const known = new Set(ids as string[]);

/** finDish's page for an ingredient, at its "Goes well with" section. */
export const findishPairs = (id: string) => `https://recipeaha.com/with/${id}/#pairs`;

/** The ingredients that have a finDish page, once each, in the order given. */
export function onFindish(ingredients: ({ name: string; id?: string } | undefined)[]): { name: string; id: string }[] {
  const seen = new Set<string>();
  const out: { name: string; id: string }[] = [];
  for (const g of ingredients) {
    if (!g?.id || !known.has(g.id) || seen.has(g.id)) continue;
    seen.add(g.id);
    out.push({ name: g.name.replace(/, .*| \(.*/, ''), id: g.id });
  }
  return out;
}

/** Where "what goes with it" lives for an ingredient: its page here (Kyle, 2026-12-06: the
 *  pairings belong on the reference), else Recipe Aha's page for it. */
export const pairsHref = (id: string) => (hasPairs(id) ? `/ingredients/${id}/#pairs` : findishPairs(id));

/** The ingredients that have a "Goes well with" list here or a page on Recipe Aha, once each. */
export function withPairs(ingredients: ({ name: string; id?: string } | undefined)[]): { name: string; id: string }[] {
  const seen = new Set<string>();
  const out: { name: string; id: string }[] = [];
  for (const g of ingredients) {
    if (!g?.id || !(hasPairs(g.id) || known.has(g.id)) || seen.has(g.id)) continue;
    seen.add(g.id);
    out.push({ name: g.name.replace(/, .*| \(.*/, ''), id: g.id });
  }
  return out;
}
