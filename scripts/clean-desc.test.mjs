import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanDesc } from '../src/lib/clean-desc.mjs';

test("Wikidata's line loses editor notes and lines that say nothing to a cook", () => {
  assert.equal(cleanDesc('spice; for the species, use Q158468'), 'Spice');
  assert.equal(cleanDesc('mixture of table salt and ground celery seeds'), 'Mixture of table salt and ground celery seeds');
  assert.equal(cleanDesc('Wikimedia disambiguation page'), '');
  assert.equal(cleanDesc('species of plant'), '');
  assert.equal(cleanDesc('genus of plants'), '');
  assert.equal(cleanDesc('nothospecies of plant'), '');
  assert.equal(cleanDesc('species of plant; fruit'), 'Fruit');
  assert.equal(cleanDesc('cuisine of the Thai people'), 'Cuisine of the Thai people');
  assert.equal(cleanDesc(undefined), '');
});
