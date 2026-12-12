// A few recipes for each page (Kyle, 2026-12-10: "every page where it makes sense should have
// recipes attached to it"), picked from the recipe search's built index (its public/index.json).
// Each pick is a recipe from an independent site, linking to the original. A page asks by key:
//   words:<page address>  technique, ratio, blend and equipment pages (scripts/recipe-terms.json)
//   with:<catalog id>     ingredient pages: recipes that list it, the ones named for it first
//   cuisine:<slug>        cuisine and meal pages, by the recipe search's cuisine page slug
//   dish:<globe slug>     dish pages: recipes named for the dish
//   dishes-of:<slug>      cuisine pages with no cuisine label there: recipes named for its dishes
// Picks favour recipes people open most, then ones with a photo, at most two per site, so one
// prolific site doesn't fill a page. Each pick carries the recipe's photo link from the index (the
// recipe site's own photo, as the recipe search shows it), kept only when its host is in
// `photoHosts` (this repo's .agents/allowed-hosts.txt); a photo on any other host is dropped and
// its host reported, so a new host never reaches a page unlisted. A malformed recipe row is skipped and logged; a thin index
// is refused so a bad run never empties the pages.

/** Lowercase, accents off, punctuation and hyphens to spaces: "Crêpes Suzette" -> "crepes suzette". */
export const fold = (s) =>
  String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** A matcher for whole words or phrases, a plural s or es allowed at the end. */
export function matcher(words) {
  const parts = words.map(fold).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:e?s)?');
  if (!parts.length) return () => false;
  const re = new RegExp(`(?:^| )(?:${parts.join('|')})(?= |$)`);
  return (name) => re.test(name);
}

/** True for a (folded) recipe name that none of a page's "not" words match. */
export function notMatcher(not) {
  const m = matcher(Array.isArray(not) ? not : []);
  return (folded) => !m(folded);
}

/** A list of recipes, not one: "20 Korean Soup Recipes", "15 Best Kimchi Recipes". */
const ROUNDUP = /^\s*\d+\b.*\brecipes\b/i;

const KITCHEN_WORDS = 'stuffed roll rolls soup stew salad cake cakes bread pie pies dumpling dumplings fried roast roasted baked grilled boiled steamed sauce with and in of the a on style meat fish curry noodle noodles pancake pancakes sandwich tart cookies cookie pudding porridge balls ball loaf fritter fritters casserole chop chops cutlet patty patties skewers kebab'.split(' ');

/** A small fixed hash (FNV-1a), for a shuffle that is the same on every run. */
function hashOf(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const slugOf = (name) => fold(name).replace(/ /g, '-');

/**
 * index: the recipe search's index.json. terms: scripts/recipe-terms.json. wants: what else to pick
 * for: { with: catalog ids, cuisines: { [slug]: true }, dishes: { [globe slug]: name } }.
 * Returns { sites, recipes, picks } where recipes[i] = [site, name, link, minutes, photo] (photo ''
 * when there is none, or from "/" when it is on the recipe's own host) and
 * picks[key] = { r: [recipe positions], more: boolean }.
 */
/** The host of an https address, or '' for anything else. */
export function hostOf(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.hostname.toLowerCase() : '';
  } catch {
    return '';
  }
}

