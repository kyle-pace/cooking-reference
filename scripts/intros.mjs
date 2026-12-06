// Refresh src/data/intros.json: the opening of each cuisine's and ingredient's Wikipedia article,
// from the intros the world cuisine explorer keeps (this repo's copy in vendor/explore/, or a
// Recipe Aha clone's; see intros-lib.mjs). Usage: npm run intros [path to a clone]. Run it after npm run cuisines or
// npm run ingredients. Refuses a thin result.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { collectIntros } from './intros-lib.mjs';

const given = process.argv[2];
const roots = (given ? [given] : ['.', '../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const root = roots.find((p) => existsSync(join(p, 'vendor/explore/data/summaries.json')));
if (!root) {
  console.error(`No Recipe Aha clone with the explorer's intros found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const read = (f) => JSON.parse(readFileSync(join(root, 'vendor/explore/data', f), 'utf8'));
const local = (f) => JSON.parse(readFileSync(join('src/data', f), 'utf8'));
const titles = [...local('cuisines.json').map((c) => c.id), ...Object.values(local('ingredient-facts.json')).map((f) => f.title)];
const skipped = [];
const out = collectIntros(titles, [read('summaries.json'), read('food_summaries.json')], { log: (m) => skipped.push(m) });
writeFileSync('src/data/intros.json', JSON.stringify(out) + '\n');
console.log(`${Object.keys(out).length} intros from ${root}`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
