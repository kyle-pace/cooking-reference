// Tests for how the ratio calculator writes amounts (src/lib/amounts.ts) and the ratio in words
// (src/lib/ratio.ts).
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';

// ratio.ts imports amounts without a file extension, so the two are bundled with esbuild first.
const out = fileURLToPath(new URL('../node_modules/.cache/amounts-test/ratio.mjs', import.meta.url));
await build({ entryPoints: [fileURLToPath(new URL('../src/lib/ratio.ts', import.meta.url))], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { said, work } = await import(pathToFileURL(out).href);
const { fraction, volume, teaspoons, grams, weight, count, toBase, MAX_AMOUNT } = await import('../src/lib/amounts.ts');

test('fractions round to kitchen fractions, with thousands separators', () => {
  assert.equal(fraction(1.5), '1½');
  assert.equal(fraction(0.3), '⅓');
  assert.equal(fraction(0.3, true), '¼');
  assert.equal(fraction(5555.5), '5,555½');
  assert.equal(fraction(0.05), '0');
});

test('small volumes are teaspoons, never a part of a tablespoon', () => {
  assert.equal(volume(13), '2½ tsp');
  assert.equal(volume(5), '1 tsp');
  assert.equal(volume(15), '15 ml (1 tbsp)');
  assert.equal(volume(22.5), '23 ml (1½ tbsp)');
  assert.equal(volume(50), '50 ml (3 tbsp + 1 tsp)');
  assert.equal(volume(45), '45 ml (3 tbsp)');
  assert.equal(volume(180), '180 ml (¾ cup)');
  assert.equal(volume(2000), '2 L (8⅓ cups)');
  assert.equal(volume(100000), '100 L (416⅔ cups)');
});

test('teaspoons go to tablespoons and cups as they grow', () => {
  assert.equal(teaspoons(0.1), 'a pinch');
  assert.equal(teaspoons(0.5), '½ tsp');
  assert.equal(teaspoons(2.6), '2½ tsp');
  assert.equal(teaspoons(2.95), '1 tbsp');
  assert.equal(teaspoons(10), '3 tbsp + 1 tsp');
  assert.equal(teaspoons(12), '¼ cup');
});

test('tiny weights never read as 0 g', () => {
  assert.equal(grams(0.1), '0.1 g');
  assert.equal(grams(0.04), 'under 0.1 g');
  assert.equal(grams(0), '0 g');
  assert.equal(grams(0.5), '0.5 g');
  assert.equal(grams(7.4), '7.5 g');
  assert.equal(grams(1250), '1.25 kg');
  assert.equal(grams(100000), '100 kg');
});

test('a weight carries the reading that helps', () => {
  assert.equal(weight(0.5, { liquid: true }), '0.5 g');
  assert.equal(weight(6.5, { liquid: true }), '6.5 g (1¼ tsp)');
  assert.equal(weight(195, { liquid: true }), '195 g (195 ml)');
  assert.equal(weight(300), '300 g (10½ oz)');
  assert.equal(weight(9, { gPerTsp: 6 }), '9 g (1½ tsp)');
  assert.equal(weight(100000, { each: { one: 'yolk', many: 'yolks', size: 18 } }), '100 kg (5,555½ yolks)');
  assert.equal(count(55, { one: 'egg', many: 'eggs', size: 55 }), '1 egg');
});

test('bread dough for 10 g of flour has no zero amounts', () => {
  const calc = {
    slug: 'bread-dough', measure: 'weight', show: 'parts', extras: [],
    parts: [
      { key: 'flour', name: 'flour', per: 100 },
      { key: 'water', name: 'water', per: 65, liquid: true },
      { key: 'salt', name: 'salt', per: 2, gPerTsp: 6 },
      { key: 'yeast', name: 'instant yeast', per: 1, gPerTsp: 3 },
    ],
  };
  const { rows } = work(calc, calc.parts.map((p) => p.per), 10, 'flour');
  for (const row of rows) assert.doesNotMatch(row.text, /^0 g|\(0 /, row.text);
  assert.equal(said(calc, [100, 85, 2, 1]), 'For every 100 g of flour, 85 g of water, 2 g of salt and 1 g of instant yeast');
});

test('units turn into millilitres or grams, and the cap is 100 kg or litres', () => {
  assert.equal(toBase(2, 'tbsp'), 30);
  assert.equal(toBase(1, 'lb'), 453.6);
  assert.equal(MAX_AMOUNT, 100000);
});

test('a baker’s ratio in words keeps grams as decimals', () => {
  const calc = { measure: 'weight', show: 'parts', parts: [{ name: 'flour' }, { name: 'water' }, { name: 'salt' }, { name: 'instant yeast' }] };
  assert.equal(said(calc, [100, 70, 2.5, 0.5]), 'For every 100 g of flour, 70 g of water, 2.5 g of salt and 0.5 g of instant yeast');
  assert.equal(said({ measure: 'volume', show: 'parts', parts: [{ name: 'oil' }, { name: 'acid' }] }, [3, 1]), '3 parts oil to 1 part acid, by volume');
});
