import test from 'node:test';
import assert from 'node:assert/strict';
import { alsoCalled } from '../src/lib/also-called.mjs';

test('"Also called" keeps real other names and drops recipe wording', () => {
  assert.deepEqual(alsoCalled('Carrots', ['carrot']), []);
  assert.deepEqual(alsoCalled('Garlic', ['ajo', 'bawang', 'cloves garlic', 'garlic cloves']), ['ajo', 'bawang']);
  assert.deepEqual(alsoCalled('Cumin', ['cumin seed', 'cumin seeds', 'ground cumin', 'jeera', 'cumin powder']), ['jeera']);
  assert.deepEqual(alsoCalled('Limes', ['key limes', 'lime', 'lime juice', 'lime wedges', 'lime zest', 'persian limes']), ['key limes', 'persian limes']);
  assert.deepEqual(alsoCalled('Green onion', ['green onions', 'scallion', 'scallions', 'spring onion', 'spring onions']), ['scallion', 'spring onion']);
  assert.deepEqual(alsoCalled('Chicken', ['chicken for stir fry', 'poultry']), ['poultry']);
  assert.equal(alsoCalled('Beef steak', 'a b c d e f g h'.split(' ').map((x) => `${x} cut`)).length, 6, 'a long list is cut short');
});
