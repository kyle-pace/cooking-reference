// Checks for the home page's search box, run the way the box runs it: the reference's own
// entries (/search.json, from reference.ts) plus the cuisines, ingredients and dishes
// (/search-more.json), ranked by src/lib/search-core.ts. `npm test`. The TypeScript is bundled
// with esbuild into node_modules/.cache first, like reference.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
// The dish and ingredient pages are generated before a build; make them if this checkout has none.
if (!existsSync(here('../data/explorer-pages.json'))) execFileSync(process.execPath, [here('../../scripts/explorer-pages.mjs')], { stdio: 'ignore' });

const cache = here('../../node_modules/.cache/search-test/');
const bundle = async (name, entry) => {
  await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile: cache + name, logLevel: 'error', external: ['astro'] });
  return import(pathToFileURL(cache + name).href);
};
const core = await bundle('core.mjs', here('../lib/search-core.ts'));
const ref = await bundle('reference.mjs', here('./reference.ts'));
const moreRoute = await bundle('more.mjs', here('../pages/search-more.json.ts'));
const homeRoute = await bundle('home.mjs', here('../pages/search.json.ts'));

const entries = await homeRoute.GET().json();
const more = await moreRoute.GET().json();
// The same expansion src/scripts/home-search.ts does.
const extra = Object.entries(more).flatMap(([kind, rows]) =>
  rows.map(([url, name, summary, also = [], text = '']) => ({ kind, slug: url, name, summary, group: '', url, also, text, weight: -3 })),
);
const pool = [...entries, ...extra].map(core.prepare);
const top = (q) => core.rank(pool, q).hits[0]?.p.e.url;

test('everyday questions find the page that answers them first', () => {
  const cases = {
    'how to cook rice': '/ratios/rice/',
    'cook rice': '/ratios/rice/',
    'rice ratio': '/ratios/rice/',
    'salad dressing': '/ratios/vinaigrette/',
    'how do I braise short ribs': '/techniques/braising/',
    'dice an onion': '/techniques/dicing-an-onion/',
    'garam masala': '/blends/garam-masala/',
    'garm masala': '/blends/garam-masala/',
    'brais': '/techniques/braising/',
    'pour over': '/coffee/pour-over/',
    'espresso': '/coffee/espresso/',
    'sauerkraut': '/fermentation/sauerkraut/',
    '5% brine': '/ratios/wet-brine/',
    'cookies': '/ingredients/cookie/',
    'how to make pizza dough': '/ratios/pizza-dough/',
    'japanese': '/meals/japanese/',
    'thai': '/meals/thai/',
    'sichuan': '/cuisines/sichuan-cuisine/',
    'fennel': '/ingredients/fennel-seed/',
    'roasting times': '/charts/roasting/#meat',
    'how long to roast a chicken': '/charts/roasting/#poultry',
    'roasted vegetables': '/charts/roasting/#vegetables',
    'cups to grams': '/charts/conversions/#cup-weights',
    'buttermilk substitute': '/charts/swaps/',
    'medium rare': '/charts/temperatures/#doneness',
    'oven temperatures': '/charts/conversions/#oven',
    'soft ball': '/charts/temperatures/#sugar',
    'pan size conversion': '/charts/conversions/#pans',
    'steaming times': '/charts/braising-and-steaming/#steaming',
  };
  for (const [q, url] of Object.entries(cases)) assert.equal(top(q), url, `"${q}"`);
});

test('a short word is never matched by a letter tacked on or dropped at the end', () => {
  assert.equal(core.typo('cooky', 'cook'), false); // "cookies" isn't "cooking"
  assert.equal(core.typo('garm', 'garam'), true); // a letter missed in the middle still counts
  assert.equal(core.typo('braissing', 'braising'), true);
  // "cookies" no longer finds every page about cooking.
  assert.ok(core.rank(pool, 'cookies').hits.length < 20);
});

test('"coffee" finds the coffee guides and ratios', () => {
  const urls = core.rank(pool, 'coffee').hits.slice(0, 12).map((h) => h.p.e.url);
  for (const u of ['/coffee/pour-over/', '/coffee/french-press/', '/coffee/espresso/', '/coffee/steaming-milk/']) assert.ok(urls.includes(u), `coffee missed ${u}`);
});

test('every Try ask on the home page finds a page first', () => {
  const page = readFileSync(here('../pages/index.astro'), 'utf8');
  const pool_ = page.match(/const ASKS = \[([\s\S]*?)\];/)[1];
  const asks = [...pool_.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.ok(asks.length >= 6);
  for (const a of asks) {
    const { hits, all } = core.rank(pool, a);
    assert.ok(hits.length && all, `"${a}" finds nothing that matches every word`);
  }
});

test('the MCP server finds the same first page', () => {
  assert.equal(ref.search({ query: 'how to cook rice' }).results[0].slug, 'rice');
  assert.equal(ref.search({ query: 'salad dressing' }).results[0].slug, 'vinaigrette');
});

test('the egg, pasta, bean, roux, whipping and pressure cooker guides answer their questions', () => {
  const cases = {
    'how to boil an egg': '/techniques/boiling-eggs/',
    'scrambled eggs': '/techniques/scrambling-eggs/',
    'over easy': '/techniques/frying-eggs/',
    'how to cook pasta': '/techniques/cooking-pasta/',
    'pasta water': '/techniques/cooking-pasta/',
    'dried beans': '/techniques/cooking-dried-beans/',
    'kidney beans': '/techniques/cooking-dried-beans/',
    'how to make a roux': '/techniques/making-a-roux/',
    'whipped cream': '/techniques/whipping-cream/',
    'stiff peaks': '/techniques/whipping-egg-whites/',
    'pressure cooker': '/techniques/pressure-cooking/',
  };
  for (const [q, url] of Object.entries(cases)) assert.equal(top(q), url, `"${q}"`);
});
