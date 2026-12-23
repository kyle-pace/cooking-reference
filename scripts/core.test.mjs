// Tests for the core recipes: the arithmetic (src/lib/core.ts) and the ratio each version of the
// soup comes to from its own amounts (src/data/core-recipes.ts).
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';

const out = fileURLToPath(new URL('../node_modules/.cache/core-test/core.mjs', import.meta.url));
await build({
  stdin: { contents: "export * from './src/lib/core'; export * from './src/data/core-recipes';", resolveDir: fileURLToPath(new URL('..', import.meta.url)), loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error',
});
const { amount, figure, inWords, about, coreRecipes, coreOf, coreHref, persOf, fits, settle, sum, partsOf } = await import(pathToFileURL(out).href);

test('amounts scale and stay measurable', () => {
  assert.equal(amount({ name: 'Stock', n: 5, unit: 'cup' }, 1.5), '7½ cups');
  assert.equal(amount({ name: 'Flour', n: 0.25, unit: 'cup' }, 0.5), '2 tbsp');
  assert.equal(amount({ name: 'Celery', n: 2, unit: 'stalk', many: 'stalks' }, 0.5), '1 stalk');
  assert.equal(amount({ name: 'Celery', n: 2, unit: 'stalk', many: 'stalks' }, 2), '4 stalks');
  assert.equal(amount({ name: 'Eggs', n: 3, unit: '' }, 0.5), '1½');
  // Never nothing, for any item at any size the page offers.
  for (const r of coreRecipes) for (const p of r.parts) for (const o of p.options) for (const i of o.items) for (const t of [0.5, 1, 1.5, 2]) assert.doesNotMatch(amount(i, t), /^0( |$)/, i.name);
});

test('a part with nothing in it is left out of the ratio', () => {
  assert.equal(figure([4, 2.5, 0]), '4 : 2½');
  assert.equal(inWords([4, 2.5, 0], ['liquid', 'filling', 'base']), '4 parts liquid to 2½ parts filling, by weight');
  assert.equal(about(83), 'About 1 hour 25 minutes');
});

test('the simple soup is the ratio its page teaches', () => {
  const [soup] = coreRecipes;
  const figures = Object.fromEntries(soup.versions.map((v) => [v.id, figure(persOf(soup, v))]));
  assert.equal(figures.simple, '4 : 2 : 1');
  assert.equal(figures.miso, '4 : 1');
  assert.equal(figures.harira, '4 : 1½ : 2');
  for (const v of soup.versions) assert.ok(persOf(soup, v)[1] >= soup.slide.range[0] && persOf(soup, v)[1] <= soup.slide.range[1], v.id);
});

test('a cuisine finds its version', () => {
  const [thai] = coreOf('thai-cuisine');
  assert.equal(coreHref(thai.recipe, thai.version), '/core/soup/?as=tom-kha');
  assert.deepEqual(coreOf('french-cuisine'), []);
});

test('things that clash don\'t go together', () => {
  const [{ goes }] = coreRecipes;
  // The mix Kyle ran into: coconut milk, tofu and wakame, flour, lemon and parsley.
  assert.equal(fits(goes, { liquid: 'coconut', filling: 'tofu', base: 'none', body: 'flour', finish: 'lemon' }), false);
  assert.equal(fits(goes, { liquid: 'coconut', filling: 'veg', base: 'classic', body: 'cream', finish: 'lime' }), false);
  assert.equal(fits(goes, { liquid: 'stock', filling: 'chicken', base: 'classic', body: 'blend', finish: 'lemon' }), false);
  assert.equal(fits(goes, { liquid: 'stock', filling: 'veg', base: 'leek', body: 'cream', finish: 'dill' }), true);
});

test('a pick changes as little else as it can', () => {
  const [{ goes, versions }] = coreRecipes;
  const known = versions.map((v) => v.picks);
  const from = (id, key, to) => settle(goes, versions.find((v) => v.id === id).picks, key, to, known);
  assert.deepEqual(from('simple', 'body', 'cream'), { ...versions[0].picks, body: 'cream' });
  // Coconut milk only needs the lemon turned into lime.
  assert.deepEqual(from('simple', 'liquid', 'coconut'), { ...versions[0].picks, liquid: 'coconut', finish: 'lime' });
  assert.deepEqual(from('simple', 'base', 'lemongrass').finish, 'thai');
});

test('every pick from every mix the page can reach lands on one that goes together', () => {
  for (const r of coreRecipes) {
    const known = r.versions.map((v) => v.picks);
    const seen = new Map();
    const queue = [...known];
    while (queue.length) {
      const at = queue.pop();
      const id = JSON.stringify(at);
      if (seen.has(id)) continue;
      seen.set(id, at);
      assert.ok(fits(r.goes, at), id);
      const g = (key) => sum(r.parts.find((p) => p.key === key).options.find((o) => o.id === at[key]).items);
      const filling = partsOf(g(r.slide.part), g(r.against), r.whole);
      assert.ok(filling >= r.slide.range[0] && filling <= r.slide.range[1], id);
      for (const p of r.parts) for (const o of p.options) {
        const next = settle(r.goes, at, p.key, o.id, known);
        assert.equal(next[p.key], o.id, 'the pick itself is kept');
        queue.push(Object.fromEntries(r.parts.map((x) => [x.key, next[x.key]])));
      }
    }
    assert.ok(seen.size > 100, `${seen.size} mixes`);
    console.log(`${r.slug}: ${seen.size} mixes reached`);
  }
});
