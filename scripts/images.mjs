// Refresh src/data/images.json: the photos the pages show, from the world cuisine explorer's
// credited Wikimedia Commons set (this repo's copy in vendor/explore/ by default; see
// images-lib.mjs). Usage: npm run images [path to a
// recipe-aha clone]. Refuses a thin set, so a bad sync can't strip the photos.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { collectImages } from './images-lib.mjs';

const given = process.argv[2];
const roots = given ? [resolve(given, 'vendor/explore'), resolve(given)] : ['vendor/explore', '../recipe-aha/vendor/explore', '../kyle-pace/recipe-aha/vendor/explore', '../world-cuisines'].map((p) => resolve(p));
const root = roots.find((p) => existsSync(join(p, 'data/web/items')) && existsSync(join(p, 'data/food.json')));
if (!root) {
  console.error(`No explorer data found. Looked at:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const items = {};
for (const f of readdirSync(join(root, 'data/web/items'))) if (f.endsWith('.json')) Object.assign(items, JSON.parse(readFileSync(join(root, 'data/web/items', f), 'utf8')));
const food = JSON.parse(readFileSync(join(root, 'data/food.json'), 'utf8'));
const skipped = [];
const out = collectImages({ items, food }, { log: (m) => skipped.push(m) });
writeFileSync('src/data/images.json', JSON.stringify(out) + '\n');
console.log(`${Object.keys(out.cuisines).length} cuisine photos and ${Object.keys(out.items).length} dish and ingredient photos from ${root}`);
if (skipped.length) console.log(`${skipped.length} skipped:\n  ${skipped.join('\n  ')}`);
