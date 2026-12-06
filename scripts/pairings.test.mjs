// collectPairings against a saved sample of Recipe Aha's real pairings (tofu, cumin, basil, agar,
// saved 2026-12-06), plus broken samples.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { collectPairings, MIN_SHOWN } from './pairings-lib.mjs';

const sample = JSON.parse(readFileSync(new URL('./fixtures/recipe-aha-pairings.json', import.meta.url), 'utf8'));

test('keeps the wanted ingredients with enough partners, best first, with our names', () => {
  const out = collectPairings(sample, ['tofu', 'cumin', 'nothing-here'], { minimum: 2, nameOf: (id) => (id === 'soy-sauce' ? 'Soy sauce' : '') });
  assert.deepEqual(Object.keys(out).sort(), ['cumin', 'tofu']);
  assert.equal(out.tofu[0].id, sample.tofu[0].id);
  assert.ok(out.tofu.length >= MIN_SHOWN);
  const soy = out.tofu.find((x) => x.id === 'soy-sauce');
  if (soy) assert.equal(soy.name, 'Soy sauce');
  for (const x of out.tofu) assert.deepEqual(Object.keys(x).sort(), ['band', 'id', 'name', 'together']);
});

test('leaves out ingredients that are not wanted', () => {
  const out = collectPairings(sample, ['basil'], { minimum: 1 });
  assert.deepEqual(Object.keys(out), ['basil']);
});

test('skips a malformed partner, keeps the rest, and logs it', () => {
  const logged = [];
  const broken = { tofu: [{ id: 'x' }, null, { id: 'tofu', together: 9, band: 'strong' }, ...sample.tofu] };
  const out = collectPairings(broken, ['tofu'], { minimum: 1, log: (m) => logged.push(m) });
  assert.equal(out.tofu.length, sample.tofu.length);
  assert.equal(logged.length, 2);
});

test('drops a list with too few partners', () => {
  const out = collectPairings({ a: sample.tofu.slice(0, MIN_SHOWN - 1), b: sample.tofu }, ['a', 'b'], { minimum: 1 });
  assert.deepEqual(Object.keys(out), ['b']);
});

test('refuses a thin result', () => {
  assert.throws(() => collectPairings(sample, ['tofu', 'cumin', 'basil', 'agar']), /Only 4 ingredients/);
  assert.throws(() => collectPairings({}, ['tofu'], { minimum: 1 }), /Only 0/);
  assert.throws(() => collectPairings(null, ['tofu'], { minimum: 1 }), /Only 0/);
});