export function pickRecipes(index, terms, wants, { per = 6, perSite = 2, minRecipes = 5000, minDish = 2, commonDish = 8, photoHosts, heldHosts = new Map(), log = console.warn } = {}) {
  if (!index || !Array.isArray(index.recipes) || !Array.isArray(index.sources) || !Array.isArray(index.ing)) throw new Error('index.json is missing recipes, sources or ing');
  const ingIds = index.ing.map((x) => (Array.isArray(x) ? x[0] : undefined));
  const rows = [];
  for (const r of index.recipes) {
    const [s, name, url, min, cuisine, pos, own, img, , opens] = Array.isArray(r) ? r : [];
    const src = index.sources[s];
    if (!src || typeof name !== 'string' || !name.trim() || typeof url !== 'string' || !Array.isArray(pos)) {
      log(`skipped a recipe row: ${JSON.stringify(r).slice(0, 80)}`);
      continue;
    }
    const href = /^https:\/\//.test(url) ? url : /^\//.test(url) ? src.site.replace(/\/$/, '') + url : '';
    if (!href) {
      log(`skipped ${name}: no usable link`);
      continue;
    }
    if (ROUNDUP.test(name)) continue; // "20 Korean Soup Recipes" is a list, not a recipe
    let photo = typeof img === 'string' ? img.trim() : '';
    const host = photo ? hostOf(photo) : '';
    if (photo && (!host || (photoHosts && !photoHosts.has(host)))) {
      if (host) heldHosts.set(host, (heldHosts.get(host) || 0) + 1);
      photo = '';
    }
    const folded = fold(name);
    rows.push({
      s,
      words: folded.split(' ').length,
      hash: hashOf(href),
      name: name.trim(),
      folded,
      href,
      min: Number(min) > 0 ? Number(min) : 0,
      cuisine: typeof cuisine === 'string' ? cuisine : '',
      all: new Set(pos.map((i) => ingIds[i]).filter(Boolean)),
      own: new Set((Array.isArray(own) ? own : []).map((i) => ingIds[i]).filter(Boolean)),
      photo,
      opens: Number(opens) || 0,
    });
  }
  if (rows.length < minRecipes) throw new Error(`only ${rows.length} recipes; refusing a thin index`);

  // Most opened first, then with a photo, then the plainest name ("Bibimbap" before "Bolognese
  // Crispy Rice Dolsot Bibimbap Bowls"), then a fixed shuffle, so a rerun picks the same ones.
  const better = (a, b) => b.opens - a.opens || Number(Boolean(b.photo)) - Number(Boolean(a.photo)) || a.words - b.words || a.hash - b.hash || a.href.localeCompare(b.href);
  const chosen = new Map(); // row -> position in the output
  const recipes = [];
  const picks = {};
  const take = (key, groups, { keepOrder = false } = {}) => {
    // groups: lists of rows, best group first (named for it before merely using it).
    const out = [];
    const perSrc = new Map();
    const seen = new Set();
    let total = 0;
    for (const g of groups) {
      for (const r of g) if (!seen.has(r)) { seen.add(r); total++; }
    }
    for (const g of groups) {
      for (const r of keepOrder ? g : [...g].sort(better)) {
        if (out.length >= per) break;
        if (out.includes(r) || (perSrc.get(r.s) || 0) >= perSite) continue;
        perSrc.set(r.s, (perSrc.get(r.s) || 0) + 1);
        out.push(r);
      }
    }
    if (!out.length) return;
    picks[key] = {
      r: out.map((r) => {
        if (!chosen.has(r)) {
          chosen.set(r, recipes.length);
          // The photo is written from "/" when it is on the recipe's own host, to keep the file small.
          const same = r.photo && hostOf(r.photo) === hostOf(r.href);
          recipes.push([r.s, r.name, r.href, r.min, same ? r.photo.slice(`https://${hostOf(r.href)}`.length) : r.photo]);
        }
        return chosen.get(r);
      }),
      more: total > out.length,
    };
  };

  for (const [page, t] of Object.entries(terms)) {
    if (page.startsWith('_')) continue;
    // Each word or phrase is its own group, in the order written: the first is the best fit.
    // A recipe named with one of the page's "not" words never fits ("Dry-Brined Turkey" on wet brine).
    const fits = notMatcher(t.not);
    const named = (t.words ?? []).map((w) => matcher([w])).map((m) => rows.filter((r) => m(r.folded) && fits(r.folded)));
    const ids = (t.with ?? []).filter((id) => ingIds.includes(id));
    const using = ids.length ? rows.filter((r) => ids.some((id) => r.own.has(id)) && fits(r.folded)) : [];
    take(`words:${page}`, [...named, using]);
  }

  const catalogNames = new Map(index.ing.filter(Array.isArray).map((x) => [x[0], [x[1], ...x.slice(4)].filter((n) => typeof n === 'string')]));
  for (const id of new Set(wants.with ?? [])) {
    const names = catalogNames.get(id);
    if (!names) continue;
    const m = matcher(names);
    const using = rows.filter((r) => r.own.has(id));
    take(`with:${id}`, [using.filter((r) => m(r.folded)), using]);
  }

  const byCuisine = new Map();
  for (const r of rows) if (r.cuisine) (byCuisine.get(slugOf(r.cuisine)) || byCuisine.set(slugOf(r.cuisine), []).get(slugOf(r.cuisine))).push(r);
  const parents = index.cuisineParents ?? {};
  for (const slug of Object.keys(wants.cuisines ?? {})) {
    const own = byCuisine.get(slug) ?? [];
    const kids = Object.entries(parents).filter(([, p]) => slugOf(p) === slug).flatMap(([c]) => byCuisine.get(slugOf(c)) ?? []);
    take(`cuisine:${slug}`, [own, kids]);
  }

  for (const [slug, name] of Object.entries(wants.dishes ?? {})) {
    const m = matcher([name]);
    const named = rows.filter((r) => m(r.folded));
    if (named.length >= minDish) take(`dish:${slug}`, [named]);
  }

  // A cuisine the recipe search has no label for ("Algerian") still gets recipes named for its
  // dishes ("Couscous"), its best-known dishes first.
  // A dish named only in everyday kitchen words ("Stuffed peppers", "Cabbage rolls") is cooked
  // everywhere: ingredient names from the index plus a few words for how a dish is made or shaped.
  const everyday = new Set(
    [...index.ing.filter(Array.isArray).flatMap((x) => [x[1], ...x.slice(4)]), ...KITCHEN_WORDS]
      .filter((n) => typeof n === 'string')
      .flatMap((n) => fold(n).split(' ')),
  );
  const plainWords = (n) => fold(n).split(' ').every((w) => everyday.has(w) || everyday.has(w.replace(/e?s$/, '')));
  // A recipe labelled with another cuisine, or named for one ("Italian Stuffed Peppers" on
  // Peruvian), is that cuisine's, so it's left out; its parent cuisine's label is fine.
  const cuisineWords = new Map((index.cuisines ?? []).map((c) => [slugOf(Array.isArray(c) ? c[0] : c), fold(Array.isArray(c) ? c[0] : c)]));
  cuisineWords.set('mediterranean', 'mediterranean');
  for (const [slug, { names, ok = [], own = '' }] of Object.entries(wants.cuisineDishes ?? {})) {
    const fine = new Set([...ok, slugOf(own)]);
    const ours = matcher(own ? [own] : []);
    const foreign = [...cuisineWords].filter(([s]) => !fine.has(s)).map(([, w]) => w);
    const others = matcher(foreign);
    const theirs = (r) => (r.cuisine && !fine.has(slugOf(r.cuisine))) || others(r.folded);
    // A dish name many kitchens share ("Stuffed peppers", "Cabbage rolls") counts only when the
    // recipe names this cuisine.
    const groups = names.map((n) => {
      const m = matcher([n]);
      const g = rows.filter((r) => m(r.folded) && !theirs(r));
      return (g.length > commonDish || plainWords(n) ? g.filter((r) => ours(r.folded)) : g).sort(better);
    });
    if (groups.reduce((n, g) => n + g.length, 0) < minDish) continue;
    // One dish at a time, so Algerian isn't six kinds of couscous.
    const turns = [];
    // Recipes that say whose they are ("Peruvian ceviche") go first.
    for (const g of groups) for (const r of g) if (ours(r.folded) && !turns.includes(r)) turns.push(r);
    for (let i = 0; i < Math.max(...groups.map((g) => g.length)); i++) for (const g of groups) if (g[i] && !turns.includes(g[i])) turns.push(g[i]);
    take(`dishes-of:${slug}`, [turns], { keepOrder: true });
  }

  const sites = index.sources.map((s) => s.name);
  return { sites, recipes, picks };
}
