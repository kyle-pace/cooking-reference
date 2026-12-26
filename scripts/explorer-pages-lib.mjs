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
import { introIsAbout, lead, tidy } from './intros-lib.mjs';
import { cookName, nameKey } from '../src/lib/name-key.mjs';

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

/**
 * An ingredient with too little for a page of its own: one dish at most, no recipes and no growing
 * figures (Kyle, 2026-12-26: "obscure things like intestine also probably don't need a whole
 * ingredient page").
 */
export const isObscure = (p) => !p.catalog && !p.grown && (p.cooked ?? []).reduce((n, g) => n + g[2].length, 0) <= 1;

/** Two "Where it's cooked" lists as one: each cuisine once, each of its dishes once. */
function joinCooked(a = [], b = []) {
  const cooked = a.map((g) => [g[0], g[1], [...g[2]]]);
  for (const g of b) {
    const had = cooked.find((c) => c[1] === g[1]);
    if (!had) cooked.push([g[0], g[1], [...g[2]]]);
    else for (const d of g[2]) if (!had[2].some((x) => x[1] === d[1])) had[2].push(d);
  }
  return cooked;
}

/**
 * The globe's ingredients as a cook's list (Kyle, 2026-12-08: the A to Z "is chaotic"). The globe
 * has one item per Wikipedia article, so one ingredient can turn up as "Apple" and "Apples",
 * "Anchovy" and "Anchovies as food", "Dill" and "Anethum", and some items aren't ingredients at
 * all ("Alcoholic beverage", "Charcoal"). With the hand list in scripts/ingredient-names.json
 * (`names`: a plain name for a Latin or Wikipedia-style title; `same`: one slug that is another;
 * `notIngredients`), this:
 * - names each item as a cook would (`cookName`, or the hand name),
 * - merges items that are one ingredient: the same hand pair, the same name key (nameKey: plural,
 *   spacing, brackets and "as food" set aside) or the same Wikipedia article. The item with the
 *   most on it keeps its slug and page; the others' slugs become its `also`, and their dishes,
 *   cuisines, partners and mentions join its own,
 * - marks the items that aren't ingredients `hidden` (their pages stay, off the lists),
 * - points every ingredient link (a dish's ingredients, "Often cooked with") at the kept slug,
 *   names each once and leaves out the ones that aren't ingredients.
 * - takes a wrong article off each page before merging (dropWrongArticle),
 * - folds obscure ones into the broader page that covers them (`foldInto`: Intestine into Offal;
 *   Kyle, 2026-12-26). The broader page gathers their dishes and answers a search for their
 *   names, but not their article, photo or recipes, and a dish still names them ("intestine"),
 * - takes off the pages of the rest that are obscure and near empty (isObscure, unless `keepPage`
 *   lists it or one of the reference's own pages shows it: `claimed`, slugs and name keys) and of
 *   the ones that aren't ingredients: `gone`, whose names are plain text where a list has them.
 * Returns the pages plus `aliases` (merged slug to kept slug) and `keys` (name key to kept slug).
 * A hand entry naming a slug that isn't there is logged and skipped.
 */
