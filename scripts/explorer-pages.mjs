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
import { nameKey } from '../src/lib/name-key.mjs';
import { collectPages, curateDishes, mergeIngredients } from './explorer-pages-lib.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = join(root, 'vendor/explore/data/web/items');
const items = {};
for (const f of readdirSync(dir)) if (f.endsWith('.json')) Object.assign(items, JSON.parse(readFileSync(join(dir, f), 'utf8')));
let skipped = 0;
const raw = collectPages(items, { log: () => skipped++ });
const curation = JSON.parse(readFileSync(join(root, 'scripts/ingredient-names.json'), 'utf8'));
// The globe ingredients the reference's own ingredient pages show: they never lose their data.
const facts = JSON.parse(readFileSync(join(root, 'src/data/ingredient-facts.json'), 'utf8'));
const claimed = new Set(Object.entries(facts).flatMap(([id, f]) => [id, f.explorer, nameKey(f.name)].filter(Boolean)));
const mergedIngredients = mergeIngredients(raw, curation, { claimed });
const { aliases, keys, gone, folded } = mergedIngredients;
// The dishes: restaurants and such off the lists, duplicates merged, wrong quotes dropped (dish-names.json).
const dishCuration = JSON.parse(readFileSync(join(root, 'scripts/dish-names.json'), 'utf8'));
const { dishes, ingredients, aliases: dishAliases } = curateDishes(mergedIngredients, dishCuration);
const hidden = [...ingredients.filter((p) => p.hidden).map((p) => p.slug), ...gone.filter((s) => curation.notIngredients.includes(s))];
const hiddenDishes = dishes.filter((d) => d.hidden).length;
// Photos of ingredients that no longer have a page or lost a wrong article: a technique's page may
// still borrow one (src/data/page-photos.ts, each looked at by hand).
const shown = new Set([...dishes, ...ingredients].filter((p) => p.photo).map((p) => `${p.kind}/${p.slug}`));
const spare = [...raw.dishes, ...raw.ingredients].filter((p) => p.photo && !shown.has(`${p.kind}/${p.slug}`)).map(({ kind, slug, name, photo }) => ({ kind, slug, name, photo }));
writeFileSync(join(root, 'src/data/explorer-pages.json'), JSON.stringify({ dishes, ingredients, dishAliases, spare }));
writeFileSync(join(root, 'src/data/ingredient-aliases.json'), JSON.stringify({ aliases, keys, hidden, gone, folded, dishAliases }));
console.log(
  `explorer pages: ${dishes.length} dishes (${hiddenDishes} not dishes), ${ingredients.length} ingredients (${raw.ingredients.length - ingredients.length} merged, folded or without a page)${skipped ? `, ${skipped} skipped` : ''}`,
);
const wrong = [...dishes, ...ingredients].filter((p) => p.articleWrong);
console.log(`Wikipedia article left off as wrong or doubtful on ${wrong.length} pages: ${wrong.map((p) => `${p.kind}/${p.slug}`).join(', ')}`);
