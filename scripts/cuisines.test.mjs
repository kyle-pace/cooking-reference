// The cuisine seed against a saved sample of the explorer's file and a broken one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seedCuisines, recipeAhaCuisines, slug } from './cuisines-lib.mjs';

const thai = {
  id: 'Thai cuisine',
  name: 'Thai cuisine',
  url: 'https://en.wikipedia.org/wiki/Thai_cuisine',
  kind: 'national',
  iso3: 'THA',
  desc: 'Culinary traditions of Siam',
  qid: 'Q841984',
  region: ['Asian cuisine', 'Mainland Southeast Asian cuisine'],
  children: ['Southern Thai cuisine', 'Not in the list'],
};
const southern = { id: 'Southern Thai cuisine', name: 'Southern Thai cuisine', url: 'https://en.wikipedia.org/wiki/Southern_Thai_cuisine', kind: 'regional', qid: 'Q7570290', region: ['Asian cuisine', 'Mainland Southeast Asian cuisine', 'Thai cuisine'], parents: ['Thai cuisine'] };
const vegan = { id: 'Vegan cuisine', name: 'Vegan cuisine', url: 'https://en.wikipedia.org/wiki/Vegan_cuisine', kind: 'style', qid: 'Q1763' };

test('a real sample becomes seed records with the explorer slug, group and family', () => {
  const out = seedCuisines({ cuisines: [thai, southern, vegan] }, { minimum: 3, log: () => {} });
  assert.equal(out.length, 3);
  const t = out.find((c) => c.id === 'Thai cuisine');
  assert.equal(t.slug, 'thai-cuisine');
  assert.equal(t.group, 'Asia');
  assert.deepEqual(t.children, ['Southern Thai cuisine'], 'a child not in the list is dropped');
  assert.equal(out.find((c) => c.id === 'Vegan cuisine').group, 'Ways of eating');
  assert.equal(out.find((c) => c.id === 'Southern Thai cuisine').parents[0], 'Thai cuisine');
});

test('one broken record is skipped and the rest kept; a thin list is refused', () => {
  const skipped = [];
  const out = seedCuisines({ cuisines: [thai, { id: 'Nowhere cuisine', name: 'Nowhere cuisine', url: 'https://example.com/x', qid: 'Q1' }, southern] }, { minimum: 2, log: (m) => skipped.push(m) });
  assert.equal(out.length, 2);
  assert.match(skipped[0], /Nowhere cuisine.*no Wikipedia article/);
  assert.throws(() => seedCuisines({ cuisines: [thai] }, { minimum: 2, log: () => {} }), /only 1 cuisines/);
  assert.throws(() => seedCuisines({ nothing: [] }), /no cuisines list/);
});

test('slugs match the explorer: accents dropped, punctuation to dashes', () => {
  assert.equal(slug('Cuisine of Liguria'), 'cuisine-of-liguria');
  assert.equal(slug('Ichijū-sansai'), 'ichiju-sansai');
});

test('Recipe Aha pages come from the cuisine keys of merged.json', () => {
  const merged = Object.fromEntries([...Array(30)].map((_, i) => [`cuisine/c${i}-cuisine`, `/cuisine/c${i}/#about`]));
  merged['ingredient/tofu'] = '/with/tofu/#about';
  const pages = recipeAhaCuisines(merged);
  assert.equal(pages['c1-cuisine'], '/cuisine/c1/');
  assert.equal(pages['tofu'], undefined);
  assert.throws(() => recipeAhaCuisines({ 'cuisine/one': '/cuisine/one/' }), /too few/);
});