export function mergeIngredients({ dishes, ingredients: raw }, curation = {}, { log = console.warn, claimed = new Set() } = {}) {
  const names = curation.names ?? {};
  const foldInto = curation.foldInto ?? {};
  const keepPage = new Set(curation.keepPage ?? []);
  const same = { ...(curation.same ?? {}) };
  const ingredients = raw.map((p) => {
    const named = { ...p, name: names[p.slug] ?? p.name };
    return { ...dropWrongArticle(named, curation), name: p.name };
  });
  const notIngredients = new Set(curation.notIngredients ?? []);
  const bySlug = new Map(ingredients.map((p) => [p.slug, p]));
  for (const s of [...Object.keys(names), ...Object.keys(same), ...Object.values(same), ...Object.keys(foldInto), ...Object.values(foldInto), ...keepPage, ...(curation.introWrong ?? []), ...(curation.introRight ?? []), ...notIngredients]) if (!bySlug.has(s)) log(`ingredient-names: no ingredient ${s}`);

  const parent = new Map(ingredients.map((p) => [p.slug, p.slug]));
  const find = (s) => {
    while (parent.get(s) !== s) s = parent.get(s);
    return s;
  };
  const join = (a, b) => {
    if (!bySlug.has(a) || !bySlug.has(b)) return;
    const [x, y] = [find(a), find(b)];
    if (x !== y) parent.set(x, y);
  };
  const shown = (p) => names[p.slug] ?? cookName(p.name);
  for (const [a, b] of Object.entries(same)) join(a, b);
  const firstBy = new Map();
  const byFirst = (k, slug) => (k && firstBy.has(k) ? join(slug, firstBy.get(k)) : k && firstBy.set(k, slug));
  for (const p of ingredients) {
    byFirst(`name:${nameKey(shown(p))}`, p.slug);
    if (p.wiki) byFirst(`wiki:${p.wiki.title}`, p.slug);
  }

  const groups = new Map();
  for (const p of ingredients) {
    const root = find(p.slug);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(p);
  }
  const weight = (p) => (p.cooked ?? []).reduce((n, g) => n + 1 + g[2].length, 0) + (p.with?.length ?? 0) + (p.mentioned?.length ?? 0) + (p.intro ? 5 : 0) + (p.photo ? 3 : 0);
  const targets = new Set(Object.values(same));
  const aliases = {};
  const keys = {};
  const kept = [];
  for (const members of groups.values()) {
    // The name: a hand name, else the name of the item a hand pair points to, else the shortest.
    // The item that has that name keeps its slug and page (the one with the most on it if two do).
    const named = members.find((m) => names[m.slug]);
    const target = members.find((m) => targets.has(m.slug) && !same[m.slug]);
    const name = named ? names[named.slug] : target ? shown(target) : members.map(shown).sort((a, b) => a.length - b.length || a.localeCompare(b))[0];
    members.sort((a, b) => Number(shown(b) === name || b === named) - Number(shown(a) === name || a === named) || weight(b) - weight(a) || a.slug.localeCompare(b.slug));
    const keep = { ...members[0], name };
    for (const m of members.slice(1)) {
      aliases[m.slug] = keep.slug;
      // A page whose own article was wrong takes a duplicate's only when that one names it.
      const fits = !keep.articleWrong || (m.intro && introIsAbout(name, m.intro));
      if (!keep.intro && m.intro && fits) {
        Object.assign(keep, { intro: m.intro, wiki: m.wiki });
        delete keep.articleWrong;
      }
      for (const f of ['globe', 'catalog', 'grown', ...(fits ? ['wiki', 'photo'] : [])]) if (!keep[f] && m[f]) keep[f] = m[f];
      if (m.cooked) keep.cooked = joinCooked(keep.cooked, m.cooked);
      for (const f of ['with', 'mentioned']) if (m[f]) keep[f] = [...(keep[f] ?? []), ...m[f]];
    }
    if (members.length > 1) keep.also = members.slice(1).map((m) => m.slug).sort();
    // The other names it went by ("Aubergine", "Brinjal"), so a search for them finds it.
    const other = [...new Set(members.flatMap((m) => [shown(m), cookName(m.name)]))].filter((n) => nameKey(n) !== nameKey(name));
    if (other.length) keep.alsoNames = other;
    if (members.some((m) => notIngredients.has(m.slug))) keep.hidden = true;
    for (const m of members) {
      keys[nameKey(shown(m))] ??= keep.slug;
      keys[nameKey(m.name)] ??= keep.slug;
    }
    kept.push(keep);
  }

  const mergedInto = new Map(Object.entries(aliases));
  // Fold the obscure ones into the broader page that covers them.
  const foldedName = new Map();
  for (const [from, to] of Object.entries(foldInto)) {
    const i = kept.findIndex((p) => p.slug === (aliases[from] ?? from));
    const broad = kept.find((p) => p.slug === (aliases[to] ?? to));
    if (i < 0 || !broad || kept[i] === broad) continue;
    const [p] = kept.splice(i, 1);
    foldedName.set(p.slug, p.name);
    for (const s of [p.slug, ...(p.also ?? [])]) aliases[s] = broad.slug;
    for (const [k, s] of Object.entries(keys)) if (s === p.slug) keys[k] = broad.slug;
    broad.cooked = joinCooked(broad.cooked, p.cooked);
    if (!broad.cooked.length) delete broad.cooked;
    if (p.mentioned) broad.mentioned = [...(broad.mentioned ?? []), ...p.mentioned];
    broad.alsoNames = [...new Set([...(broad.alsoNames ?? []), p.name, ...(p.alsoNames ?? [])])];
  }
  const goneNow = kept.filter((p) => !claimed.has(p.slug) && !claimed.has(nameKey(p.name)) && !(p.also ?? []).some((s) => claimed.has(s)) && (p.hidden || (isObscure(p) && !keepPage.has(p.slug))));
  const gone = goneNow.map((p) => p.slug).sort();

  // Every ingredient link to the kept slug, under the kept name, each once.
  const keptName = new Map(kept.map((p) => [`ingredient/${p.slug}`, p.name]));
  const canon = (ref) => {
    if (!ref.startsWith('ingredient/')) return ref;
    const s = ref.slice('ingredient/'.length);
    return `ingredient/${aliases[s] ?? s}`;
  };
  const foldedRef = (ref) => {
    if (!ref.startsWith('ingredient/')) return undefined;
    const s = ref.slice('ingredient/'.length);
    return foldedName.has(s) ? s : mergedInto.get(s);
  };
  // Things that aren't ingredients ("Goldfish", "Barrel") stay off "Often cooked with" and a
  // dish's "What goes in it": their pages are out of search engines, and they aren't cooked with.
  const notFood = new Set(kept.filter((p) => p.hidden).map((p) => `ingredient/${p.slug}`));
  const once = (list, self, food = false) => {
    const seen = new Set(self ? [self] : []);
    const out = [];
    for (const [n, ref] of list) {
      const r = canon(ref);
      // A folded ingredient keeps its own name in a list, linked to the broader page.
      const name = foldedName.get(foldedRef(ref)) ?? keptName.get(r) ?? n;
      const key = foldedName.has(foldedRef(ref)) ? `${r} ${name}` : r;
      if (r === self || seen.has(key) || (food && notFood.has(r))) continue;
      seen.add(key);
      out.push([name, r]);
    }
    return out;
  };
  for (const p of kept) {
    if (p.with) p.with = once(p.with, `ingredient/${p.slug}`, true);
    if (p.with && !p.with.length) delete p.with;
    if (p.mentioned) p.mentioned = once(p.mentioned);
  }
  const outDishes = dishes.map((d) => {
    if (!d.ingredients) return d;
    const ingredients = once(d.ingredients, undefined, true);
    const { ingredients: _, ...rest } = d;
    return ingredients.length ? { ...d, ingredients } : rest;
  });
  kept.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  return { dishes: outDishes, ingredients: kept.filter((p) => !goneNow.includes(p)), aliases, keys, gone, folded: [...foldedName.keys()].sort() };
}

