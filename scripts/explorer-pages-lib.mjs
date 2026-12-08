// The world cuisine explorer's dish and ingredient pages, cut down to what the reference's own
// pages for them show (src/pages/dishes/, src/pages/ingredients/; Kyle, 2026-12-06: "move over
// the entire explore page and everything from aha"). Read from the explorer's items in
// vendor/explore/data/web/items/, which the weekly sync keeps fresh, so nothing is fetched.
//
// What each page keeps: the name, the opening of its Wikipedia article (tidied and cut like the
// other intros, shown as a marked quotation), its credited Commons photo, its place on the globe,
// and the explorer's own lists: for an ingredient, where it's cooked (cuisines and their dishes),
// what it's often cooked with, where it's grown and where it's mentioned; for a dish, where it's
// from, its ingredients, the recipe sites and cookbooks to cook it from, and more from its cuisine.
// Links stay as the explorer's refs ("dish/kasha"); src/data/explorer.ts turns them into addresses.
// A malformed item or row is skipped and logged; a thin result is refused.
import { lead, tidy } from './intros-lib.mjs';

const REF = /^(cuisine|dish|ingredient)\/[a-z0-9][a-z0-9-]*$/;
const isLink = (l) => Array.isArray(l) && typeof l[0] === 'string' && l[0].trim() !== '' && typeof l[1] === 'string' && REF.test(l[1]);
const links = (list) => (Array.isArray(list) ? list.filter(isLink).map((l) => [l[0], l[1]]) : []);
const section = (item, h) => (item.sections ?? []).find((s) => s && typeof s.h === 'string' && (h instanceof RegExp ? h.test(s.h) : s.h === h));

