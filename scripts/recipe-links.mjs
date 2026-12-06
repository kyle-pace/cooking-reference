#!/usr/bin/env node
// Refresh src/data/recipe-links.json: the cuisines and dishes the recipe search has recipes for
// (see recipe-links-lib.mjs). Usage: npm run recipe-links [path to a built recipe-aha clone]. It
// reads the clone's built dist/client/explore/links.json, so run `npm run build` there first.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { collectRecipeLinks } from './recipe-links-lib.mjs';

const roots = (process.argv[2] ? [process.argv[2]] : ['../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const file = roots.map((r) => join(r, 'dist/client/explore/links.json')).find(existsSync);
if (!file) {
  console.error(`No built links.json found. Build a recipe-aha clone first. Looked in:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
let skipped = 0;
const out = collectRecipeLinks(JSON.parse(readFileSync(file, 'utf8')), { log: () => skipped++ });
writeFileSync('src/data/recipe-links.json', JSON.stringify(out, null, 1) + '\n');
console.log(`recipe links: ${Object.keys(out.cuisines).length} cuisines, ${Object.keys(out.dishes).length} dishes${skipped ? `, ${skipped} skipped` : ''}`);
