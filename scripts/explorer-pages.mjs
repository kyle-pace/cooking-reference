#!/usr/bin/env node
// Writes src/data/explorer-pages.json (generated, not committed) from the explorer's items in
// vendor/explore/data/web/items/: the dish and ingredient pages under /dishes/ and /ingredients/
// (see explorer-pages-lib.mjs), with the globe's ingredients merged and named for cooks by
// scripts/ingredient-names.json (mergeIngredients). Also writes src/data/ingredient-aliases.json
// (generated): which slugs were merged into which, and each name key's slug, small enough for
// the Worker's /globe/ingredient/ route. Run by `npm run build` and `npm run dev`.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectPages, curateDishes, mergeIngredients } from './explorer-pages-lib.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = join(root, 'vendor/explore/data/web/items');
const items = {};
for (const f of readdirSync(dir)) if (f.endsWith('.json')) Object.assign(items, JSON.parse(readFileSync(join(dir, f), 'utf8')));
let skipped = 0;
const raw = collectPages(items, { log: () => skipped++ });
const curation = JSON.parse(readFileSync(join(root, 'scripts/ingredient-names.json'), 'utf8'));
const mergedIngredients = mergeIngredients(raw, curation);
const { aliases, keys } = mergedIngredients;
// The dishes: restaurants and such off the lists, duplicates merged, wrong quotes dropped (dish-names.json).
const dishCuration = JSON.parse(readFileSync(join(root, 'scripts/dish-names.json'), 'utf8'));
const { dishes, ingredients, aliases: dishAliases } = curateDishes(mergedIngredients, dishCuration);
const hidden = ingredients.filter((p) => p.hidden).map((p) => p.slug);
const hiddenDishes = dishes.filter((d) => d.hidden).length;
writeFileSync(join(root, 'src/data/explorer-pages.json'), JSON.stringify({ dishes, ingredients, dishAliases }));
writeFileSync(join(root, 'src/data/ingredient-aliases.json'), JSON.stringify({ aliases, keys, hidden, dishAliases }));
console.log(
  `explorer pages: ${dishes.length} dishes (${hiddenDishes} not dishes), ${ingredients.length} ingredients (${raw.ingredients.length - ingredients.length} merged, ${hidden.length} not ingredients)${skipped ? `, ${skipped} skipped` : ''}`,
);
