// The Ingredients seed against a sample of the explorer's links, Wikidata's answer and a broken row.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titlesFor, titleScore, byTitle, byQid, sparqlFor, sparqlForQids, fromCatalog, buildFacts } from './ingredients-lib.mjs';

const links = { Cumin: { id: 'cumin', name: 'Cumin' }, 'Cumin seed': { id: 'cumin', name: 'Cumin' }, 'Allium sativum': { id: 'garlic', name: 'Garlic' }, Broken: {} };
const rows = [
  { title: { value: 'Cumin' }, item: { value: 'http://www.wikidata.org/entity/Q132624' }, desc: { value: 'species of plant' } },
  { title: { value: 'Allium sativum' }, item: { value: 'http://www.wikidata.org/entity/Q23400' } },
  { title: { value: 'Bad' }, item: { value: 'http://www.wikidata.org/entity/notanid' } },
];
const catalog = fromCatalog({ items: { cumin: { name: 'Cumin', section: 'spices', aliases: ['cumin seeds', 'jeera'] }, garlic: { name: 'Garlic', section: 'produce', aliases: [] }, 'coriander-seed': { name: 'Coriander Seed', section: 'spices', aliases: ['ground coriander'] }, broken: {} } }, { log: () => {} });
const items = { 'ingredient/cumin': { img: { src: '/world-cuisine/img/1/11/Cumin.jpg', w: 500, h: 300, by: 'A', lic: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Cumin.jpg' } } };

test('the catalog name picks the title; hand-picked titles win; broken links are ignored', () => {
  const t = titlesFor(links, { _about: 'note', 'coriander-seed': 'Coriander', garlic: 'Garlic' });
  assert.deepEqual(t, { cumin: 'Cumin', garlic: 'Garlic', 'coriander-seed': 'Coriander' }, 'a hand-picked title wins');
  assert.match(sparqlFor(['Cumin']), /"Cumin"@en/);
});

test('the catalog gives names, other names and section; a nameless item is skipped', () => {
  assert.deepEqual(catalog.cumin, { name: 'Cumin', aliases: ['cumin seeds', 'jeera'], section: 'spices' });
  assert.equal(catalog.broken, undefined);
  assert.deepEqual(fromCatalog({ items: { x: { name: 'X', wikidata: 'Q1' } } }).x.qid, 'Q1');
  assert.deepEqual(fromCatalog({ items: { x: { name: 'X', wikidata: 'nope' } } }).x.qid, undefined);
  assert.match(sparqlForQids(['Q1']), /wd:Q1/);
});

test('facts join title, item, description and photo, and a missing article is logged', () => {
  const reasons = [];
  const facts = buildFacts({ links, titles: { cumin: 'Cumin', garlic: 'Allium sativum', 'coriander-seed': 'Coriander', onion: 'Onion' }, wikidata: byTitle(rows), catalog, items }, { minimum: 1, log: (m) => reasons.push(m) });
  assert.equal(facts.cumin.qid, 'Q132624');
  assert.deepEqual(facts.cumin.aliases, ['cumin seeds', 'jeera']);
  assert.equal(facts.cumin.section, 'spices');
  assert.equal(facts.cumin.linked_by, 'explorer');
  assert.equal(facts.onion, undefined, 'an id the catalog lacks is skipped');
  assert.ok(reasons.some((r) => /onion: not in the catalog/.test(r)));
  assert.equal(facts.cumin.desc, 'species of plant');
  assert.equal(facts.cumin.url, 'https://en.wikipedia.org/wiki/Cumin');
  assert.equal(facts.cumin.photo.path, '1/11/Cumin.jpg');
  assert.equal(facts.cumin.explorer, 'cumin');
  assert.equal(facts.garlic.name, 'Garlic');
  assert.equal(facts.garlic.photo, undefined);
  assert.equal(facts['coriander-seed'], undefined);
  assert.ok(reasons.some((r) => /coriander-seed.*Coriander/.test(r)));
  assert.throws(() => buildFacts({ links, titles: { cumin: 'Cumin' }, wikidata: byTitle(rows), catalog, items }, { minimum: 5, log: () => {} }), /only 1 ingredients/);
});

test("the catalog's own wikidata field wins over the explorer's link", () => {
  const own = fromCatalog({ items: { cumin: { name: 'Cumin', aliases: [], wikidata: 'Q132624' }, garlic: { name: 'Garlic', aliases: [], wikidata: 'Q999' } } });
  const byItem = byQid([{ title: { value: 'Cumin' }, item: { value: 'http://www.wikidata.org/entity/Q132624' }, desc: { value: 'species of plant' } }]);
  const reasons = [];
  const facts = buildFacts({ links, titles: { cumin: 'Cumin seed', garlic: 'Allium sativum' }, wikidata: byTitle(rows), byItem, catalog: own, items }, { minimum: 1, log: (m) => reasons.push(m) });
  assert.equal(facts.cumin.title, 'Cumin');
  assert.equal(facts.cumin.linked_by, 'catalog');
  assert.equal(facts.garlic.title, 'Allium sativum', 'a Q-id with no article falls back to the explorer');
  assert.equal(facts.garlic.linked_by, 'explorer');
  assert.ok(reasons.some((r) => /garlic: the catalog's Q999/.test(r)));
});

test('the title that fits the catalog name best wins, not the first', () => {
  const t = titlesFor({
    'Kaffir lime': { id: 'limes', name: 'Limes' },
    Lime: { id: 'limes', name: 'Limes' },
    'Lime (fruit)': { id: 'limes', name: 'Limes' },
    'Mandarin orange': { id: 'oranges', name: 'Oranges' },
    Orange: { id: 'oranges', name: 'Oranges' },
    'Beef tenderloin': { id: 'beef-steak', name: 'Beef steak' },
    'Allium sativum': { id: 'garlic', name: 'Garlic' },
    Anchovy: { id: 'anchovies', name: 'Anchovies' },
    'Anchovies as food': { id: 'anchovies', name: 'Anchovies' },
    'Celery salt': { id: 'salt', name: 'Salt' },
    'Edible salt': { id: 'salt', name: 'Salt' },
  }, { salt: 'Edible salt' });
  assert.equal(t.limes, 'Lime (fruit)', 'a food bracket beats the bare name and another lime');
  assert.equal(t.oranges, 'Orange', 'the singular beats a kind of orange');
  assert.equal(t['beef-steak'], 'Beef tenderloin', 'with nothing better, the first stays');
  assert.equal(t.garlic, 'Allium sativum');
  assert.equal(t.anchovies, 'Anchovies as food');
  assert.equal(t.salt, 'Edible salt', 'the hand map still wins');
  assert.equal(titleScore('Mustard (condiment)', 'Mustard'), 3);
  assert.equal(titleScore('Mustard (band)', 'Mustard'), 0);
  assert.equal(titleScore('Cumin', 'Cumin'), 2);
  assert.equal(titleScore('Lime', 'Limes'), 1);
  assert.equal(titleScore('Kaffir lime', 'Limes'), 0);
});
