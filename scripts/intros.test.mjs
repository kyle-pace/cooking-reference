// The Wikipedia intros on cuisine and ingredient pages, against a saved sample of the explorer's
// real extracts, and against broken ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { collectIntros, lead, tidy, MAX } from './intros-lib.mjs';

const fx = JSON.parse(readFileSync(new URL('./fixtures/explorer-intros.json', import.meta.url), 'utf8'));

test('empty pronunciation brackets go, real ones stay word for word', () => {
  assert.match(tidy(fx.food.Cumin), /^Cumin \(Cuminum cyminum\) is a flowering plant/);
  assert.match(tidy(fx.summaries['Korean cuisine']), /\(at least in South Korea\)/);
  assert.match(tidy(fx.summaries['Korean cuisine']), /\(반찬; 飯饌; banchan\)/);
  assert.equal(tidy('Thing ( ; listen) is good , really.'), 'Thing is good, really.');
  assert.equal(tidy(null), '');
});

test('a long intro is cut at the end of a sentence', () => {
  const long = tidy(fx.summaries['Ethiopian cuisine']);
  const cut = lead(long, 300);
  assert.ok(cut.length <= 300 && cut.endsWith('.'));
  assert.ok(long.startsWith(cut));
  assert.equal(lead('One very long sentence with no end at all', 10), '');
  assert.ok(MAX >= 600);
});

test('every real sample comes through; a missing or empty one is logged, never fatal', () => {
  const log = [];
  const titles = ['Korean cuisine', 'Ethiopian cuisine', 'Cumin', 'Allspice', 'Garlic', 'Nowhere cuisine', 'Empty'];
  const out = collectIntros(titles, [fx.summaries, { ...fx.food, Empty: '   ' }, null], { minimum: 5, log: (m) => log.push(m) });
  assert.equal(Object.keys(out).length, 5);
  assert.ok(Object.values(out).every((t) => t.length <= MAX));
  assert.deepEqual(log, ['no intro for Nowhere cuisine', 'no intro for Empty']);
});

test('a thin result is refused, so nothing is written', () => {
  assert.throws(() => collectIntros(['Cumin'], [fx.food], { log: () => {} }), /Only 1 intros/);
});

test("a quote from another article is caught; the common cases keep theirs", async () => {
  const { introIsAbout, introIsAboutFood } = await import('./intros-lib.mjs');
  const intros = JSON.parse(readFileSync(new URL('../src/data/intros.json', import.meta.url), 'utf8'));
  for (const t of ['Italian cuisine', 'Thai cuisine', 'Japanese cuisine', 'Indian cuisine', 'Mexican cuisine']) assert.ok(introIsAboutFood(intros[t]), t);
  assert.equal(introIsAboutFood('The culture of Chicago is known for the invention of several performing arts, including improvisational comedy and house music.'), false);
  assert.equal(introIsAboutFood('Zimbabwe, officially the Republic of Zimbabwe, is a landlocked country in Southeast Africa.'), false);
  assert.equal(introIsAboutFood(undefined), false);
  assert.ok(introIsAbout('Pizza', 'Pizza is an Italian dish typically consisting of a flat base of leavened dough.'));
  assert.ok(introIsAbout('Ramen', 'Ramen (拉麺, ラーメン or らあめん, rāmen) is a Japanese-Chinese fusion noodle dish.'));
  assert.ok(introIsAbout('Karelian pasty', 'Karelian pasties are traditional Finnish pasties.'));
  assert.equal(introIsAbout('Makizushi', 'Sushi is a traditional Japanese dish made with vinegared rice.'), false);
  assert.equal(introIsAbout('Taboon bread', 'A tabun oven, or simply tabun, is a portable clay oven.'), false);
  assert.equal(introIsAbout('Dalma (dish)', 'The cuisine of Odisha is the cuisine of the Indian state of Odisha.'), false);
});

test('a restaurant quoted with its cuisine article is caught', async () => {
  const { introIsAbout } = await import('./intros-lib.mjs');
  assert.equal(introIsAbout('Italian restaurant', 'Italian cuisine is a Mediterranean cuisine consisting of the ingredients and recipes of Italy.'), false);
  assert.ok(introIsAbout('Greek restaurant', 'A Greek restaurant is a restaurant that specializes in Greek cuisine.'));
});
