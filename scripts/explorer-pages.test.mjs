import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { collectPages, mergeIngredients, onceEach, pageOf, photoOf } from './explorer-pages-lib.mjs';
import { nameKey } from '../src/lib/name-key.mjs';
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

test('one name key for the ways one ingredient is written', () => {
  for (const [a, b] of [['Apples', 'Apple'], ['Anchovies as food', 'Anchovy'], ['Corn starch', 'Cornstarch'], ['Amba (condiment)', 'Amba'], ['Bay leaves', 'Bay leaf'], ['Tomatoes', 'Tomato'], ['Crêpes', 'Crepe']]) assert.equal(nameKey(a), nameKey(b), `${a} / ${b}`);
  assert.notEqual(nameKey('Apricot jam'), nameKey('Apricot'));
  assert.notEqual(nameKey('Asparagus'), nameKey('Asparagus bean'));
});

test('the globe\'s duplicate ingredients merge, Latin names read plainly and non-ingredients are marked', () => {
  const ing = (slug, name, extra = {}) => ({ kind: 'ingredient', slug, name, ...extra });
  const raw = {
    dishes: [
      { kind: 'dish', slug: 'pie', name: 'Pie', ingredients: [['Apples', 'ingredient/apples'], ['Apple', 'ingredient/apple'], ['Anethum', 'ingredient/anethum'], ['Charcoal', 'ingredient/charcoal']] },
      { kind: 'dish', slug: 'grill', name: 'Grill', ingredients: [['Charcoal', 'ingredient/charcoal']] },
    ],
    ingredients: [
      ing('apple', 'Apple', { cooked: [['British cuisine', 'cuisine/british-cuisine', [['Pie', 'dish/pie']]]] }),
      ing('apples', 'Apples', { cooked: [['British cuisine', 'cuisine/british-cuisine', [['Crumble', 'dish/crumble']]], ['French cuisine', 'cuisine/french-cuisine', []]], intro: 'Apples are a fruit, eaten raw and cooked.', wiki: { title: 'Apple', url: 'https://en.wikipedia.org/wiki/Apple' } }),
      ing('anethum', 'Anethum', { with: [['Apples', 'ingredient/apples'], ['Charcoal', 'ingredient/charcoal']] }),
      ing('dill', 'Dill'),
      ing('allium-tuberosum', 'Allium tuberosum'),
      ing('charcoal', 'Charcoal'),
    ],
  };
  const logged = [];
  const out = mergeIngredients(raw, { names: { 'allium-tuberosum': 'Garlic chives' }, same: { anethum: 'dill', ghost: 'dill' }, notIngredients: ['charcoal'] }, { log: (m) => logged.push(m) });
  const by = Object.fromEntries(out.ingredients.map((p) => [p.slug, p]));
  assert.deepEqual(Object.keys(by).sort(), ['allium-tuberosum', 'apple', 'charcoal', 'dill']);
  assert.equal(by.apple.name, 'Apple');
  assert.deepEqual(by.apple.also, ['apples']);
  assert.ok(by.apple.intro, 'the intro comes over from the merged item');
  const british = by.apple.cooked.find((c) => c[1] === 'cuisine/british-cuisine');
  assert.equal(british[2].length, 2);
  assert.ok(by.apple.cooked.some((c) => c[1] === 'cuisine/french-cuisine'));
  assert.equal(by.dill.name, 'Dill');
  assert.deepEqual(by.dill.with, [['Apple', 'ingredient/apple']]);
  assert.deepEqual(by.dill.alsoNames, ['Anethum']);
  assert.equal(by['allium-tuberosum'].name, 'Garlic chives');
  assert.equal(by.charcoal.hidden, true);
  assert.equal(out.aliases.apples, 'apple');
  assert.equal(out.aliases.anethum, 'dill');
  assert.equal(out.keys[nameKey('Apples')], 'apple');
  assert.deepEqual(out.dishes[0].ingredients, [['Apple', 'ingredient/apple'], ['Dill', 'ingredient/dill']], 'charcoal is left out: not an ingredient');
  assert.equal(out.dishes[1].ingredients, undefined, 'a list of only non-ingredients goes away');
  assert.ok(logged.some((m) => m.includes('ghost')), 'a hand entry for a missing slug is logged');
});

test('the hand list names only real slugs', () => {
  const curation = JSON.parse(readFileSync(new URL('./ingredient-names.json', import.meta.url), 'utf8'));
  for (const k of ['names', 'same']) assert.equal(typeof curation[k], 'object');
  assert.ok(Array.isArray(curation.notIngredients));
  for (const [a, b] of Object.entries(curation.same)) assert.notEqual(a, b);
});
