// Checks for the MCP server's answers (src/mcp/reference.ts), run against the reference's real
// data: `npm test`. reference.ts is TypeScript that imports the site's data, so it's bundled
// with esbuild (already installed with Astro) into node_modules/.cache first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';

const out = fileURLToPath(new URL('../../node_modules/.cache/mcp-test/reference.mjs', import.meta.url));
await build({ entryPoints: [fileURLToPath(new URL('./reference.ts', import.meta.url))], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const R = await import(pathToFileURL(out).href);

const SITE = 'https://cookreference.com/';
const contents = R.listContents();
const all = (key) => contents.sections.find((s) => s.key === key).entries;

test('every entry answers with its page url and its sources', () => {
  const checks = [
    ...all('techniques').map((e) => R.getTechnique({ name: e.slug })),
    ...all('fermentation').map((e) => R.getTechnique({ name: e.slug })),
    ...all('coffee').map((e) => (e.url.includes('/coffee/') && R.getRatio({ name: e.slug }).error ? R.getTechnique({ name: e.slug }) : R.getRatio({ name: e.slug }))),
    ...all('ratios').map((e) => R.getRatio({ name: e.slug })),
    ...all('blends').map((e) => R.getBlend({ name: e.slug })),
    ...all('meals').map((e) => R.howAMealIsBuilt({ cuisine: e.slug })),
    ...all('equipment').map((e) => R.getEquipment({ name: e.slug })),
  ];
  assert.ok(checks.length > 140, `only ${checks.length} entries`);
  for (const a of checks) {
    assert.equal(a.error, undefined, `${a.error}`);
    assert.ok(a.url.startsWith(SITE), `${a.name} has no page url`);
    assert.ok(Array.isArray(a.sources), `${a.name} has no sources`);
    assert.ok(a.sources.length || a.sources_note || a.learn_it_from?.length, `${a.name} says nothing about where it comes from`);
    // Wikipedia facts keep their licence line, like the pages' Sources section.
    if (a.sources.some((s) => s.site === 'Wikipedia')) {
      assert.match(a.license, /CC BY-SA 4\.0/, `${a.name} lost its licence line`);
      for (const s of a.sources) assert.match(s.url, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    }
  }
});

test('every ratio and blend names a background source, and says that is what it is', () => {
  for (const e of [...all('ratios'), ...all('blends')]) {
    const a = e.url.includes('/blends/') ? R.getBlend({ name: e.slug }) : R.getRatio({ name: e.slug });
    assert.ok(a.sources.length > 0, `${a.name} has no background source`);
    assert.equal(a.sources_are, 'background', `${a.name} should mark its sources as background`);
    assert.match(a.sources_note, /background/, `${a.name} should say the amounts are its own`);
    for (const s of a.sources) assert.match(s.wikidata ?? '', /^Q\d+$/, `${a.name}: source "${s.title}" needs a Wikidata id`);
  }
});

test('the slug from list_contents always gets the entry it names', () => {
  for (const e of all('techniques')) assert.equal(R.getTechnique({ name: e.slug }).slug, e.slug);
  for (const e of all('ratios')) assert.equal(R.getRatio({ name: e.slug }).slug, e.slug);
  for (const e of all('blends')) assert.equal(R.getBlend({ name: e.slug }).slug, e.slug);
});

test('fermentation keeps its salt amounts and safety signs exactly, with the tested sources', () => {
  const f = R.getTechnique({ name: 'fermenting vegetables' });
  assert.equal(f.slug, 'fermenting-vegetables');
  const steps = f.steps.join(' ');
  assert.match(steps, /3% salt for shredded vegetables \(27 g per liter/);
  assert.match(steps, /5% for whole or large pieces \(45 g per liter\)/);
  assert.match(steps, /68 to 75°F \(20 to 24°C\)/);
  assert.ok(f.safety.exact);
  assert.ok(f.safety.checked_against.some((s) => s.by === 'National Center for Home Food Preservation'));
  assert.ok(f.safety.discard_if.some((d) => /mold|slime|rotten/i.test(d)));
  assert.ok(f.notes.some((n) => /exactly as written/.test(n)));
  const k = R.getTechnique({ name: 'sauerkraut' });
  assert.ok(k.safety.checked_against.length >= 1);
});

test('a technique has steps, how you know it is right, mistakes and where to learn it', () => {
  const t = R.getTechnique({ name: 'braising' });
  assert.ok(t.steps.length && t.how_you_know_its_right.length && t.common_mistakes.length);
  assert.ok(t.sources.length);
  const knife = R.search({ query: 'dice an onion' }).results[0];
  assert.equal(knife.kind, 'technique');
  const k = R.getTechnique({ name: knife.slug });
  assert.ok(k.learn_it_from.length, 'knife work links its videos and guides');
  assert.ok(k.learn_it_from.every((r) => r.url.startsWith('https://') && r.by));
});

test('ratio arithmetic matches the calculator, by weight and by volume', () => {
  // Wet brine is 5% by weight: 1,000 g of water takes 50 g of salt.
  const brine = R.getRatio({ name: 'wet brine', amount: 1000, unit: 'g', of: 'water' });
  assert.equal(brine.measured_by, 'weight');
  assert.equal(brine.worked_out.in_grams.salt, 50);
  assert.equal(brine.ratio.figures, '5%');
  // A named setting and a strength both move the adjustable part.
  assert.equal(R.getRatio({ name: 'wet brine', setting: 'Shrimp, or an overnight soak' }).ratio.figures, '2.5%');
  const clamped = R.getRatio({ name: 'wet brine', strength: 50 });
  assert.equal(clamped.ratio.figures, '8%');
  assert.ok(clamped.notes.some((n) => /kept to 8/.test(n)));
  // Pounds become grams first.
  const lb = R.getRatio({ name: 'wet brine', amount: 1, unit: 'lb', of: 'water' });
  assert.equal(lb.worked_out.in_grams.water, 453.6);
  // A volume ratio works in ml, tbsp and cups, and refuses grams.
  const vol = ratios_by_measure('volume');
  const v = R.getRatio({ name: vol, amount: 1, unit: 'cup' });
  assert.equal(v.measured_by, 'volume');
  assert.ok(Object.values(v.worked_out.in_millilitres).includes(240) || v.worked_out.for.startsWith('1 cup'));
  const wrong = R.getRatio({ name: vol, amount: 100, unit: 'g' });
  assert.ok(wrong.notes.some((n) => /measured by volume/.test(n)));
  // `of` by name: rice and water, given the water.
  const rice = R.getRatio({ name: 'rice', amount: 300, unit: 'ml', of: 'water' });
  assert.equal(rice.worked_out.for, '300 ml of water');
});
function ratios_by_measure(m) {
  for (const e of all('ratios')) if (R.getRatio({ name: e.slug }).measured_by === m) return e.slug;
}

test('blends and ratios point to what goes with their ingredients', () => {
  const b = R.getBlend({ name: 'garam masala' });
  assert.ok(b.amounts.length && b.method.length);
  assert.ok(b.goes_with.length ? b.goes_with.every((g) => /^https:\/\/(cookreference\.com\/ingredients\/[^/]+\/#pairs|recipeaha\.com\/with\/)/.test(g.url)) : /cookreference\.com/.test(b.goes_with_note));
  const anyLinked = all('ratios').some((e) => R.getRatio({ name: e.slug }).goes_with.length);
  assert.ok(anyLinked, 'some ratio links what goes with an ingredient');
});

test('how a meal is built, by cuisine name, country or meal name', () => {
  assert.equal(R.howAMealIsBuilt({ cuisine: 'Japan' }).cuisine, 'japanese');
  assert.equal(R.howAMealIsBuilt({ cuisine: 'korean food' }).cuisine, 'korean');
  assert.equal(R.howAMealIsBuilt({ cuisine: 'ichiju sansai' }).cuisine, 'japanese');
  const m = R.howAMealIsBuilt({ cuisine: 'thali' });
  assert.ok(m.parts.length && m.how_it_balances.length && m.sources.length);
  const none = R.howAMealIsBuilt({ cuisine: 'Martian' });
  assert.ok(none.error && none.meals.length);
  assert.ok(R.howAMealIsBuilt({}).meals.length >= 10);
});

test('search ranks the thing itself first', () => {
  assert.equal(R.search({ query: 'garam masala' }).results[0].slug, 'garam-masala');
  assert.equal(R.search({ query: 'sauerkraut' }).results[0].slug, 'sauerkraut');
  assert.equal(R.search({ query: 'braising' }).results[0].slug, 'braising');
  // A different ending of the same word, and extra words the page doesn't use.
  assert.equal(R.search({ query: 'dice an onion' }).results[0].name, 'Dicing an onion');
  assert.equal(R.search({ query: 'how do I braise short ribs' }).results[0].slug, 'braising');
  assert.ok(R.search({ query: 'what goes with fennel' }).notes.some((n) => /Recipe Aha/.test(n)));
  assert.ok(R.search({ query: 'kenji', kind: 'teacher' }).results.length);
  assert.equal(R.search({ query: 'zzzz' }).total, 0);
});

test('search forgives a half-typed or mistyped word', () => {
  // The home box searches as you type, so a word part-way through still finds the name.
  assert.equal(R.search({ query: 'brais' }).results[0].slug, 'braising');
  assert.ok(R.search({ query: 'sauerk' }).results.some((r) => r.slug === 'sauerkraut'));
  // One letter dropped, added or changed.
  assert.equal(R.search({ query: 'garm masala' }).results[0].slug, 'garam-masala');
  assert.equal(R.search({ query: 'sauerkruat' }).total, 0); // two letters swapped is too far
  assert.equal(R.search({ query: 'braissing' }).results[0].slug, 'braising');
});

test('learn from lists teachers and courses with their own links', () => {
  const l = R.whoToLearnFrom({ topic: 'fermentation' });
  assert.ok(l.teachers.length && l.teachers.every((t) => t.url.startsWith('https://') && t.page.startsWith(SITE)));
  assert.ok(R.whoToLearnFrom({}).courses.length);
});

test('broken and odd input gets an answer, never a crash, and quickly', () => {
  for (const name of ['', ' ', '???', 'a'.repeat(120), 'no '.repeat(40), '🍳', 'unicycling']) {
    const t0 = performance.now();
    const answers = [R.getTechnique({ name }), R.getRatio({ name }), R.getBlend({ name }), R.getEquipment({ name }), R.search({ query: name })];
    assert.ok(performance.now() - t0 < 200, `slow on ${JSON.stringify(name).slice(0, 20)}`);
    for (const a of answers.slice(0, 4)) assert.ok(a.error || a.slug, 'an answer or an error');
  }
  const r = R.getRatio({ name: 'wet brine', of: 'gravel', amount: -5 });
  assert.ok(r.notes.some((n) => /no part called/.test(n)));
  assert.equal(r.worked_out.in_grams.salt, 0);
});

test('related links run both ways: a guide lists the guides that link to it', () => {
  const deglazing = R.getTechnique({ name: 'deglazing' });
  const urls = deglazing.related.map((r) => r.url);
  assert.ok(urls.includes(SITE + 'techniques/searing/'), 'Searing links to Deglazing, so Deglazing links back');
  assert.equal(new Set(urls).size, urls.length, 'each link once');
});
