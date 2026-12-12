// Which of a cuisine's dishes to show first (2026-12-12: Japanese cuisine listed Chikuwa and
// Curry bread but not sushi or ramen, because the list was cut alphabetically). A dish that
// belongs to this cuisine alone comes before one shared with many (fish and chips is listed under
// ten cuisines, and shouldn't lead Indian cooking); then the ones people cook (how many recipes
// are named for it), then the ones with a photo and a known list of what goes in it. Shared by
// the cuisine pages at build time (src/data/cuisine-dishes.ts) and npm run cuisine-more
// (scripts/cuisine-more-lib.mjs), so both order a cuisine's dishes the same way.

/**
 * A dish's score on one cuisine's page. `cuisines`: how many cuisines it's listed under (1 = only
 * this one); `recipes`: recipes named for it (0 when unknown); `photo`, `made`: whether it has a
 * photo and a list of what goes in it; `named`: 'this' when its quoted intro calls it this
 * cuisine's ("a traditional Japanese soup" on Japanese cooking), 'other' when it names another of
 * its cuisines and not this one (miso soup, also filed under Chinese cooking).
 */
export function dishScore({ cuisines = 1, recipes = 0, photo = false, made = false, named } = {}) {
  const own = cuisines <= 1 ? 3 : cuisines === 2 ? 1.5 : cuisines <= 4 ? 0.5 : 0;
  const said = named === 'this' ? 1 : named === 'other' ? -3 : 0;
  return own + said + Math.log2(1 + Math.max(0, recipes)) / 2 + (photo ? 1 : 0) + (made ? 0.5 : 0);
}

/** What a dish's intro says about where it's from, for one of its cuisines (see dishScore's `named`). */
export function namedIn(intro, cuisine, others = []) {
  if (!intro) return undefined;
  const first = intro.split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
  const word = (c) => c.replace(/ cuisine$/i, '').replace(/^Cuisine of (the )?/i, '');
  const says = (c) => new RegExp(`\\b${word(c).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(first);
  if (says(cuisine)) return 'this';
  return others.some((c) => c !== cuisine && says(c)) ? 'other' : undefined;
}

/** The dishes, best first; equal scores by name. Each item carries `name` and the fields dishScore reads. */
export function rankDishes(list) {
  return list
    .map((d) => ({ d, s: dishScore(d) }))
    .sort((a, b) => b.s - a.s || a.d.name.localeCompare(b.d.name, 'en'))
    .map(({ d }) => d);
}
