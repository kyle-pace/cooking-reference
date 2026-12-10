#!/usr/bin/env node
// Refresh src/data/recipe-picks.json: a few recipes for each page (see recipe-picks-lib.mjs).
// Usage: npm run recipe-picks [path to a recipe-aha clone]. Reads the clone's public/index.json,
// building it first (node scripts/build-index.mjs there, about a minute) if it isn't built.
// Run `npm run recipe-links` first when the recipe search has new cuisines or dishes.
// Photos: each pick keeps the recipe site's own photo from the index, but only on a host listed in
// .agents/allowed-hosts.txt here; others are dropped and listed below, to be copied over from
// the recipe search's own list (its comment included) and the script run again.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pickRecipes, hostOf } from './recipe-picks-lib.mjs';

const roots = (process.argv[2] ? [process.argv[2]] : ['../recipe-search', '../recipe-aha', '../kyle-pace/recipe-aha']).map((p) => resolve(p));
const root = roots.find((r) => existsSync(join(r, 'scripts/build-index.mjs')));
if (!root) {
  console.error(`No recipe-aha clone found. Looked in:\n  ${roots.join('\n  ')}`);
  process.exit(1);
}
const file = join(root, 'public/index.json');
if (!existsSync(file)) execFileSync('node', ['scripts/build-index.mjs'], { cwd: root, stdio: 'inherit' });
if (!existsSync('src/data/explorer-pages.json')) execFileSync('node', ['scripts/explorer-pages.mjs'], { stdio: 'inherit' });

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const links = read('src/data/recipe-links.json');
const facts = read('src/data/ingredient-facts.json');
const explorer = read('src/data/explorer-pages.json');
const terms = read('scripts/recipe-terms.json');

const cuisines = {};
for (const v of Object.values(links.cuisines)) cuisines[v.page.split('/')[2]] = true;
// The meal guides' cuisines (src/data/meals.ts, findish.cuisine).
for (const m of readFileSync('src/data/meals.ts', 'utf8').matchAll(/cuisine: '([a-z0-9-]+)'/g)) cuisines[m[1]] = true;
// Every globe dish, by the name the recipe search knows it by where it has one.
const dishes = Object.fromEntries(explorer.dishes.map((p) => [p.slug, links.dishes[p.slug]?.name ?? p.name.replace(/ \(.*\)$/, '')]));
const withIds = [...Object.keys(facts), ...explorer.ingredients.map((p) => p.catalog).filter(Boolean)];

const more = read('src/data/cuisine-more.json');
const cuisineDishes = {};
// Its parents' recipe labels are fine on its dish recipes (Sichuan dishes labelled Chinese).
const globeCuisines = read('src/data/cuisines.json');
const byId = new Map(globeCuisines.map((c) => [c.id, c]));
const searchSlug = new Map(Object.entries(links.cuisines).map(([slug, v]) => [slug, v.page.split('/')[2]]));
for (const [slug, m] of Object.entries(more)) {
  if (!m.dishes?.length) continue;
  const c = globeCuisines.find((x) => x.slug === slug);
  const ok = (c?.parents ?? []).map((id) => searchSlug.get(byId.get(id)?.slug)).filter(Boolean);
  cuisineDishes[slug] = { names: m.dishes.map((d) => d.name), ok, own: (c?.name ?? '').replace(/ cuisine$/i, '').replace(/^Cuisine of (the )?/i, '') };
}

const photoHosts = new Set(
  readFileSync('.agents/allowed-hosts.txt', 'utf8')
    .split('\n')
    .map((l) => l.replace(/#.*/, '').trim().toLowerCase())
    .filter(Boolean),
);
const heldHosts = new Map();
let skipped = 0;
const out = pickRecipes(read(file), terms, { with: withIds, cuisines, dishes, cuisineDishes }, { photoHosts, heldHosts, log: () => skipped++ });
writeFileSync('src/data/recipe-picks.json', JSON.stringify(out) + '\n');
const kinds = {};
for (const k of Object.keys(out.picks)) kinds[k.split(':')[0]] = (kinds[k.split(':')[0]] || 0) + 1;
const withPhoto = out.recipes.filter((r) => r[4]).length;
console.log(`recipe picks: ${out.recipes.length} recipes (${withPhoto} with a photo) for ${JSON.stringify(kinds)}${skipped ? `, ${skipped} rows skipped` : ''}`);
// Hosts whose photos were held back, among all the index's recipes (not only the picked ones).
if (heldHosts.size) console.log(`photos held back, host not in .agents/allowed-hosts.txt:\n  ${[...heldHosts].sort((a, b) => b[1] - a[1]).map(([h, n]) => `${h} (${n})`).join('\n  ')}`);
const used = new Set(out.recipes.filter((r) => r[4]).map((r) => (r[4].startsWith('/') ? hostOf(r[2]) : hostOf(r[4]))));
console.log(`photo hosts used: ${used.size}`);
