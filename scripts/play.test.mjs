// Tests for the games' logic (src/lib/play.ts) against the real dish pool.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROUNDS, FULL, HINT_CAP, choicesFor, dayNumber, dropScore, km, pickDishes, rng } from '../src/lib/play.ts';

const drop = JSON.parse(readFileSync(new URL('../vendor/explore/data/drop.json', import.meta.url), 'utf8'));
const dishes = drop.dishes.map((d) => ({ ...d, c: d.cref.split('/')[1] }));
const cuisines = {};
for (const d of dishes) cuisines[d.c] ??= { name: d.c, href: '', iso: d.iso, fam: [] };
const pool = { places: drop.places, cuisines, dishes };

test('a day picks the same five dishes, from five different countries', () => {
  const a = pickDishes(dishes, rng(42 * 7919));
  const b = pickDishes(dishes, rng(42 * 7919));
  assert.equal(a.length, ROUNDS);
  assert.deepEqual(a.map((d) => d.n), b.map((d) => d.n));
  assert.equal(new Set(a.map((d) => d.iso)).size, ROUNDS);
  assert.notDeepEqual(pickDishes(dishes, rng(43 * 7919)).map((d) => d.n), a.map((d) => d.n));
});

test('days count from No. 1', () => {
  assert.equal(dayNumber(new Date(2026, 10, 10), new Date(2026, 10, 10, 23)), 1);
  assert.equal(dayNumber(new Date(2026, 10, 10), new Date(2026, 11, 6, 8)), 27);
});

test('Dish drop scores by distance, the right country and the hint', () => {
  assert.ok(Math.abs(km([0, 0], [0, 1]) - 111.2) < 0.5);
  const dish = { loc: [41.9, 12.5], iso: 'ITA', kind: 'national' };
  assert.equal(dropScore(dish, { loc: [45, 9], iso: 'ITA' }).s, FULL);
  assert.equal(dropScore({ ...dish, kind: 'regional' }, { loc: [45.5, 9], iso: 'ITA' }).s, 4000);
  assert.ok(dropScore(dish, { loc: [48.8, 2.3], iso: 'FRA' }).s < FULL);
  assert.ok(dropScore(dish, { loc: [-33, 151], iso: 'AUS' }).s < 100);
  assert.equal(dropScore(dish, { loc: [45, 9], iso: 'ITA' }, true).s, HINT_CAP);
  assert.equal(dropScore(dish, { loc: [41.9, 12.6], iso: null }).s, FULL);
});

test('Name the cuisine offers the right answer and three from other countries, never its family', () => {
  const rand = rng(7);
  const withFam = { ...pool, cuisines: { ...cuisines } };
  const roman = dishes.find((d) => d.c === 'roman-cuisine');
  assert.ok(roman, 'the pool has a Roman dish');
  withFam.cuisines['italian-cuisine'] = { name: 'Italian cuisine', href: '', iso: 'XXX', fam: ['roman-cuisine'] };
  for (let i = 0; i < 200; i++) {
    const d = dishes[(i * 37) % dishes.length];
    const c = choicesFor(d, withFam, rand);
    assert.equal(c.length, 4);
    assert.ok(c.includes(d.c));
    const isos = c.filter((s) => s !== d.c).map((s) => withFam.cuisines[s].iso);
    assert.equal(new Set(isos).size, 3, 'three different countries');
    assert.ok(!isos.includes(d.iso), 'none from the dish’s own country');
  }
  for (let i = 0; i < 50; i++) assert.ok(!choicesFor(roman, withFam, rand).includes('italian-cuisine'));
});

test('Dish drop knows the names people type for a country', async () => {
  const { countryNames, countryKey } = await import('../src/lib/play.ts');
  const names = countryNames(drop.places);
  const of = (s) => names.get(countryKey(s));
  for (const s of ['USA', 'United States', 'america', 'United States of America']) assert.equal(of(s), 'USA', s);
  for (const s of ['UK', 'Britain', 'England', 'Scotland', 'Wales', 'United Kingdom']) assert.equal(of(s), 'GBR', s);
  assert.equal(of('Korea'), 'KOR');
  assert.equal(of('North Korea'), 'PRK');
  assert.equal(of('Russia'), 'RUS');
  assert.equal(of('Czech Republic'), 'CZE');
  assert.equal(of('Ivory Coast'), 'CIV');
  assert.equal(of('Cote d’Ivoire'), 'CIV');
  assert.equal(of('  france '), 'FRA');
  assert.equal(of('Narnia'), undefined);
});
