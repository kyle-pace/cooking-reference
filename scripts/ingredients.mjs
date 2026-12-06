// Refresh src/data/ingredient-facts.json (see ingredients-lib.mjs): KitchenCatalog's catalog.json
// gives each id its name, other names, section and (once reviewed in) its Wikidata item; the
// explorer's catalog links plus scripts/ingredient-titles.json give the Wikipedia article until
// then; Wikidata's SPARQL endpoint gives the item and description; the explorer's pages give a
// photo. Usage: npm run ingredients [path to a recipe-aha clone] [path to a kitchen-catalog clone].
// Without paths it looks beside this repo (a recipe-aha clone also carries the catalog in
// vendor/kitchen-catalog/). Refuses a thin result.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { titlesFor, byTitle, byQid, sparqlFor, sparqlForQids, fromCatalog, buildFacts } from './ingredients-lib.mjs';

const [given, givenCatalog] = process.argv.slice(2);
const roots = given ? [resolve(given, 'vendor/explore'), resolve(given)] : ['vendor/explore', '../recipe-aha/vendor/explore', '../kyle-pace/recipe-aha/vendor/explore', '../world-cuisines'].map((p) => resolve(p));
const root = roots.find((p) => existsSync(join(p, 'data/catalog_links.json')) && existsSync(join(p, 'data/web/items')));
if (!root) {
  console.error(`No explorer data found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const catalogs = [
  ...(givenCatalog ? [resolve(givenCatalog, 'Sources/KitchenCatalog/Resources/catalog.json'), resolve(givenCatalog, 'catalog.json'), resolve(givenCatalog)] : []),
  resolve('../kitchen-catalog/Sources/KitchenCatalog/Resources/catalog.json'),
  resolve('../kyle-pace/kitchen-catalog/Sources/KitchenCatalog/Resources/catalog.json'),
  resolve(root, '../kitchen-catalog/catalog.json'),
  resolve('../recipe-aha/vendor/kitchen-catalog/catalog.json'),
  resolve('../kyle-pace/recipe-aha/vendor/kitchen-catalog/catalog.json'),
];
const catalogFile = catalogs.find((p) => existsSync(p));
if (!catalogFile) {
  console.error(`No KitchenCatalog catalog.json found. Looked at:\n  ${catalogs.join('\n  ')}`);
  process.exit(1);
}
const skipped = [];
const catalog = fromCatalog(JSON.parse(readFileSync(catalogFile, 'utf8')), { log: (m) => skipped.push(m) });
const links = JSON.parse(readFileSync(join(root, 'data/catalog_links.json'), 'utf8')).links;
const extra = JSON.parse(readFileSync(new URL('./ingredient-titles.json', import.meta.url), 'utf8'));
const items = {};
for (const f of readdirSync(join(root, 'data/web/items'))) if (f.endsWith('.json')) Object.assign(items, JSON.parse(readFileSync(join(root, 'data/web/items', f), 'utf8')));
const titles = titlesFor(links, extra);
const all = [...new Set(Object.values(titles))];
// Wikidata rate-limits bursts: wait between batches and back off on a 429.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function ask(query) {
  for (let tries = 0; ; tries++) {
    const res = await fetch('https://query.wikidata.org/sparql?' + new URLSearchParams({ query }), {
      headers: { Accept: 'application/sparql-results+json', 'User-Agent': 'CookingReferenceBuild/1.0 (https://cooking.kylepace.net/about/)' },
    });
    if (res.ok) {
      await sleep(2000);
      return (await res.json()).results.bindings;
    }
    if (res.status !== 429 || tries >= 5) throw new Error(`Wikidata: ${res.status}`);
    await sleep(Number(res.headers.get('retry-after') || 15) * 1000);
  }
}
const rows = [];
for (let i = 0; i < all.length; i += 60) rows.push(...(await ask(sparqlFor(all.slice(i, i + 60)))));
const qids = [...new Set(Object.values(catalog).map((c) => c.qid).filter(Boolean))];
const qidRows = [];
for (let i = 0; i < qids.length; i += 60) qidRows.push(...(await ask(sparqlForQids(qids.slice(i, i + 60)))));
const facts = buildFacts({ links, titles, wikidata: byTitle(rows), byItem: byQid(qidRows), catalog, items }, { log: (m) => skipped.push(m) });
const sorted = Object.fromEntries(Object.entries(facts).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync('src/data/ingredient-facts.json', JSON.stringify(sorted, null, 1) + '\n');
const own = Object.values(facts).filter((f) => f.linked_by === 'catalog').length;
console.log(`${Object.keys(facts).length} ingredients from ${catalogFile}, ${root} and Wikidata (${own} articles from the catalog's own wikidata field)`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
