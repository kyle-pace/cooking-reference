// Checks for related links that go both ways (src/lib/related.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bothWays, linkedFrom } from '../src/lib/related.mjs';

const page = (href, related = []) => ({ href, name: href.toUpperCase(), summary: `About ${href}`, related: related.map((h) => ({ name: h.toUpperCase(), note: 'own note', href: h })) });

test('a page gains the pages that link to it, after its own links', () => {
  const m = bothWays([page('a', ['b']), page('b'), page('c', ['b', 'a'])]);
  assert.deepEqual(m.get('b').map((x) => x.href), ['a', 'c']);
  assert.equal(m.get('b')[0].note, 'About a', 'a reverse link says what the linking page is');
  assert.deepEqual(m.get('a').map((x) => x.href), ['b', 'c']);
});

test('a link both ways shows once, keeps its own note, and never points at itself', () => {
  const m = bothWays([page('a', ['b', 'a']), page('b', ['a'])]);
  assert.deepEqual(m.get('a').map((x) => x.href), ['b']);
  assert.equal(m.get('a')[0].note, 'own note');
});

test('the list stops at the cap, own links first', () => {
  const pages = [page('a', ['b', 'c']), ...'bcdefg'.split('').map((h) => page(h, ['a']))];
  assert.deepEqual(bothWays(pages, 4).get('a').map((x) => x.href), ['b', 'c', 'd', 'e']);
});

test('linkedFrom lists each linking page once per target', () => {
  const m = linkedFrom([page('wok', ['stir', 'steam', 'stir']), page('pan', ['stir'])]);
  assert.deepEqual(m.get('stir').map((x) => x.href), ['wok', 'pan']);
  assert.equal(m.get('steam')[0].name, 'WOK');
});
