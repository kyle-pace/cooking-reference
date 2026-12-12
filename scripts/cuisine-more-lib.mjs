// What a cuisine page shows beyond the reference's own entries, from the world cuisine
// explorer's data (Kyle's own, the globe at /globe/): the recipe sites and cookbooks it lists for the
// cuisine (with its own one-line notes), the dishes it links to the cuisine, and the
// ingredients most used across them. Nothing here is Wikipedia's wording: dish lines come from
// the explorer's links ("A Korean dish made with gochujang, rice and egg."), never its intros.
//
// Pure functions, so they can be tested without the files. scripts/cuisine-more.mjs reads the
// explorer's copy (vendor/explore/ here) and writes src/data/cuisine-more.json.

import { namedIn, rankDishes } from '../src/lib/dish-rank.mjs';

const RA = 'https://recipeaha.com';

/** An https link, or '' (a row with a bad link is skipped, never fatal). */
const safeUrl = (u) => {
  try {
    const url = new URL(u);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
};

const text = (s, max = 300) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** The explorer's "Recipe sites" rows: name, link, its note and the kind (blog, youtube). */
export function sitesOf(item, log = () => {}) {
  const rows = item?.sections?.find((s) => s.h === 'Recipe sites')?.rows ?? [];
  const out = [];
  for (const r of rows) {
    const url = safeUrl(r?.url);
    if (!url || !text(r?.name)) {
      log(`${item?.r}: recipe site skipped (${r?.name ?? 'no name'})`);
      continue;
    }
    out.push({ name: text(r.name, 120), url, note: text(r.note), ...(r.kind ? { kind: text(r.kind, 20) } : {}) });
  }
  return out;
}

/**
 * The explorer's "Cookbooks" rows: title, author and year ("Maangchi, 2015"), link, note. A book
 * with no link of its own links to its Open Library record by ISBN, or to nothing.
 */
export function booksOf(item, log = () => {}) {
  const rows = item?.sections?.find((s) => s.h === 'Cookbooks')?.rows ?? [];
  const out = [];
  for (const r of rows) {
    if (!text(r?.name)) {
      log(`${item?.r}: cookbook skipped (no title)`);
      continue;
    }
    const isbn = /^\d{9}[\dX]$|^\d{13}$/.test(r.isbn ?? '') ? r.isbn : '';
    const url = safeUrl(r.url) || (isbn ? `https://openlibrary.org/isbn/${isbn}` : '');
    out.push({ name: text(r.name, 160), by: text(r.sub, 120), ...(url ? { url } : {}), note: text(r.note) });
  }
  return out;
}

/** An explorer page ref ("dish/ema-datshi") to its address here, which sends it on to our own page for it or the globe's page browser (src/pages/globe/[type]/[slug].ts). */
export const exploreHref = (ref) => `/globe/${ref}/`;

/**
 * A cuisine's key ingredients ("Most used across its dishes"), each linked to Recipe Aha's page
 * for it when there is one (`/with/<id>/`, which has its recipes and what it goes with), else
 * its page on the globe here. `catalog` maps the explorer's names to KitchenCatalog ids; `pages` is the
 * set of ids Recipe Aha has a page for.
 */
export function ingredientsOf(item, { catalog = {}, pages = new Set(), max = 12 } = {}) {
  const links = item?.sections?.find((s) => s.h === 'Key ingredients')?.links ?? [];
  const out = [];
  const seen = new Set();
  for (const l of links) {
    if (!Array.isArray(l) || typeof l[0] !== 'string' || typeof l[1] !== 'string' || !l[1].startsWith('ingredient/')) continue;
    const id = catalog[l[0]]?.id;
    const href = id && pages.has(id) ? `${RA}/with/${id}/` : exploreHref(l[1]);
    if (seen.has(href)) continue;
    seen.add(href);
    out.push({ name: l[0].replace(/\s*\([^)]*\)$/, ''), href });
    if (out.length >= max) break;
  }
  return out;
}

