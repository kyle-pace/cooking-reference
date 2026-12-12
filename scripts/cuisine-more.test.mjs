// The extras on a cuisine page (recipe sites, cookbooks, dishes, key ingredients) against a saved
// sample of the explorer's real items, and against broken ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { booksOf, collectMore, dishesOf, ingredientsOf, madeWith, sitesOf } from './cuisine-more-lib.mjs';

const items = JSON.parse(readFileSync(new URL('./fixtures/explorer-cuisines.json', import.meta.url), 'utf8'));
const korean = items['cuisine/korean-cuisine'];

test('recipe sites and cookbooks keep the explorer’s name, link and note', () => {
  const sites = sitesOf(korean);
  assert.ok(sites.some((s) => s.name === 'Maangchi' && s.url.startsWith('https://') && s.note));
  const books = booksOf(korean);
  assert.ok(books.length >= 1 && books.every((b) => b.name && b.by));
});

test('a book with no link of its own links by ISBN, or not at all', () => {
  const books = booksOf({ sections: [{ h: 'Cookbooks', rows: [{ name: 'A', sub: 'X', url: '', isbn: '9780544129894' }, { name: 'B', sub: 'Y', url: '' }] }] });
  assert.equal(books[0].url, 'https://openlibrary.org/isbn/9780544129894');
  assert.equal('url' in books[1], false);
  // The real Welsh row has neither
  assert.equal(booksOf(items['cuisine/welsh-cuisine'])[0].url, undefined);
});

test('a broken row is skipped and logged, never fatal', () => {
  const log = [];
  const broken = { r: 'cuisine/x', sections: [{ h: 'Recipe sites', rows: [{ name: 'Bad', url: 'javascript:alert(1)' }, { url: 'https://ok.example/' }, null, { name: 'Good', url: 'https://good.example/' }] }, { h: 'Cookbooks', rows: [{}, 'nonsense'] }, { h: 'Dishes', links: [null, ['x'], ['Pho', 'cuisine/not-a-dish']] }] };
  assert.deepEqual(sitesOf(broken, (m) => log.push(m)).map((s) => s.name), ['Good']);
  assert.deepEqual(booksOf(broken, (m) => log.push(m)), []);
  assert.deepEqual(dishesOf(broken), []);
  assert.ok(log.length >= 3);
  assert.deepEqual(sitesOf({}), []);
});

test('dishes keep only what Recipe Aha calls a dish, with lines first, and lose the "(food)" tag', () => {
  const bhutan = items['cuisine/bhutanese-cuisine'];
  const all = dishesOf(bhutan, { info: { 'dish/momo-food': { line: 'A Tibetan dish made with flour and meat.', qid: 'Q134092' } } });
  assert.deepEqual(all.map((d) => d.name), ['Momo', 'Ema datshi']);
  assert.equal(all[0].line, 'Made with flour and meat.');
  assert.equal(all[0].href, '/globe/dish/momo-food/');
  assert.deepEqual(dishesOf(bhutan, { isDish: (ref) => ref !== 'dish/momo-food' }).map((d) => d.name), ['Ema datshi']);
});

test('a dish line keeps only what it is made with', () => {
  assert.equal(madeWith('A Chinese soup made with dashi and broth.'), 'Made with dashi and broth.');
  assert.equal(madeWith('Made with rice, egg and nori, and cooked in 5 cuisines.'), 'Made with rice, egg and nori.');
  assert.equal(madeWith(''), '');
  assert.equal(madeWith(undefined), '');
});

test('key ingredients link to Recipe Aha’s page when it has one, else the explorer’s', () => {
  const ings = ingredientsOf(items['cuisine/bhutanese-cuisine'], { catalog: { 'Chili pepper': { id: 'chili-peppers' } }, pages: new Set(['chili-peppers']) });
  assert.deepEqual(ings, [
    { name: 'Chili pepper', href: 'https://recipeaha.com/with/chili-peppers/' },
    { name: 'Datshi', href: '/globe/ingredient/datshi/' },
  ]);
});

test('every cuisine of ours is gathered by slug; a thin result is refused', () => {
  const ours = [{ slug: 'korean-cuisine' }, { slug: 'bhutanese-cuisine' }, { slug: 'nowhere-cuisine' }];
  const out = collectMore({ items, ours }, { minimum: 2, log: () => {} });
  assert.deepEqual(Object.keys(out).sort(), ['bhutanese-cuisine', 'korean-cuisine']);
  assert.throws(() => collectMore({ items, ours }, { minimum: 3, log: () => {} }), /Only 2 cuisines/);
  assert.throws(() => collectMore({ ours }), /no explorer items/);
});

test("a cuisine's own famous dishes lead, not the first in the alphabet or one shared with many", () => {
  const japan = {
    r: 'cuisine/japanese-cuisine',
    n: 'Japanese cuisine',
    sections: [
      {
        h: 'Dishes',
        links: [
          ['Chikuwa', 'dish/chikuwa'],
          ['Curry bread', 'dish/curry-bread'],
          ['Fish and chips', 'dish/fish-and-chips'],
          ['List of Japanese restaurants', 'dish/list-of-japanese-restaurants'],
          ['Japanese restaurant', 'dish/japanese-restaurant'],
          ['Ramen', 'dish/ramen'],
          ['Sushi', 'dish/sushi'],
          ['Jiaozi', 'dish/jiaozi'],
        ],
      },
    ],
  };
  const info = {
    'dish/fish-and-chips': { cuisines: 10, recipes: 3, photo: true },
    'dish/ramen': { cuisines: 1, recipes: 155, photo: true },
    'dish/sushi': { cuisines: 1, recipes: 75, photo: true },
    // Shared, popular, but its intro says it's another cuisine's: it goes to the back.
    'dish/jiaozi': { cuisines: 2, recipes: 40, photo: true, from: ['Chinese cuisine', 'Japanese cuisine'], intro: 'Jiaozi are Chinese dumplings. They are eaten in Japan too.' },
  };
  const names = dishesOf(japan, { info, max: 4 }).map((d) => d.name);
  assert.deepEqual(names, ['Ramen', 'Sushi', 'Chikuwa', 'Curry bread']);
  const order = dishesOf(japan, { info }).map((d) => d.name);
  assert.ok(order.indexOf('Jiaozi') > order.indexOf('Curry bread'), 'a dish whose intro calls it another cuisine\'s comes after this one\'s own');
  assert.ok(!dishesOf(japan, { info }).some((d) => /restaurant/i.test(d.name)), 'lists and restaurants are not dishes');
});