/** Whether a photo's file is named for the thing ("Makizushi_roll.jpg" on Makizushi). */
const photoNames = (name, photo) => introIsAbout(name, decodeURIComponent(photo.path.split('/').at(-1)).replace(/^\d+px-/, '').replace(/[^\p{L}\p{N}]+/gu, ' '));

/**
 * Takes the wrong article off a page (Kyle, 2026-12-26: Intestine opened on Wikipedia's digestive
 * tract; "leave it out if in doubt"). Wikipedia sends some titles to another article, and some
 * articles share the word but not the meaning. When the saved opening isn't about the page's
 * thing (introIsAbout, or the hand list's `introWrong`, unless `introRight` says it is), the
 * quote goes, and with it the link to the article and the photo the article gave, unless the
 * photo's own file name says it shows the thing.
 */
export function dropWrongArticle(page, { introWrong = [], introRight = [], photoWrong = [] } = {}) {
  if (!page.intro && !introWrong.includes(page.slug)) return page;
  // The article is judged by its own title when that is what the page is called, brackets and all.
  const about = introRight.includes(page.slug) || (!introWrong.includes(page.slug) && introIsAbout(page.wiki?.title.includes('(architecture)') ? page.wiki.title : page.name, page.intro));
  if (about) return page;
  const { intro: _i, wiki: _w, photo, ...rest } = page;
  return { ...rest, ...(photo && !photoWrong.includes(page.slug) && photoNames(page.name, photo) ? { photo } : {}), articleWrong: true };
}

/** A dish's name without Wikipedia's bracket: "Panini (sandwich)" reads "Panini". */
export const bareName = (name) => name.replace(/\s*\(.*?\)/g, '').trim() || name;

/** Not a dish by its name alone: a "List of…" article, or a restaurant. */
export const notADishByName = (name) => /^list of /i.test(name) || /\brestaurants?$/i.test(bareName(name));

