// The photo set against a sample of the explorer's data and its edge cases.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { collectImages, isFree, photoPath, photoRecord } from './images-lib.mjs';

const img = { src: '/world-cuisine/img/thumb/1/11/Rijsttafel.jpg/500px-Rijsttafel.jpg', w: 500, h: 333, by: 'Jan Willem van Wessel', lic: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0', page: 'https://commons.wikimedia.org/wiki/File:Rijsttafel.jpg' };

test('only free licences are shown', () => {
  for (const ok of ['CC BY-SA 4.0', 'CC BY 2.0', 'CC0', 'Public domain', 'CC BY-SA 3.0 cz', 'PD-US']) assert.ok(isFree(ok), ok);
  for (const no of ['CC BY-NC 2.0', 'CC BY-NC-SA 3.0', 'CC BY-ND 4.0', 'GFDL', '', undefined, 'All rights reserved']) assert.ok(!isFree(no), String(no));
});

test('a photo record keeps the path under the image route and the credit', () => {
  const rec = photoRecord(img, 'Indonesian cuisine');
  assert.deepEqual(rec, { path: 'thumb/1/11/Rijsttafel.jpg/500px-Rijsttafel.jpg', w: 500, h: 333, by: 'Jan Willem van Wessel', lic: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0', page: img.page });
  assert.equal(photoPath('/explore/img/a/ab/X.jpg'), 'a/ab/X.jpg');
  assert.equal(photoPath('https://elsewhere.example/x.jpg'), null);
  const reasons = [];
  assert.equal(photoRecord({ ...img, lic: 'CC BY-NC 2.0' }, 'X', (m) => reasons.push(m)), null);
  assert.equal(photoRecord({ ...img, by: '' }, 'X', (m) => reasons.push(m)), null);
  assert.match(reasons[0], /licence/);
  assert.match(reasons[1], /author/);
});

test('cuisines are keyed by slug, dishes and ingredients by Wikidata id; a thin set is refused', () => {
  const items = {
    'cuisine/thai-cuisine': { n: 'Thai cuisine', img },
    'cuisine/no-photo': { n: 'No photo' },
    'dish/pad-thai': { n: 'Pad thai', img: { ...img, of: 'pad thai' } },
    'ingredient/fish-sauce': { n: 'Fish sauce', img: { ...img, lic: 'CC BY-NC 2.0' } },
  };
  const food = { dishes: [{ id: 'Pad thai', qid: 'Q216869' }, { id: 'Nowhere', qid: 'Q1' }], ingredients: [{ id: 'Fish sauce', qid: 'Q191104' }] };
  const out = collectImages({ items, food }, { minimum: 1, log: () => {} });
  assert.deepEqual(Object.keys(out.cuisines), ['thai-cuisine']);
  assert.deepEqual(Object.keys(out.items), ['Q216869']);
  assert.equal(out.items.Q216869.of, 'pad thai');
  assert.throws(() => collectImages({ items, food }, { minimum: 2, log: () => {} }), /only 1 cuisine photos/);
  assert.throws(() => collectImages({}), /no explorer items/);
});
