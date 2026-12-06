// What an ingredient page shows beyond the reference's own entries: the ingredient's name and
// aisle from KitchenCatalog (the ids every entry here already uses), and from the world cuisine
// explorer (Kyle's own, on Recipe Aha) its Wikipedia article and the cuisines that cook with it,
// with how many of their dishes on the globe use it. Nothing of Wikipedia's wording is kept:
// only the article's title and address.
//
// Pure functions, so they can be tested without the files. scripts/ingredients.mjs reads the
// catalog and the explorer's copy in a Recipe Aha clone and writes src/data/ingredients.json.

// Catalog items the explorer doesn't link, whose article is a broader one it does have (each
// checked to be an explorer page with a Wikipedia article). Only the article is borrowed: the
// broader thing's cuisines aren't this one's.
export const ARTICLE_BY_HAND = {
  'coriander-seed': 'ingredient/coriander',
  'fennel-seed': 'ingredient/fennel',
  'ground-ginger': 'ingredient/ginger',
  'cinnamon-sticks': 'ingredient/cinnamon',
  'makrut-lime-leaves': 'ingredient/kaffir-lime',
  'toor-dal': 'ingredient/pigeon-pea',
  'chili-flake': 'ingredient/crushed-red-pepper',
  'dried-dark-chiles': 'ingredient/chili-pepper',
  'dried-whole-chilies': 'ingredient/chili-pepper',
  'mustard-seeds': 'ingredient/mustard-plant',
  'white-pepper': 'ingredient/black-pepper',
  'bread-flour': 'ingredient/wheat-flour',
  '00-pizza-flour': 'ingredient/wheat-flour',
};

const WIKI = /^https:\/\/en\.wikipedia\.org\/wiki\/([^?#]+)$/;

/** The explorer item's Wikipedia article as { title, url }, or null. */
export function articleOf(item) {
  const url = item?.actions?.find((a) => a?.kind === 'wiki')?.url;
  const m = typeof url === 'string' ? WIKI.exec(url) : null;
  if (!m) return null;
  let title;
  try {
    title = decodeURIComponent(m[1]).replace(/_/g, ' ');
  } catch {
    return null;
  }
  return { title, url };
}

/**
 * The cuisines that cook with it, from the item's "Where it's cooked with" groups: our cuisine
 * slug (only cuisines we have a page for) and how many of its dishes use it, most first.
 */
export function cuisinesOf(item, ours, max = 12) {
  const groups = item?.sections?.find((s) => s.h === "Where it's cooked with")?.groups ?? [];
  const out = [];
  for (const g of groups) {
    if (!Array.isArray(g) || typeof g[1] !== 'string' || !g[1].startsWith('cuisine/') || !Array.isArray(g[2])) continue;
    const slug = g[1].slice('cuisine/'.length);
    if (!ours.has(slug)) continue;
    out.push([slug, g[2].length]);
  }
  out.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  return out.slice(0, max);
}

const norm = (s) => s.toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/(?:es|s)$/, '').trim();

/**
 * Which of the explorer's ingredients stands for a catalog item: the one whose name is the
 * catalog's own (singular or plural), else the one in the most dishes. `names` are the explorer
 * names linked to the catalog id; `dishCount` gives each name's number of dishes.
 */
export function pickItem(catalogName, names, dishCount = {}) {
  if (!names?.length) return null;
  const own = names.find((n) => norm(n) === norm(catalogName));
  if (own) return own;
  return [...names].sort((a, b) => (dishCount[b] ?? 0) - (dishCount[a] ?? 0) || (a < b ? -1 : 1))[0];
}

/**
 * Everything for every catalog item: name, aisle (the catalog section's name), and when the
 * explorer has it, its article, the cuisines that cook with it and its dish and cuisine counts.
 * Refuses a thin result, so a bad sync can't strip the pages.
 */
export function collectIngredients({ catalog, links, items, food, ours }, { minimum = 300, log = console.warn } = {}) {
  if (!catalog?.items || !catalog?.sections) throw new Error('no catalog');
  const sections = new Map(catalog.sections.map((s) => [s.id, s.name]));
  const byId = new Map();
  for (const [name, v] of Object.entries(links ?? {})) {
    if (!v?.id) continue;
    if (!byId.has(v.id)) byId.set(v.id, []);
    byId.get(v.id).push(name);
  }
  const dishCount = Object.fromEntries((food?.ingredients ?? []).map((f) => [f.name, f.dishes]));
  const slugOf = Object.fromEntries((food?.ingredients ?? []).map((f) => [f.name, f.id]));
  const out = {};
  let linked = 0;
  for (const [id, it] of Object.entries(catalog.items)) {
    if (!it?.name) {
      log(`${id}: no name in the catalog`);
      continue;
    }
    const rec = { name: it.name, aisle: sections.get(it.section) ?? '' };
    if (it.parent) rec.parent = it.parent;
    const pick = pickItem(it.name, byId.get(id), dishCount);
    const item = pick ? items[`ingredient/${slug(slugOf[pick] ?? pick)}`] ?? items[`ingredient/${slug(pick)}`] : null;
    if (pick && !item) log(`${id}: explorer has no page for ${pick}`);
    if (item) {
      linked++;
      const article = articleOf(item);
      if (article) rec.article = article;
      const cuisines = cuisinesOf(item, ours);
      if (cuisines.length) rec.cuisines = cuisines;
      const m = /in (\d+) dish(?:es)? across (\d+) cuisines?/.exec(item.sub ?? '');
      if (m) Object.assign(rec, { dishes: Number(m[1]), cuisineCount: Number(m[2]) });
      rec.explore = item.r;
    } else if (ARTICLE_BY_HAND[id]) {
      const broader = items[ARTICLE_BY_HAND[id]];
      const article = articleOf(broader);
      if (article) Object.assign(rec, { article, articleFor: broader.n });
      else log(`${id}: no article at ${ARTICLE_BY_HAND[id]}`);
    }
    out[id] = rec;
  }
  if (linked < minimum) throw new Error(`Only ${linked} catalog items matched the explorer (need ${minimum}); nothing written.`);
  return out;
}

/** The explorer's slug: accents dropped, anything not a letter or digit to a dash. */
export const slug = (s) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
