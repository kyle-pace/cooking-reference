// The hand-picked page photos (src/data/page-photos.ts): each names a globe page that has a photo,
// and the image route's list holds it, so no page asks for a photo the route refuses.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const pages = JSON.parse(read('../src/data/explorer-pages.json'));
const items = new Map([...pages.dishes, ...pages.ingredients].map((p) => [`${p.kind}/${p.slug}`, p]));
const listed = new Set(JSON.parse(read('../vendor/explore/data/web/images.json')).map(decodeURIComponent));
const picks = [...read('../src/data/page-photos.ts').matchAll(/^ {2}'(\/[^']+\/)': \[?'([^']+)'/gm)].map((m) => [m[1], m[2]]);

test('every hand-picked page photo exists, is credited and is one the image route serves', () => {
  assert.ok(picks.length > 100, `only ${picks.length} picks read`);
  for (const [href, ref] of picks) {
    const photo = items.get(ref)?.photo;
    assert.ok(photo, `${href}: ${ref} has no photo`);
    assert.ok(photo.by && photo.lic && photo.page, `${href}: ${ref} has no credit`);
    assert.ok(listed.has(decodeURIComponent(photo.path)), `${href}: ${ref} isn't on the image route's list`);
  }
});

test('no page is picked twice', () => {
  assert.equal(new Set(picks.map(([h]) => h)).size, picks.length);
});