/**
 * The globe's dishes as a cook's list (2026-12-12). With the hand list in scripts/dish-names.json
 * (`notDishes`: restaurants, houses, shops and people the globe files as dishes; `same`: one slug
 * that is another; `introWrong` and `introRight`: overrides for the quote check), this:
 * - marks what isn't a dish `hidden` (the hand list, "List of…" and "… restaurant(s)"): the page
 *   stays, off the lists, the cuisine pages and the games, and out of search engines,
 * - merges a `same` pair into one page (the kept one gathers the other's cuisines and places to
 *   cook it from) and returns `aliases` (merged slug to kept slug),
 * - takes off an article that is about something else (a title Wikipedia redirects: Torshi's
 *   saved intro is Pickling's), by dropWrongArticle,
 * - names each dish without Wikipedia's bracket ("Panini"), and when two dishes would then share
 *   a name, tells them apart by cuisine ("Stracciatella, Italian"), or keeps the bracket when
 *   they share that too ("Stracciatella (soup)"),
 * - names every dish link by its page's name, and takes hidden and merged dishes off the other
 *   pages' "More from" rows and ingredients' "Where it's cooked".
 * A hand entry naming a slug that isn't there is logged.
 */
export function curateDishes({ dishes, ingredients }, curation = {}, { log = console.warn } = {}) {
  const notDishes = new Set(curation.notDishes ?? []);
  const same = curation.same ?? {};
  const bySlug = new Map(dishes.map((d) => [d.slug, d]));
  for (const s of [...notDishes, ...Object.keys(same), ...Object.values(same), ...(curation.introWrong ?? []), ...(curation.introRight ?? [])]) if (!bySlug.has(s)) log(`dish-names: no dish ${s}`);

  const aliases = {};
  const merged = new Map(dishes.map((d) => [d.slug, { ...d }]));
  for (const [from, to] of Object.entries(same)) {
    const a = merged.get(from);
    const b = merged.get(to);
    if (!a || !b) continue;
    aliases[from] = to;
    merged.delete(from);
    const union = (x = [], y = []) => [...x, ...y.filter((l) => !x.some((k) => k[1] === l[1]))];
    if (a.from) b.from = union(b.from, a.from).sort((p, q) => p[0].localeCompare(q[0], 'en'));
    if (a.cook) b.cook = [...(b.cook ?? []), ...a.cook.filter((r) => !(b.cook ?? []).some((k) => k.url === r.url))];
    for (const f of ['photo', 'intro', 'wiki', 'globe', 'ingredients']) if (!b[f] && a[f]) b[f] = a[f];
  }

  const out = [...merged.values()].map((d) => dropWrongArticle(d, curation));
  for (const d of out) if (notDishes.has(d.slug) || notADishByName(d.name)) d.hidden = true;

  // Names: no bracket, unless two dishes would share one.
  const cuisineOf = (d) => (d.from?.length === 1 ? d.from[0][0].replace(/ cuisine$/i, '').replace(/^Cuisine of (the )?/i, '') : '');
  const byBare = new Map();
  for (const d of out) {
    const k = bareName(d.name).toLowerCase();
    if (!byBare.has(k)) byBare.set(k, []);
    byBare.get(k).push(d);
  }
  for (const group of byBare.values()) {
    if (group.length === 1) {
      group[0].name = bareName(group[0].name);
      continue;
    }
    const cs = group.map(cuisineOf);
    const distinct = cs.every((c) => c) && new Set(cs).size === cs.length;
    for (const [i, d] of group.entries()) d.name = distinct ? `${bareName(d.name)}, ${cs[i]}` : d.name;
  }

  const kept = new Map(out.map((d) => [`dish/${d.slug}`, d]));
  const canon = (ref) => (ref.startsWith('dish/') && aliases[ref.slice(5)] ? `dish/${aliases[ref.slice(5)]}` : ref);
  // Dish links: renamed, merged ones pointed at their page, hidden ones left out, each once.
  const fix = (list, self) => {
    const seen = new Set(self ? [self] : []);
    const res = [];
    for (const [n, ref] of list) {
      const r = canon(ref);
      if (seen.has(r)) continue;
      seen.add(r);
      if (!r.startsWith('dish/')) {
        res.push([n, r]);
        continue;
      }
      const d = kept.get(r);
      if (d && d.hidden) continue;
      res.push([d ? d.name : n, r]);
    }
    return res;
  };
  for (const d of out) {
    if (d.more) {
      const links = fix(d.more.links, `dish/${d.slug}`);
      if (links.length) d.more = { h: d.more.h, links };
      else delete d.more;
    }
    if (d.mentioned) d.mentioned = fix(d.mentioned);
  }
  const outIngredients = ingredients.map((p) => {
    if (!p.cooked && !p.mentioned) return p;
    const q = { ...p };
    if (p.cooked) q.cooked = p.cooked.map((g) => [g[0], g[1], fix(g[2])]);
    if (p.mentioned) q.mentioned = fix(p.mentioned);
    return q;
  });
  out.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  return { dishes: out, ingredients: outIngredients, aliases };
}