/**
 * Recipe Aha's dish line, cut to what it's made with: "A Japanese dish made with lamb and onion."
 * becomes "Made with lamb and onion." The page already says which cuisine it's on, and the
 * line's own guess at a home can name another one (miso soup's reads "A Chinese soup").
 */
export function madeWith(line) {
  const m = /\bmade with (.+)$/i.exec(typeof line === 'string' ? line.trim() : '');
  if (!m) return '';
  return `Made with ${m[1].replace(/, and cooked in \d+ cuisines\.$/, '.').replace(/\.?$/, '.')}`;
}

/**
 * A cuisine's dishes: the explorer's "Dishes" links, keeping only those `isDish` says are
 * dishes (Recipe Aha's own rules leave out sauces, restaurants and "List of…" articles; a "List
 * of…" or "… restaurant" title is left out here too), each with a line in our words when there is
 * one and its Wikidata id (for a photo). Best first, by src/lib/dish-rank.mjs: `info` may give a
 * dish's `cuisines` (how many it's listed under), `recipes` (recipes named for it), `photo`, and its
 * `intro` and `from` (its cuisines' names, to see whether the intro calls it another's), so
 * sushi and ramen lead Japanese cooking instead of whatever comes first in the alphabet.
 */
export function dishesOf(item, { isDish = () => true, info = {}, max = 12 } = {}) {
  const links = item?.sections?.find((s) => s.h === 'Dishes')?.links ?? [];
  const out = [];
  for (const l of links) {
    if (!Array.isArray(l) || typeof l[0] !== 'string' || typeof l[1] !== 'string' || !l[1].startsWith('dish/')) continue;
    if (!isDish(l[1]) || /^list of /i.test(l[0]) || /\brestaurants?$/i.test(l[0].replace(/\s*\(.*?\)/g, ''))) continue;
    const d = info[l[1]] ?? {};
    const line = madeWith(d.line);
    out.push({
      name: l[0].replace(/\s*\((?:food|dish|cuisine)\)$/i, ''),
      href: exploreHref(l[1]),
      ...(line ? { line } : {}),
      ...(d.qid ? { qid: d.qid } : {}),
      rank: { cuisines: d.cuisines ?? 1, recipes: d.recipes ?? 0, photo: Boolean(d.photo), made: Boolean(line), named: namedIn(d.intro, item?.n ?? '', d.from ?? []) },
    });
  }
  return rankDishes(out.map((d) => ({ ...d, ...d.rank })))
    .slice(0, max)
    .map(({ name, href, line, qid }) => ({ name, href, ...(line ? { line } : {}), ...(qid ? { qid } : {}) }));
}

/**
 * Everything for every cuisine in `ours` (our seed, by slug). A cuisine the explorer has nothing
 * extra for is left out. Refuses a thin result, so a bad sync can't strip the pages.
 */
export function collectMore({ items, ours, catalog, pages, isDish, info }, { minimum = 200, log = console.warn } = {}) {
  if (!items || typeof items !== 'object') throw new Error('no explorer items');
  const out = {};
  for (const c of ours) {
    const item = items[`cuisine/${c.slug}`];
    if (!item) continue;
    const rec = {};
    const sites = sitesOf(item, log);
    const books = booksOf(item, log);
    const dishes = dishesOf(item, { isDish, info });
    const ingredients = ingredientsOf(item, { catalog, pages });
    if (sites.length) rec.sites = sites;
    if (books.length) rec.books = books;
    if (dishes.length) rec.dishes = dishes;
    if (ingredients.length) rec.ingredients = ingredients;
    if (Object.keys(rec).length) out[c.slug] = rec;
  }
  const n = Object.keys(out).length;
  if (n < minimum) throw new Error(`Only ${n} cuisines have anything from the explorer (need ${minimum}); nothing written.`);
  return out;
}
