import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { collectPages, onceEach, pageOf, photoOf } from './explorer-pages-lib.mjs';
import { collectRecipeLinks } from './recipe-links-lib.mjs';

const items = JSON.parse(readFileSync(new URL('./fixtures/explorer-items.json', import.meta.url), 'utf8'));
const links = JSON.parse(readFileSync(new URL('./fixtures/recipe-aha-links.json', import.meta.url), 'utf8'));

test('a saved dish keeps its cuisines, ingredients, places to cook it and intro', () => {
  const { page } = pageOf(items['dish/kasha']);
  assert.equal(page.slug, 'kasha');
  assert.ok(page.from.some(([, ref]) => ref === 'cuisine/russian-cuisine'));
  assert.ok(page.ingredients.some(([, ref]) => ref === 'ingredient/buckwheat'));
  assert.ok(page.cook.length > 0 && page.cook.every((r) => /^https?:\/\//.test(r.url)));
  assert.match(page.intro, /buckwheat/);
  assert.equal(page.wiki.url, 'https://en.wikipedia.org/wiki/Kasha');
});

test('a saved ingredient keeps where it is cooked, what with, and where it is grown', () => {
  const { page } = pageOf(items['ingredient/garlic']);
  assert.equal(page.catalog, 'garlic');
  assert.ok(page.cooked.length > 10 && page.cooked[0][2].length > 0);
  assert.ok(page.with.length > 0);
  const grown = Object.values(items).map((i) => pageOf(i).page).find((p) => p?.grown);
  assert.ok(grown.grown.world > 0 && grown.grown.top.length > 0);
});

test('photos move to this site\'s image route, and odd ones are dropped', () => {
  const p = photoOf({ src: '/world-cuisine/img/thumb/a/ab/X.jpg/500px-X.jpg', w: 500, h: 400, by: 'A', lic: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:X.jpg' });
  assert.equal(p.path, 'thumb/a/ab/X.jpg/500px-X.jpg');
  assert.equal(photoOf({ src: 'https://evil.example/x.jpg', w: 1, h: 1, page: 'x' }), undefined);
  assert.equal(photoOf(undefined), undefined);
});

test('broken items and rows are skipped and logged, and a thin copy is refused', () => {
  const logged = [];
  const broken = {
    'dish/bad': { t: 'dish', r: 'dish/Bad Slug', n: 'Bad' },
    'dish/odd': { t: 'dish', r: 'dish/odd', n: 'Odd', sections: [{ h: 'Ingredients', links: [['x', 'javascript:alert(1)'], 'nope', ['Salt', 'ingredient/salt']] }, { h: 'Cook it', rows: [{ name: 'X', url: 'ftp://x' }] }] },
  };
  assert.deepEqual(pageOf(broken['dish/odd']).page.ingredients, [['Salt', 'ingredient/salt']]);
  assert.equal(pageOf(broken['dish/odd']).page.cook, undefined);
  assert.throws(() => collectPages({ ...items, ...broken }, { log: (m) => logged.push(m) }), /thin/);
  assert.ok(logged.some((m) => m.includes('dish/bad')));
  assert.equal(collectPages({ ...items, ...broken }, { minimum: 1, log: () => {} }).dishes.length, 2);
});

test('recipe links read a saved file, skip bad rows and refuse a thin one', () => {
  const out = collectRecipeLinks(links, { minCuisines: 1, minDishes: 1, log: () => {} });
  assert.equal(out.cuisines['american-cuisine'].page, '/cuisine/american/');
  assert.equal(out.dishes.kasha.name, 'Kasha');
  const logged = [];
  const bad = { cuisines: { 'cuisine/x': { page: 'https://evil/' } }, dishes: { 'dish/y': { name: 'Y', count: 1 } } };
  assert.throws(() => collectRecipeLinks(bad, { log: (m) => logged.push(m) }), /thin/);
  assert.equal(logged.length, 2);
  assert.throws(() => collectRecipeLinks(null), /not an object/);
});

test('a dish names each ingredient once, without Wikipedia brackets', () => {
  assert.deepEqual(
    onceEach([
      ['Clams', 'ingredient/clams'],
      ['Clam', 'ingredient/clam'],
      ['Smetana (dairy product)', 'ingredient/smetana-dairy-product'],
      ['Smetana', 'ingredient/smetana'],
      ['Lime (fruit)', 'ingredient/lime-fruit'],
      ['Tomatoes', 'ingredient/tomatoes'],
      ['Tomato', 'ingredient/tomato'],
      ['Potato', 'ingredient/potato'],
      ['Sweet potato', 'ingredient/sweet-potato'],
    ]),
    [
      ['Clams', 'ingredient/clams'],
      ['Smetana', 'ingredient/smetana'],
      ['Lime', 'ingredient/lime-fruit'],
      ['Tomatoes', 'ingredient/tomatoes'],
      ['Potato', 'ingredient/potato'],
      ['Sweet potato', 'ingredient/sweet-potato'],
    ],
  );
});
