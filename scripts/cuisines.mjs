// Refresh src/data/cuisines.json (the seed for the Cuisines section) from the world cuisine
// explorer's cuisine list (this repo's copy in vendor/explore/ by default), and src/data/recipeaha-cuisines.json (which cuisines have a page on
// Recipe Aha) from recipeaha.com. Usage: npm run cuisines [path to a recipe-aha or
// world-cuisines clone]. Refuses a thin list, so a bad sync can't empty the section.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { seedCuisines, recipeAhaCuisines } from './cuisines-lib.mjs';

const given = process.argv[2];
const candidates = given
  ? [resolve(given, 'vendor/explore/data/cuisines.json'), resolve(given, 'data/cuisines.json'), resolve(given)]
  : ['vendor/explore/data/cuisines.json', '../recipe-aha/vendor/explore/data/cuisines.json', '../kyle-pace/recipe-aha/vendor/explore/data/cuisines.json', '../world-cuisines/data/cuisines.json'].map((p) => resolve(p));
const file = candidates.find((p) => existsSync(p));
if (!file) {
  console.error(`No cuisines.json found. Looked at:\n  ${candidates.join('\n  ')}`);
  process.exit(1);
}
const cuisines = seedCuisines(JSON.parse(readFileSync(file, 'utf8')));
writeFileSync('src/data/cuisines.json', JSON.stringify(cuisines) + '\n');
console.log(`${cuisines.length} cuisines from ${file}`);

const res = await fetch('https://recipeaha.com/explore/merged.json');
if (!res.ok) throw new Error(`recipeaha.com/explore/merged.json: ${res.status}`);
const pages = recipeAhaCuisines(await res.json());
writeFileSync('src/data/recipeaha-cuisines.json', JSON.stringify(pages, null, 1) + '\n');
console.log(`${Object.keys(pages).length} cuisine pages on Recipe Aha`);
