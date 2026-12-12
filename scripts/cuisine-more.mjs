// Refresh src/data/cuisine-more.json: the recipe sites, cookbooks, dishes and key ingredients a
// cuisine page shows, from the world cuisine explorer's copy in this repo (vendor/explore/, since
// the globe moved here on 2026-12-06; see cuisine-more-lib.mjs). Usage: npm run cuisine-more
// [path to a recipe-aha clone]. Dishes are kept by Recipe Aha's own rules
// (scripts/featured-dishes.mjs there, so the clone is still needed for them), so a sauce, a
// restaurant or a "List of…" article isn't listed as a dish. Refuses a thin result.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { collectMore } from './cuisine-more-lib.mjs';

const given = process.argv[2];
const roots = (given ? [given] : ['../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const rules = roots.find((p) => existsSync(join(p, 'scripts/featured-dishes.mjs')));
if (!rules) {
  console.error(`No Recipe Aha clone (for its featured-dishes rules) found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
// The explorer's data: this repo's own copy, or the clone's if this one has none
const root = [resolve('.'), rules].find((p) => existsSync(join(p, 'vendor/explore/data/web/items')));
if (!root) {
  console.error(`No copy of the explorer's data found in this repo or ${rules}.`);
  process.exit(1);
}
const data = (f) => JSON.parse(readFileSync(join(root, 'vendor/explore/data', f), 'utf8'));
const items = {};
for (const f of readdirSync(join(root, 'vendor/explore/data/web/items'))) if (f.endsWith('.json')) Object.assign(items, data(join('web/items', f)));

const { readDishes, reasonOut, lineFor } = await import(pathToFileURL(join(rules, 'scripts/featured-dishes.mjs')).href);
const dishes = readDishes({ skeleton: data('web/skeleton.json'), app: data('web/app.json'), intros: data('food_summaries.json') });
const qids = new Map(data('food.json').dishes.map((d) => [d.name, d.qid]));
// A dish is listed unless Recipe Aha's rules say it isn't one. A missing photo or a thin page is
// fine here: those rules are for featuring a dish a day, not for naming it.
const keep = new Set(dishes.filter((d) => !/not a dish|named as|overview|blocked/.test(reasonOut(d))).map((d) => d.ref));
// What ranks a cuisine's dishes (src/lib/dish-rank.mjs): how many cuisines each is listed under,
// how many recipes are named for it (src/data/recipe-links.json) and whether it has a photo.
const recipeCounts = JSON.parse(readFileSync('src/data/recipe-links.json', 'utf8')).dishes;
const fromOf = (ref) => (items[ref]?.sections?.find((s) => s.h === "Where it's from")?.links ?? []).map((l) => l[0]);
const introOf = (ref) => (Array.isArray(items[ref]?.intro) ? items[ref].intro.map((p) => (Array.isArray(p) ? p.join('') : String(p))).join(' ') : '');
const info = Object.fromEntries(
  dishes.map((d) => [d.ref, { line: lineFor(d), qid: qids.get(d.name), cuisines: fromOf(d.ref).length || 1, from: fromOf(d.ref), intro: introOf(d.ref), recipes: recipeCounts[d.ref.slice(5)]?.count ?? 0, photo: Boolean(items[d.ref]?.img) }]),
);

const ours = JSON.parse(readFileSync('src/data/cuisines.json', 'utf8'));
const catalog = data('catalog_links.json').links;
const pages = new Set(JSON.parse(readFileSync('src/data/findish-ingredients.json', 'utf8')));
const skipped = [];
const out = collectMore({ items, ours, catalog, pages, isDish: (ref) => keep.has(ref), info }, { log: (m) => skipped.push(m) });
writeFileSync('src/data/cuisine-more.json', JSON.stringify(out) + '\n');
const count = (k) => Object.values(out).filter((c) => c[k]).length;
console.log(`${Object.keys(out).length} cuisines from ${root}: ${count('sites')} with recipe sites, ${count('books')} with cookbooks, ${count('dishes')} with dishes, ${count('ingredients')} with key ingredients`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
