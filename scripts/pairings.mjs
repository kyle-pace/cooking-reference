// Refresh src/data/pairings.json: what each ingredient goes well with, counted from Recipe Aha's
// recipes with Recipe Aha's own scoring. Usage: npm run pairings [path to a Recipe Aha clone].
// Builds the clone's index (public/index.json) first if it isn't there, which takes a couple of
// minutes. Refuses a thin result, so a broken index never replaces good data.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { collectPairings } from './pairings-lib.mjs';

const given = process.argv[2];
const roots = (given ? [given] : ['../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const root = roots.find((p) => existsSync(join(p, 'src/lib/pairings.mjs')));
if (!root) {
  console.error(`No Recipe Aha clone found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const indexFile = join(root, 'public/index.json');
if (!existsSync(indexFile)) {
  console.log('Building Recipe Aha’s index first…');
  execFileSync(process.execPath, [join(root, 'scripts/build-index.mjs')], { cwd: root, stdio: 'inherit' });
}
const { buildPairings } = await import(pathToFileURL(join(root, 'src/lib/pairings.mjs')).href);
const index = JSON.parse(readFileSync(indexFile, 'utf8'));
const catalog = JSON.parse(readFileSync(join(root, 'vendor/kitchen-catalog/catalog.json'), 'utf8'));
const facts = JSON.parse(readFileSync('src/data/ingredient-facts.json', 'utf8'));

const skipped = [];
const pairs = collectPairings(buildPairings(index, catalog.items), Object.keys(facts), {
  nameOf: (id) => facts[id]?.name || catalog.items[id]?.name,
  log: (m) => skipped.push(m),
});
const recipes = index.recipes.length;
writeFileSync('src/data/pairings.json', JSON.stringify({ built: index.built || '', recipes, pairs }) + '\n');
console.log(`${Object.keys(pairs).length} of ${Object.keys(facts).length} ingredients have pairings, from ${recipes} Recipe Aha recipes (${root})`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
