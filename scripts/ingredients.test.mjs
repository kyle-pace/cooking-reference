// The ingredient pages' outside facts (article, the cuisines that cook with it) against a saved
// sample of the explorer's real items (intros left out: they are Wikipedia's words and never
// used), and against broken ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { articleOf, collectIngredients, cuisinesOf, pickItem, slug } from './ingredients-lib.mjs';

const items = JSON.parse(readFileSync(new URL('./fixtures/explorer-ingredients.json', import.meta.url), 'utf8'));
const garlic = items['ingredient/garlic'];

test('the article is only a title and a Wikipedia address', () => {
  assert.deepEqual(articleOf(garlic), { title: 'Garlic', url: 'https://en.wikipedia.org/wiki/Garlic' });
  assert.equal(articleOf({ actions: [{ kind: 'wiki', url: 'https://evil.example/wiki/Garlic' }] }), null);
  assert.equal(articleOf({ actions: [{ kind: 'wiki', url: 'https://en.wikipedia.org/wiki/%E0%A4' }] }), null);
  assert.equal(articleOf(null), null);
});

test('cuisines are only ones we have a page for, most dishes first', () => {
  const ours = new Set(['indonesian-cuisine', 'italian-cuisine', 'georgian-cuisine']);
  const got = cuisinesOf(garlic, ours);
  assert.ok(got.length >= 2 && got.every(([s]) => ours.has(s)));
  assert.ok(got.every((c, i) => i === 0 || got[i - 1][1] >= c[1]));
  assert.deepEqual(cuisinesOf({ sections: [{ h: "Where it's cooked with", groups: [null, ['x'], ['A', 'dish/a', []], ['B', 'cuisine/italian-cuisine', 'no']] }] }, ours), []);
});

test('the explorer item whose name is the catalog’s own wins, else the one in most dishes', () => {
  assert.equal(pickItem('Eggs', ['Egg as food', 'Egg'], { 'Egg as food': 9, Egg: 2 }), 'Egg');
  assert.equal(pickItem('Mushrooms', ['Agaricus bisporus', 'Shiitake'], { Shiitake: 5, 'Agaricus bisporus': 3 }), 'Shiitake');
  assert.equal(pickItem('X', []), null);
  assert.equal(slug('Crème fraîche (food)'), 'creme-fraiche-food');
});

const catalog = {
  sections: [{ id: 'produce', name: 'Produce' }, { id: 'intl', name: 'International' }],
  items: { garlic: { name: 'Garlic', section: 'produce' }, 'fish-sauce': { name: 'Fish Sauce', section: 'intl' }, 'black-garlic': { name: 'Black Garlic', section: 'produce', parent: 'garlic' }, broken: { section: 'produce' } },
};
const links = { Garlic: { id: 'garlic' }, 'Fish sauce': { id: 'fish-sauce' }, Nothing: {}, Ghost: { id: 'black-garlic' } };
const food = { ingredients: [{ id: 'Garlic', name: 'Garlic', dishes: 65 }, { id: 'Fish sauce', name: 'Fish sauce', dishes: 8 }] };
const ours = new Set(['thai-cuisine', 'indonesian-cuisine']);

test('the real sample comes through with aisle, article, cuisines and counts', () => {
  const log = [];
  const out = collectIngredients({ catalog, links, items, food, ours }, { minimum: 2, log: (m) => log.push(m) });
  assert.equal(out.garlic.aisle, 'Produce');
  assert.equal(out.garlic.article.title, 'Garlic');
  assert.ok(out.garlic.dishes > 0 && out.garlic.cuisineCount > 0);
  assert.equal(out['fish-sauce'].cuisines[0][0], 'thai-cuisine');
  // A catalog item the explorer names but has no page for keeps its own facts and is logged
  assert.deepEqual(out['black-garlic'], { name: 'Black Garlic', aisle: 'Produce', parent: 'garlic' });
  // A catalog item with no name is skipped and logged, never fatal
  assert.equal(out.broken, undefined);
  assert.ok(log.some((m) => m.startsWith('broken')) && log.some((m) => m.startsWith('black-garlic')));
});

test('an item the explorer doesn’t link borrows only a broader article, never its cuisines', () => {
  const cat = { sections: catalog.sections, items: { 'ground-ginger': { name: 'Ground Ginger', section: 'produce' } } };
  const broader = { 'ingredient/ginger': { n: 'Ginger', actions: [{ kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Ginger' }], sections: garlic.sections } };
  const out = collectIngredients({ catalog: cat, links: {}, items: broader, food, ours }, { minimum: 0, log: () => {} });
  assert.deepEqual(out['ground-ginger'], { name: 'Ground Ginger', aisle: 'Produce', article: { title: 'Ginger', url: 'https://en.wikipedia.org/wiki/Ginger' }, articleFor: 'Ginger' });
});

test('a thin or missing source is refused, so nothing is written', () => {
  assert.throws(() => collectIngredients({ catalog, links, items, food, ours }, { log: () => {} }), /Only 2/);
  assert.throws(() => collectIngredients({ catalog: {}, links, items, food, ours }), /no catalog/);
});
