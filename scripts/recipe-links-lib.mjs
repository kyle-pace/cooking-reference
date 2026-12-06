// Which cuisines and dishes have recipes to find, for the "Find recipes" links on cuisine and dish
// pages (Kyle, 2026-12-06: "we should relink recipes to cuisines"). Read from the recipe search's
// /explore/links.json, which lists, by the globe's own refs, its cuisine pages ("cuisine/korean-cuisine"
// to "/cuisine/korean/") and the dishes with three or more recipes ("dish/kasha": { name, count }).
// A malformed row is skipped and logged; a thin file is refused.
const REF = (kind) => new RegExp(`^${kind}/[a-z0-9][a-z0-9-]*$`);

export function collectRecipeLinks(json, { minCuisines = 30, minDishes = 100, log = console.warn } = {}) {
  if (!json || typeof json !== 'object') throw new Error('links.json is not an object');
  const cuisines = {};
  for (const [ref, v] of Object.entries(json.cuisines ?? {})) {
    if (!REF('cuisine').test(ref) || typeof v?.page !== 'string' || !/^\/cuisine\/[a-z0-9-]+\/$/.test(v.page)) {
      log(`skipped cuisine ${ref}`);
      continue;
    }
    cuisines[ref.slice(8)] = { page: v.page, count: Number(v.count) || 0 };
  }
  const dishes = {};
  for (const [ref, v] of Object.entries(json.dishes ?? {})) {
    if (!REF('dish').test(ref) || typeof v?.name !== 'string' || !v.name.trim() || !(Number(v.count) >= 3)) {
      log(`skipped dish ${ref}`);
      continue;
    }
    dishes[ref.slice(5)] = { name: v.name.trim(), count: Number(v.count) };
  }
  const nc = Object.keys(cuisines).length;
  const nd = Object.keys(dishes).length;
  if (nc < minCuisines || nd < minDishes) throw new Error(`only ${nc} cuisines and ${nd} dishes; refusing a thin copy`);
  return { cuisines, dishes };
}
