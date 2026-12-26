// The hand-picked page photos (src/data/page-photos.ts): each names a globe page that has a photo,
// and the image route's list holds it, so no page asks for a photo the route refuses. The photos picked
// for one page (page-photos.json) carry a full credit, a free licence and a real Commons path.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const pages = JSON.parse(read('../src/data/explorer-pages.json'));
const items = new Map([...pages.dishes, ...pages.ingredients, ...pages.spare].map((p) => [`${p.kind}/${p.slug}`, p]));
const listed = new Set(JSON.parse(read('../vendor/explore/data/web/images.json')).map(decodeURIComponent));
const picks = [...read('../src/data/page-photos.ts').matchAll(/^ {2}'(\/[^']+\/)': \[?'([^']+)'/gm)].map((m) => [m[1], m[2]]);

test('every hand-picked page photo exists, is credited and is one the image route serves', () => {
  assert.ok(picks.length > 90, `only ${picks.length} picks read`);
  for (const [href, ref] of picks) {
    const photo = items.get(ref)?.photo;
    assert.ok(photo, `${href}: ${ref} has no photo`);
    assert.ok(photo.by && photo.lic && photo.page, `${href}: ${ref} has no credit`);
    assert.ok(listed.has(decodeURIComponent(photo.path)), `${href}: ${ref} isn't on the image route's list`);
  }
});

const own = JSON.parse(read('../src/data/page-photos.json'));

test('every photo picked for one page is credited, freely licensed and has a real Commons path', () => {
  assert.ok(Object.keys(own).length > 60);
  for (const [href, p] of Object.entries(own)) {
    assert.ok(p.by && p.of && p.w === 500 && p.h > 0, `${href}: credit, caption or size missing`);
    assert.match(p.lic, /^(Public domain|CC0|CC BY(-SA)? \d\.\d)$/, href);
    assert.ok(p.lic === 'Public domain' || p.licUrl?.startsWith('https://creativecommons.org/'), `${href}: no licence link`);
    // Wikimedia files a photo under the first characters of its name's MD5, so a typo shows here.
    const [thumb, a, ab, file, sized] = decodeURIComponent(p.path).split('/');
    const md5 = createHash('md5').update(file).digest('hex');
    assert.deepEqual([thumb, a, ab, sized], ['thumb', md5[0], md5.slice(0, 2), `500px-${file}`], href);
    assert.equal(decodeURIComponent(p.page), `https://commons.wikimedia.org/wiki/File:${file}`, href);
  }
});

test('no page is picked twice', () => {
  const all = [...picks.map(([h]) => h), ...Object.keys(own)];
  assert.equal(new Set(all).size, all.length);
});
