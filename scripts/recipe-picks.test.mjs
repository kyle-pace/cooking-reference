// recipe-picks-lib.mjs against a saved slice of the recipe search's real index, plus broken rows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fold, matcher, notMatcher, pickRecipes } from './recipe-picks-lib.mjs';

const sample = JSON.parse(readFileSync(new URL('./fixtures/recipe-index-sample.json', import.meta.url), 'utf8'));
const terms = { _about: 'x', '/techniques/confit/': { words: ['confit'] } };
const wants = { with: ['garlic'], cuisines: { korean: true }, dishes: { bibimbap: 'Bibimbap' }, cuisineDishes: { 'hungarian-cuisine': { names: ['Goulash', 'Stuffed peppers'], ok: [], own: 'Hungarian' } } };
const opts = { minRecipes: 100, log: () => {} };

test('folds accents, case and hyphens, and matches whole words with plurals', () => {
  assert.equal(fold('Crêpes Suzette'), 'crepes suzette');
  const m = matcher(['stir fry', 'confit']);
  assert.ok(m(fold('Beef Stir-Fry')));
  assert.ok(m(fold('Garlic Confits')));
  assert.ok(!m(fold('Confiture')));
});

test('picks recipes for each kind of page, at most six and two per site', () => {
  const out = pickRecipes(sample, terms, wants, opts);
  for (const key of ['words:/techniques/confit/', 'with:garlic', 'cuisine:korean', 'dish:bibimbap']) {
    const p = out.picks[key];
    assert.ok(p && p.r.length > 0 && p.r.length <= 6, key);
    const sites = p.r.map((i) => out.recipes[i][0]);
    for (const s of new Set(sites)) assert.ok(sites.filter((x) => x === s).length <= 2, `${key}: two per site`);
    for (const i of p.r) assert.match(out.recipes[i][2], /^https:\/\//);
  }
  for (const i of out.picks['words:/techniques/confit/'].r) assert.match(out.recipes[i][1], /confit/i);
  for (const i of out.picks['dish:bibimbap'].r) assert.match(out.recipes[i][1], /bibimbap/i);
});

test('a page’s "not" words keep a recipe off it', () => {
  const fits = notMatcher(['dry brine', 'dry brined']);
  assert.ok(!fits(fold('Dry-Brined Turkey with Roasted Onions')));
  assert.ok(fits(fold('Brined Roast Beef')));
  assert.ok(notMatcher(undefined)(fold('Anything')));
  const all = pickRecipes(sample, terms, wants, { ...opts, per: 50, perSite: 50 });
  const names = (out) => out.picks['words:/techniques/confit/'].r.map((i) => out.recipes[i][1]);
  assert.ok(names(all).some((n) => /duck/i.test(n)));
  const out = pickRecipes(sample, { ...terms, '/techniques/confit/': { words: ['confit'], not: ['duck'] } }, wants, { ...opts, per: 50, perSite: 50 });
  assert.ok(names(out).length > 0);
  for (const n of names(out)) assert.doesNotMatch(n, /duck/i);
});

test('a cuisine with no label gets recipes for its dishes, not everyday ones from elsewhere', () => {
  const out = pickRecipes(sample, terms, wants, opts);
  const p = out.picks['dishes-of:hungarian-cuisine'];
  assert.ok(p);
  // Goulash, or stuffed peppers only where the recipe says they are Hungarian.
  for (const i of p.r) assert.match(out.recipes[i][1], /goulash|hungarian/i);
});

test('skips broken rows and refuses a thin index', () => {
  const broken = { ...sample, recipes: [...sample.recipes, null, [999, 'x', '/x/', 0, '', []], [0, '', '/y/', 0, '', []], [0, 'No link', 'ftp://x', 0, '', []]] };
  const skipped = [];
  const out = pickRecipes(broken, terms, wants, { ...opts, log: (m) => skipped.push(m) });
  assert.equal(skipped.length, 4);
  assert.ok(out.picks['words:/techniques/confit/']);
  assert.throws(() => pickRecipes({ ...sample, recipes: sample.recipes.slice(0, 10) }, terms, wants, opts), /thin/);
  assert.throws(() => pickRecipes({}, terms, wants, opts), /missing/);
});

test('keeps each pick’s photo from listed hosts only, and names the hosts it held back', () => {
  const hosts = new Set(sample.recipes.map((r) => r[7]).filter(Boolean).map((u) => new URL(u).hostname));
  const out = pickRecipes(sample, terms, wants, { ...opts, photoHosts: hosts });
  const withPhoto = out.recipes.filter((r) => r[4]);
  assert.ok(withPhoto.length > out.recipes.length / 2);
  // A photo on the recipe's own host is written from "/", any other as a full https address.
  for (const r of withPhoto) assert.match(r[4], /^(\/|https:\/\/)/);
  assert.ok(withPhoto.some((r) => r[4].startsWith('/')));

  const held = new Map();
  const none = pickRecipes(sample, terms, wants, { ...opts, photoHosts: new Set(), heldHosts: held });
  assert.equal(none.recipes.filter((r) => r[4]).length, 0);
  assert.ok(held.size > 0);
  // An http, malformed or non-string photo link is dropped, never passed on.
  const odd = { ...sample, recipes: sample.recipes.map((r, i) => (i < 3 ? [...r.slice(0, 7), i === 0 ? 'http://x.example/a.jpg' : i === 1 ? 'not a link' : 42, ...r.slice(8)] : r)) };
  const oddOut = pickRecipes(odd, terms, wants, { ...opts, photoHosts: hosts });
  for (const r of oddOut.recipes) assert.ok(typeof r[4] === 'string' && !/^http:|not a link/.test(r[4]));
});
