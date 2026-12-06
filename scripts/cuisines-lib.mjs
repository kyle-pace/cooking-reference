// Turns the world cuisine explorer's cuisine list (kyle-pace/world-cuisines, synced into Recipe
// Aha as vendor/explore/data/cuisines.json) into the seed for the Cuisines section here:
// one small record per cuisine, with its Wikipedia article and Wikidata item, where it sits
// (continent, region, parents, children) and the Wikidata description, which is CC0.
// Nothing from Wikipedia's text comes along; the pages write their own words.
//
// Pure functions, tested by cuisines.test.mjs against a saved sample and a broken one.

/** The explorer's own slug, so our page addresses, its globe hashes and Recipe Aha's keys agree. */
export const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** The top-level groups the index shows, from the first entry of each cuisine's region path. */
export const CONTINENTS = {
  'Asian cuisine': 'Asia',
  'European cuisine': 'Europe',
  'Cuisine of the Americas': 'The Americas',
  'African cuisine': 'Africa',
  'Oceanic cuisine': 'Oceania',
};
const KIND_GROUPS = { style: 'Ways of eating', religious: 'Religious cooking', historical: 'Historical cooking' };

/**
 * Seed records from the explorer's file. Skips a record that is missing its name, article or
 * Wikidata id (logged, never fatal) and refuses a list that is too short to be the real thing.
 */
export function seedCuisines(raw, { minimum = 300, log = console.warn } = {}) {
  const list = raw?.cuisines;
  if (!Array.isArray(list)) throw new Error('cuisines.json has no cuisines list');
  const out = [];
  const seen = new Set();
  for (const c of list) {
    // The list has had the same cuisine twice (two spellings of one Wikidata item); keep the first.
    if (c?.id && (seen.has(c.id) || seen.has(slug(c.id)) || seen.has(c.qid))) {
      log(`skipped a second ${JSON.stringify(c.id)}`);
      continue;
    }
    const problem = !c?.id || !c.name ? 'no name' : !/^https:\/\/en\.wikipedia\.org\/wiki\//.test(c.url ?? '') ? 'no Wikipedia article' : !/^Q\d+$/.test(c.qid ?? '') ? 'no Wikidata id' : null;
    if (problem) {
      log(`skipped ${JSON.stringify(c?.id ?? c)}: ${problem}`);
      continue;
    }
    seen.add(c.id).add(slug(c.id)).add(c.qid);
    const region = Array.isArray(c.region) ? c.region.filter((r) => typeof r === 'string') : [];
    const group = CONTINENTS[region[0]] ?? KIND_GROUPS[c.kind] ?? 'Elsewhere';
    out.push({
      id: c.id,
      slug: slug(c.id),
      name: c.name.replace(/\s+/g, ' ').trim(),
      qid: c.qid,
      url: c.url,
      kind: typeof c.kind === 'string' ? c.kind : 'regional',
      group,
      region,
      parents: Array.isArray(c.parents) ? c.parents : [],
      children: Array.isArray(c.children) ? c.children : [],
      ...(typeof c.desc === 'string' && c.desc.trim() ? { desc: c.desc.trim() } : {}),
      ...(typeof c.iso3 === 'string' ? { iso3: c.iso3 } : {}),
    });
  }
  // Family links only to cuisines that made it in, so no page links to a missing one.
  const kept = new Set(out.map((c) => c.id));
  for (const c of out) {
    c.parents = c.parents.filter((p) => kept.has(p));
    c.children = c.children.filter((p) => kept.has(p));
  }
  const slugs = new Set();
  for (const c of out) {
    if (slugs.has(c.slug)) throw new Error(`two cuisines share the slug ${c.slug}`);
    slugs.add(c.slug);
  }
  if (out.length < minimum) throw new Error(`only ${out.length} cuisines; expected at least ${minimum}, so this is not the real list`);
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

/** Recipe Aha's cuisine pages, from its /explore/merged.json: our slug -> its page path. */
export function recipeAhaCuisines(merged) {
  if (!merged || typeof merged !== 'object') throw new Error('merged.json is not an object');
  const out = {};
  for (const [key, path] of Object.entries(merged)) {
    const m = /^cuisine\/(.+)$/.exec(key);
    if (m && typeof path === 'string' && path.startsWith('/cuisine/')) out[m[1]] = path.replace(/#.*$/, '');
  }
  if (Object.keys(out).length < 30) throw new Error('merged.json lists too few cuisine pages to be the real thing');
  return out;
}
