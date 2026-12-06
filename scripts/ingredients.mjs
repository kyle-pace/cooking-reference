// Refresh src/data/ingredients.json: each KitchenCatalog ingredient's name and aisle, and from
// the world cuisine explorer its Wikipedia article and the cuisines that cook with it (see
// ingredients-lib.mjs). Usage: npm run ingredients [path to a recipe-aha clone]. Recipe Aha
// keeps copies of both the catalog (vendor/kitchen-catalog) and the explorer (vendor/explore).
// Refuses a thin result, so a bad copy can't strip the ingredient pages.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { collectIngredients } from './ingredients-lib.mjs';

const given = process.argv[2];
const roots = (given ? [given] : ['../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const root = roots.find((p) => existsSync(join(p, 'vendor/explore/data/web/items')) && existsSync(join(p, 'vendor/kitchen-catalog/catalog.json')));
if (!root) {
  console.error(`No Recipe Aha clone with the catalog and the explorer's data found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const read = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const items = {};
const dir = 'vendor/explore/data/web/items';
for (const f of readdirSync(join(root, dir))) if (f.endsWith('.json')) Object.assign(items, read(join(dir, f)));

const ours = new Set(JSON.parse(readFileSync('src/data/cuisines.json', 'utf8')).map((c) => c.slug));
const skipped = [];
const out = collectIngredients(
  {
    catalog: read('vendor/kitchen-catalog/catalog.json'),
    links: read('vendor/explore/data/catalog_links.json').links,
    items,
    food: read('vendor/explore/data/food.json'),
    ours,
  },
  { log: (m) => skipped.push(m) },
);
writeFileSync('src/data/ingredients.json', JSON.stringify(out) + '\n');
const all = Object.values(out);
console.log(`${all.length} ingredients from ${root}: ${all.filter((i) => i.article).length} with an article, ${all.filter((i) => i.cuisines).length} with cuisines`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