/** The explorer's image ("/world-cuisine/img/thumb/…") as a photo on this site's image route. */
export function photoOf(img) {
  if (!img || typeof img.src !== 'string' || !img.w || !img.h || !img.page) return undefined;
  const path = img.src.replace(/^\/(?:world-cuisine|globe|explore)\/img\//, '');
  if (path === img.src || !/^[\w/.%()~,'-]+$/.test(path)) return undefined;
  const p = { path, w: img.w, h: img.h, by: String(img.by || 'Unknown author'), lic: String(img.lic || ''), page: img.page };
  if (img.licUrl) p.licUrl = img.licUrl;
  return p;
}

/** The intro as one cut paragraph of Wikipedia's words, or nothing. */
export function introOf(item) {
  if (item.src !== 'wikipedia' || !Array.isArray(item.intro)) return undefined;
  const text = item.intro.map((p) => (Array.isArray(p) ? p.join('') : typeof p === 'string' ? p : '')).join(' ');
  const cut = lead(tidy(text));
  return cut.length >= 40 ? cut : undefined;
}

function wikiOf(item) {
  const a = (item.actions ?? []).find((x) => x?.kind === 'wiki' && typeof x.url === 'string' && x.url.startsWith('https://en.wikipedia.org/wiki/'));
  if (!a) return undefined;
  return { title: decodeURIComponent(a.url.slice('https://en.wikipedia.org/wiki/'.length)).replace(/_/g, ' '), url: a.url };
}

function cookRows(rows) {
  const out = [];
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r || typeof r.name !== 'string' || typeof r.url !== 'string' || !/^https?:\/\//.test(r.url)) continue;
    const row = { name: r.name, url: r.url, shape: r.shape === 'book' ? 'book' : 'site' };
    if (typeof r.note === 'string' && r.note.trim()) row.note = r.note.trim();
    if (typeof r.sub === 'string' && r.sub.trim()) row.sub = r.sub.trim();
    out.push(row);
  }
  return out;
}

function grownOf(s) {
  const g = s?.grown;
  if (!g || !Array.isArray(g.top) || typeof g.world !== 'number' || g.world <= 0) return undefined;
  const top = g.top.filter((t) => Array.isArray(t) && typeof t[0] === 'string' && typeof t[2] === 'number').slice(0, 8).map((t) => [t[0], REF.test(t[1] ?? '') ? t[1] : '', t[2]]);
  if (!top.length) return undefined;
  return { what: String(g.what ?? ''), years: String(g.years ?? ''), url: typeof g.url === 'string' ? g.url : '', world: g.world, top };
}

/** "Clams" and "Clam", or "Smetana" and "Smetana (dairy product)", are one ingredient on a list. */
const sameKey = (name) =>
  name
    .replace(/\s*\(.*?\)/g, '')
    .toLowerCase()
    .trim()
    .replace(/(o)es$|s$/, '$1');

/**
 * A dish's ingredients, each once: the globe's lists can name the same thing twice, as singular
 * and plural or with and without Wikipedia's bracketed note. The bracket is left off the name
 * ("Lime (fruit)" reads "Lime"); the link still goes to the article it names. The first
 * bracket-free spelling wins.
 */
export function onceEach(list) {
  const seen = new Map();
  for (const [name, ref] of list) {
    const key = sameKey(name);
    const plain = name.replace(/\s*\(.*?\)/g, '').trim() || name;
    const had = seen.get(key);
    if (!had) seen.set(key, { name: plain, ref, bracketed: plain !== name });
    else if (had.bracketed && plain === name) seen.set(key, { name: plain, ref, bracketed: false });
  }
  return [...seen.values()].map(({ name, ref }) => [name, ref]);
}

/** One item as a page, or undefined (with the reason) when it can't be one. */
export function pageOf(item) {
  if (!item || (item.t !== 'dish' && item.t !== 'ingredient') || typeof item.r !== 'string' || !REF.test(item.r) || typeof item.n !== 'string') return { why: 'not a dish or ingredient item' };
  const page = { kind: item.t, slug: item.r.slice(item.t.length + 1), name: item.n };
  const intro = introOf(item);
  if (intro) page.intro = intro;
  const wiki = wikiOf(item);
  if (wiki) page.wiki = wiki;
  const photo = photoOf(item.img);
  if (photo) page.photo = photo;
  const globe = (item.actions ?? []).find((a) => a?.kind === 'globe' && typeof a.hash === 'string');
  if (globe) page.globe = globe.hash;
  if (item.t === 'ingredient') {
    const recipes = (item.actions ?? []).find((a) => a?.kind === 'recipes' && typeof a.id === 'string');
    if (recipes) page.catalog = recipes.id;
    const cooked = section(item, "Where it's cooked with");
    if (cooked && Array.isArray(cooked.groups)) {
      page.cooked = cooked.groups.filter((g) => Array.isArray(g) && isLink([g[0], g[1]])).map((g) => [g[0], g[1], links(g[2])]);
    }
    const often = links(section(item, 'Often cooked with')?.links);
    if (often.length) page.with = often;
    const grown = grownOf(section(item, "Where it's grown"));
    if (grown) page.grown = grown;
  } else {
    const from = links(section(item, "Where it's from")?.links);
    if (from.length) page.from = from;
    const ing = onceEach(links(section(item, 'Ingredients')?.links));
    if (ing.length) page.ingredients = ing;
    const cook = cookRows(section(item, 'Cook it')?.rows);
    if (cook.length) page.cook = cook;
    const more = section(item, /^More from /);
    const moreLinks = links(more?.links);
    if (moreLinks.length) page.more = { h: more.h, links: moreLinks };
  }
  const mentioned = links(section(item, 'Mentioned in')?.links);
  if (mentioned.length) page.mentioned = mentioned;
  return { page };
}

/**
 * Every dish and ingredient page from the explorer's items ({ "dish/kasha": item, … }), as
 * { dishes, ingredients }, each sorted by name. Refuses fewer than `minimum` of either.
 */
export function collectPages(items, { minimum = 500, log = console.warn } = {}) {
  const dishes = [];
  const ingredients = [];
  for (const [ref, item] of Object.entries(items ?? {})) {
    if (!/^(dish|ingredient)\//.test(ref)) continue;
    const { page, why } = pageOf(item);
    if (!page) {
      log(`skipped ${ref}: ${why}`);
      continue;
    }
    (page.kind === 'dish' ? dishes : ingredients).push(page);
  }
  const byName = (a, b) => a.name.localeCompare(b.name, 'en');
  dishes.sort(byName);
  ingredients.sort(byName);
  if (dishes.length < minimum || ingredients.length < minimum) throw new Error(`only ${dishes.length} dishes and ${ingredients.length} ingredients; refusing a thin copy`);
  return { dishes, ingredients };
}
