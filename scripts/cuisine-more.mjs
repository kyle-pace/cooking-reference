// Refresh src/data/cuisine-more.json: the recipe sites, cookbooks, dishes and key ingredients a
// cuisine page shows, from the world cuisine explorer's copy in a Recipe Aha clone (see
// cuisine-more-lib.mjs). Usage: npm run cuisine-more [path to a recipe-aha clone]. Dishes are
// kept by Recipe Aha's own rules (scripts/featured-dishes.mjs there), so a sauce, a restaurant
// or a "List of…" article isn't listed as a dish. Refuses a thin result.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { collectMore } from './cuisine-more-lib.mjs';

const given = process.argv[2];
const roots = (given ? [given] : ['../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const root = roots.find((p) => existsSync(join(p, 'vendor/explore/data/web/items')) && existsSync(join(p, 'scripts/featured-dishes.mjs')));
if (!root) {
  console.error(`No Recipe Aha clone with the explorer's data found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const data = (f) => JSON.parse(readFileSync(join(root, 'vendor/explore/data', f), 'utf8'));
const items = {};
for (const f of readdirSync(join(root, 'vendor/explore/data/web/items'))) if (f.endsWith('.json')) Object.assign(items, data(join('web/items', f)));

const { readDishes, reasonOut, lineFor } = await import(pathToFileURL(join(root, 'scripts/featured-dishes.mjs')).href);
const dishes = readDishes({ skeleton: data('web/skeleton.json'), app: data('web/app.json'), intros: data('food_summaries.json') });
const qids = new Map(data('food.json').dishes.map((d) => [d.name, d.qid]));
// A dish is listed unless Recipe Aha's rules say it isn't one. A missing photo or a thin page is
// fine here: those rules are for featuring a dish a day, not for naming it.
const keep = new Set(dishes.filter((d) => !/not a dish|named as|overview|blocked/.test(reasonOut(d))).map((d) => d.ref));
const info = Object.fromEntries(dishes.map((d) => [d.ref, { line: lineFor(d), qid: qids.get(d.name) }]));

const ours = JSON.parse(readFileSync('src/data/cuisines.json', 'utf8'));
const catalog = data('catalog_links.json').links;
const pages = new Set(JSON.parse(readFileSync('src/data/findish-ingredients.json', 'utf8')));
const skipped = [];
const out = collectMore({ items, ours, catalog, pages, isDish: (ref) => keep.has(ref), info }, { log: (m) => skipped.push(m) });
writeFileSync('src/data/cuisine-more.json', JSON.stringify(out) + '\n');
const count = (k) => Object.values(out).filter((c) => c[k]).length;
console.log(`${Object.keys(out).length} cuisines from ${root}: ${count('sites')} with recipe sites, ${count('books')} with cookbooks, ${count('dishes')} with dishes, ${count('ingredients')} with key ingredients`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
