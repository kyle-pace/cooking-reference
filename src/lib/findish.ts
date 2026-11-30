// Which ingredient ids have a page on finDish (src/data/findish-ingredients.json, refreshed with
// npm run findish-pages). Each page has "Goes well with": what the ingredient is cooked with,
// counted from finDish's recipes (moved there from this reference's Pairings on 2026-11-29).
// Build-time only: the pages are prerendered, so this never reaches a browser.
import ids from './../data/findish-ingredients.json';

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
