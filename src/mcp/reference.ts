// The answers behind the MCP server (src/pages/mcp.ts), as plain functions over the reference's
// own data: the same entries the pages are built from, so an answer can never drift from the
// page it links to. No network, no MCP, nothing stored. Tested in src/mcp/reference.test.mjs.
//
// Every answer about an entry carries its page `url` and its `sources`. Facts on cooking methods
// and meal guides come from English Wikipedia (CC BY-SA 4.0), so those answers also carry the
// licence line the pages show. What an ingredient goes with lives on Recipe Aha (finDish), so
// answers point there (`goes_with`) instead of repeating it.
import {
  ratios,
  blends,
  guides,
  meals,
  ratioHref,
  guideHref,
  mealHref,
  B,
  BLEND_REGIONS,
  RATIO_GROUPS,
  type Guide,
  type Ratio,
  type Blend,
  type Meal,
  type Resource,
  type Source,
  type Ingredient,
} from '../data/foundations';
import { creators, creatorFor, TOPICS } from '../data/creators';
import { courses } from '../data/courses';
import { equipment, type Gear } from '../data/equipment';
import { onFindish, findishPairs } from '../lib/findish';
import { work, said, figures, perText, type Calc } from '../lib/ratio';
import { toBase, UNITS, type Unit } from '../lib/amounts';

export const SITE = 'https://cooking.kylepace.net';
const RECIPE_AHA = 'https://recipeaha.com';
const abs = (href: string) => (href.startsWith('http') ? href : SITE + href);

// ---------- Shared pieces of an answer ----------

export const WIKIPEDIA_LICENSE =
  'The facts in this entry come from the Wikipedia articles in `sources`, written up in Cooking reference’s own words. Wikipedia text is CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) and Wikidata is CC0. When you pass these facts on, credit and link the articles.';

const NO_OUTSIDE_SOURCES =
  'Common kitchen knowledge, written up for Cooking reference in its own words; less familiar amounts were compared with more than one published version. `reading` lists books on the same ground as recommendations, not sources.';

/** Ratios and blends: the Wikipedia articles say what the thing is, not what the amounts are. */
const BACKGROUND_SOURCES =
  'The amounts and method are common kitchen knowledge, written up for Cooking reference in its own words and compared with more than one published version. The Wikipedia articles in `sources` are background: what the thing is and where it comes from (CC BY-SA 4.0; Wikidata CC0). Credit and link them when you pass on those facts. `reading` lists books on the same ground as recommendations, not sources.';
const sourcesNote = (xs: Source[] | undefined, extra = '') => (xs?.length ? BACKGROUND_SOURCES : NO_OUTSIDE_SOURCES) + extra;
const BACKGROUND_LICENSE =
  'The Wikipedia articles in `sources` are background for what this is; the amounts and method are Cooking reference’s own. Wikipedia text is CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) and Wikidata is CC0. When you pass on facts from the articles, credit and link them.';
const backgroundLicense = (xs: Source[] | undefined) => (xs?.length ? { license: BACKGROUND_LICENSE } : {});

/** Wikipedia sources as the pages show them: article, link, Wikidata item. */
function wikiSources(xs: Source[] = []) {
  return xs.map((s) => ({
    title: s.title,
    site: 'Wikipedia',
    url: s.url,
    license: 'CC BY-SA 4.0',
    ...(s.wikidata ? { wikidata: s.wikidata, wikidata_url: `https://www.wikidata.org/wiki/${s.wikidata}` } : {}),
  }));
}

/** "Learn it from": outside videos, articles and classes, credited and linked, never embedded. */
function learnFrom(xs: Resource[] = []) {
  return xs.map((r) => {
    const c = creatorFor(r.by);
    return { title: r.title, by: r.by, kind: r.kind.toLowerCase(), url: r.url, why: r.note, ...(c ? { about_them: `${SITE}/learn/#${c.id}` } : {}) };
  });
}

/** What goes with an ingredient lives on Recipe Aha: link each ingredient that has a page there. */
function goesWith(xs: (Ingredient | undefined)[]) {
  const links = onFindish(xs).map((g) => ({ ingredient: g.name, url: findishPairs(g.id) }));
  return {
    goes_with: links,
    ...(links.length ? {} : { goes_with_note: 'None of these ingredients has its own page on Recipe Aha yet. For what an ingredient goes well with, look it up there: https://recipeaha.com/browse/#ingredients' }),
  };
}

const related = (xs: { name: string; note?: string; href?: string }[]) =>
  xs.filter((x) => x.href).map((x) => ({ name: x.name, ...(x.note ? { why: x.note } : {}), url: abs(x.href!) }));

const reading = (xs: { title: string; author: string }[] = []) => xs.map((b) => ({ title: b.title, author: b.author }));

// ---------- Finding an entry by what someone calls it ----------

/** Lowercase, no accents or punctuation: "Ichijū-sansai" and "ichiju sansai" read the same. */
export function norm(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9%]+/g, ' ')
    .trim();
}
const words = (s: string) => norm(s).split(' ').filter((w) => w.length > 0 && !STOP.has(w));
const STOP = new Set(['a', 'an', 'the', 'to', 'how', 'do', 'i', 'of', 'and', 'for', 'make', 'making', 'what', 'is', 'in', 'my', 'with', 'about']);
/** A light trim so "dice", "dicing" and "diced", or "onion" and "onions", meet. Good enough here. */
export function stem(w: string): string {
  if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith('ed')) w = w.slice(0, -2);
  else if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
  else if (w.length > 4 && /(sh|ch|x|ss)es$/.test(w)) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
  return w.length > 3 && w.endsWith('e') ? w.slice(0, -1) : w;
}

export type Kind = 'technique' | 'coffee' | 'fermentation' | 'meal' | 'ratio' | 'blend' | 'equipment' | 'teacher' | 'course';
export const KINDS: Kind[] = ['technique', 'coffee', 'fermentation', 'meal', 'ratio', 'blend', 'equipment', 'teacher', 'course'];

/** Which tool gives the whole entry. */
const TOOL: Record<Kind, string> = {
  technique: 'get_technique',
  coffee: 'get_technique',
  fermentation: 'get_technique',
  meal: 'how_a_meal_is_built',
  ratio: 'get_ratio',
  blend: 'get_blend',
  equipment: 'get_equipment',
  teacher: 'who_to_learn_from',
  course: 'who_to_learn_from',
};

interface Entry {
  kind: Kind;
  slug: string;
  name: string;
  summary: string;
  group: string;
  url: string;
  /** Other names, weighed nearly like the name. */
  also: string[];
  /** Everything else worth matching: ingredients, the about text. */
  text: string;
}

const guideKind = (g: Guide): Kind => (g.section === 'techniques' ? 'technique' : g.section);
const ratioGroupName = (key: string) => RATIO_GROUPS.find((g) => g.key === key)?.name ?? key;
const regionName = (key: string) => BLEND_REGIONS.find((r) => r.key === key)?.name ?? key;
const topicName = (key: string) => TOPICS.find((t) => t.key === key)?.name ?? key;

const ENTRIES: Entry[] = [
  ...guides.map((g) => ({
    kind: guideKind(g),
    slug: g.slug,
    name: g.name,
    summary: g.summary,
    group: g.group,
    url: abs(guideHref(g)),
    also: g.aliases ?? [],
    text: [g.group, ...g.about, ...(g.ingredients ?? []).map((i) => i.name), ...g.gear].join(' '),
  })),
  ...meals.map((m) => ({
    kind: 'meal' as const,
    slug: m.slug,
    name: m.name,
    summary: m.summary,
    group: m.region,
    url: abs(mealHref(m)),
    also: [m.slug, ...(m.aliases ?? [])],
    text: [m.region, ...m.about, ...m.parts.map((p) => `${p.name} ${p.what}`)].join(' '),
  })),
  ...ratios.map((r) => ({
    kind: r.group === 'coffee' ? ('coffee' as const) : ('ratio' as const),
    slug: r.slug,
    name: r.name,
    summary: r.summary,
    group: ratioGroupName(r.group),
    url: abs(ratioHref(r)),
    also: [],
    text: [ratioGroupName(r.group), ...r.parts.map((p) => p.name), ...r.extras.map((e) => e.name), ...r.why].join(' '),
  })),
  ...blends.map((b) => ({
    kind: 'blend' as const,
    slug: b.slug,
    name: b.name,
    summary: b.summary,
    group: regionName(b.region),
    url: abs(B + b.slug + '/'),
    also: [b.cuisine.name],
    text: [regionName(b.region), b.form, ...b.about, ...b.amounts.map((a) => a.ingredient.name), ...b.uses].join(' '),
  })),
  ...equipment.map((e) => ({
    kind: 'equipment' as const,
    slug: e.slug,
    name: e.name,
    summary: e.summary,
    group: e.group,
    url: abs(`/equipment/${e.slug}/`),
    also: e.aliases ?? [],
    text: [...e.about, ...e.short].join(' '),
  })),
  ...creators.map((c) => ({
    kind: 'teacher' as const,
    slug: c.id,
    name: c.name,
    summary: `${c.who} ${c.why}`,
    group: c.topics.map(topicName).join(', '),
    url: abs(`/learn/#${c.id}`),
    also: [],
    text: [c.kind, ...c.topics.map(topicName)].join(' '),
  })),
  ...courses.map((c) => ({
    kind: 'course' as const,
    slug: c.id,
    name: c.name,
    summary: `${c.teaches} ${c.why}`,
    group: 'Courses',
    url: abs('/learn/courses/'),
    also: [c.by],
    text: c.format,
  })),
];

// The haystacks, worked out once per isolate.
const PREPARED = ENTRIES.map((e) => {
  const nameWords = new Set(words(e.name).map(stem));
  const alsoWords = new Set(e.also.flatMap(words).map(stem));
  const restWords = new Set(words(`${e.summary} ${e.group} ${e.text}`).map(stem));
  return { e, name: norm(e.name), also: e.also.map(norm), nameWords, alsoWords, restWords };
});

function score(p: (typeof PREPARED)[number], q: string, qs: string[]): { s: number; all: boolean } {
  if (!qs.length) return { s: 0, all: false };
  let s = 0;
  if (p.name === q || p.e.slug === q.replace(/ /g, '-') || p.also.includes(q)) s += 100;
  else if (p.name.includes(q) || p.also.some((a) => a.includes(q))) s += 40;
  let hit = 0;
  // A word in the name counts far more than one in the text, so "braise short ribs" finds
  // Braising before a sauce whose text happens to mention all three.
  for (const w of qs) {
    if (p.nameWords.has(w)) (s += 30), hit++;
    else if (p.alsoWords.has(w)) (s += 20), hit++;
    else if (p.restWords.has(w)) (s += 4), hit++;
  }
  const all = hit === qs.length;
  return { s: hit ? s + (all ? 10 : 0) : 0, all };
}

export interface SearchArgs {
  query: string;
  kind?: Kind;
  limit?: number;
}

/** Search every part of the reference by name, other names, ingredients and what it's about. */
export function search({ query, kind, limit = 10 }: SearchArgs) {
  const q = norm(query ?? '');
  const qs = words(query ?? '').map(stem);
  const pool = PREPARED.filter((p) => !kind || p.e.kind === kind);
  const shown = pool
    .map((p) => ({ p, ...score(p, q, qs) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.p.e.name.localeCompare(b.p.e.name));
  const notes: string[] = [];
  if (shown.length && !shown[0].all) notes.push('Nothing matched every word, so these match some of them.');
  if (!shown.length) notes.push('Nothing in Cooking reference matches. It covers techniques, meals, coffee, fermentation, ratios, blends and sauces, equipment and who to learn from; call list_contents to see everything.');
  if (shown.length && /\b(pair|pairs|pairing|pairings|goes with|go with)\b/.test(norm(query ?? '')))
    notes.push('What an ingredient goes well with is on Recipe Aha, not here: https://recipeaha.com/browse/#ingredients');
  return {
    query,
    ...(kind ? { kind } : {}),
    total: shown.length,
    results: shown.slice(0, Math.min(Math.max(limit, 1), 25)).map(({ p: { e } }) => ({
      kind: e.kind,
      name: e.name,
      slug: e.slug,
      group: e.group,
      summary: e.summary,
      url: e.url,
      details: { tool: TOOL[e.kind], name: e.slug },
    })),
    ...(notes.length ? { notes } : {}),
  };
}

/** Find one entry of the given kinds by slug, name, other name, or the best search match. */
function find<T>(items: T[], kinds: Kind[], name: string, slugOf: (t: T) => string): { item?: T; suggestions: { name: string; slug: string; kind: Kind }[] } {
  const q = norm(name ?? '');
  const slug = q.replace(/ /g, '-');
  const exact = items.find((t) => slugOf(t) === slug);
  if (exact) return { item: exact, suggestions: [] };
  const hits = kinds.length ? search({ query: name, limit: 25 }).results.filter((r) => kinds.includes(r.kind)) : [];
  const first = hits[0];
  const best = first && items.find((t) => slugOf(t) === first.slug);
  // Take the top hit only when it's clearly the thing asked for (its name or other name matched).
  const top = first ? PREPARED.find((p) => p.e.slug === first.slug && p.e.kind === first.kind) : undefined;
  const qs = words(name ?? '').map(stem);
  const confident = top && qs.length > 0 && qs.every((w) => top.nameWords.has(w) || top.alsoWords.has(w));
  if (best && confident) return { item: best, suggestions: hits.slice(1, 4).map((h) => ({ name: h.name, slug: h.slug, kind: h.kind })) };
  return { suggestions: hits.slice(0, 6).map((h) => ({ name: h.name, slug: h.slug, kind: h.kind })) };
}

const notFound = (what: string, name: string, suggestions: { name: string; slug: string; kind: Kind }[], list: string) => ({
  error: `No ${what} called “${name}” in Cooking reference.`,
  ...(suggestions.length ? { did_you_mean: suggestions } : {}),
  notes: [`Call ${list} to see every ${what}, or search to look across the whole reference.`],
});

// ---------- Contents ----------

export type Section = 'techniques' | 'meals' | 'coffee' | 'fermentation' | 'ratios' | 'blends' | 'equipment' | 'learn';
export const SECTIONS: Section[] = ['techniques', 'meals', 'coffee', 'fermentation', 'ratios', 'blends', 'equipment', 'learn'];

/** Everything in the reference, by section, the way the contents page lists it. */
export function listContents({ section }: { section?: Section } = {}) {
  const line = (e: { name: string; slug: string; summary?: string; url: string; group?: string }) => ({
    name: e.name,
    slug: e.slug,
    ...(e.group ? { group: e.group } : {}),
    ...(section ? { summary: e.summary } : {}),
    url: e.url,
  });
  const byKind = (k: Kind) => ENTRIES.filter((e) => e.kind === k).map(line);
  const all: Record<Section, { name: string; url: string; tool: string; holds: string; entries: ReturnType<typeof line>[] }> = {
    techniques: { name: 'Techniques', url: `${SITE}/techniques/`, tool: 'get_technique', holds: 'Knife work, prep and the cooking methods, step by step.', entries: byKind('technique') },
    meals: { name: 'Meals', url: `${SITE}/meals/`, tool: 'how_a_meal_is_built', holds: 'How a typical meal is put together in one cuisine.', entries: byKind('meal') },
    coffee: { name: 'Coffee', url: `${SITE}/coffee/`, tool: 'get_ratio for brew ratios, get_technique for skills', holds: 'Brewing by weight, espresso and milk.', entries: byKind('coffee') },
    fermentation: { name: 'Fermentation', url: `${SITE}/fermentation/`, tool: 'get_technique', holds: 'Vegetables, salt and time, with tested salt amounts and spoilage signs.', entries: byKind('fermentation') },
    ratios: { name: 'Ratios', url: `${SITE}/ratios/`, tool: 'get_ratio', holds: 'The proportions behind the classics, with a calculator.', entries: byKind('ratio') },
    blends: { name: 'Blends and sauces', url: `${SITE}/blends/`, tool: 'get_blend', holds: 'Spice blends, herb mixes, pastes and sauces to make yourself.', entries: byKind('blend') },
    equipment: { name: 'Equipment', url: `${SITE}/equipment/`, tool: 'get_equipment', holds: 'The gear Kyle recommends and what to look for.', entries: byKind('equipment') },
    learn: { name: 'Learn from', url: `${SITE}/learn/`, tool: 'who_to_learn_from', holds: 'Teachers worth your time, by topic, and the courses Kyle recommends.', entries: [...byKind('teacher'), ...byKind('course')] },
  };
  const pick = section ? [section] : SECTIONS;
  return {
    site: SITE,
    about: 'Cooking reference: how to cook well without a recipe, by Kyle Pace. What an ingredient goes with is on Recipe Aha (https://recipeaha.com/), not here.',
    sections: pick.map((k) => ({ key: k, ...all[k], count: all[k].entries.length })),
  };
}

// ---------- Techniques, coffee skills and ferments ----------

const TESTED = /National Center for Home Food Preservation|Extension|USDA/i;

export function getTechnique({ name }: { name: string }) {
  const { item: g, suggestions } = find(guides, ['technique', 'coffee', 'fermentation'], name, (x) => x.slug);
  if (!g) return notFound('technique, coffee skill or ferment', name, suggestions, 'list_contents');
  const videos = g.resources.filter((r) => r.kind === 'Video');
  const ferment = g.section === 'fermentation';
  const notes: string[] = [];
  if (ferment)
    notes.push(
      'Food safety: give salt amounts, temperatures and the signs to throw a batch out exactly as written here, never rounded or loosened, and name the tested source they were checked against (`safety.checked_against`).',
    );
  if (g.sources?.length) notes.push('Credit and link the Wikipedia articles in `sources` when you pass on these facts.');
  return {
    kind: guideKind(g),
    name: g.name,
    slug: g.slug,
    url: abs(guideHref(g)),
    group: g.group,
    level: g.level,
    ...(g.time ? { time: g.time } : {}),
    summary: g.summary,
    about: g.about,
    ...(g.aliases?.length ? { also_called: g.aliases } : {}),
    gear: g.gear,
    steps: g.steps.map((s) => `${s.lead} ${s.text}`),
    how_you_know_its_right: g.cues,
    why_it_works: g.why,
    common_mistakes: g.mistakes.map((m) => ({ problem: m.problem, fix: m.fix })),
    ...(videos.length ? { watch_first: { title: videos[0].title, by: videos[0].by, url: videos[0].url } } : {}),
    learn_it_from: learnFrom(g.resources),
    ...(ferment
      ? {
          safety: {
            exact: true,
            checked_against: learnFrom(g.resources.filter((r) => TESTED.test(r.by))),
            discard_if: g.mistakes.filter((m) => /throw it out|discard/i.test(m.fix)).map((m) => m.problem),
          },
        }
      : {}),
    related: related(g.related),
    ...(g.ingredients?.length ? goesWith(g.ingredients) : {}),
    ...(g.findish ? { recipes: { label: g.findish.label.replace(/Findish|finDish/g, 'Recipe Aha'), url: `${RECIPE_AHA}/?${g.findish.query}` } } : {}),
    sources: wikiSources(g.sources),
    ...(g.sources?.length ? { license: WIKIPEDIA_LICENSE } : { sources_note: 'Written for Cooking reference in its own words; the outside guides it draws on are in `learn_it_from`.' }),
    ...(g.reading?.length ? { reading: reading(g.reading) } : {}),
    ...(notes.length ? { notes } : {}),
  };
}

// ---------- Ratios, with the calculator's arithmetic ----------

export interface RatioArgs {
  name: string;
  /** How much you have of one part. */
  amount?: number;
  unit?: Unit;
  /** Which part `amount` is of: its key or name. Default: the ratio's own starting part. */
  of?: string;
  /** For a ratio with an adjustable part: how many parts of it (the page's slider). */
  strength?: number;
  /** Or one of the ratio's named settings (the page's "Make it for" list). */
  setting?: string;
}

const calcFor = (r: Ratio): Calc => ({
  slug: r.slug,
  measure: r.measure,
  show: r.show ?? 'parts',
  parts: r.parts.map((p) => ({ key: p.key, name: p.name, per: p.per, gPerTsp: p.gPerTsp, liquid: p.liquid, each: p.each })),
  extras: r.extras.map((e) => ({ name: e.name, amount: e.amount, unit: e.unit, per: e.per, of: e.of, note: e.note })),
  makes: r.makes,
  saidFixed: !!r.said,
});

export function getRatio(args: RatioArgs) {
  const { item: r, suggestions } = find(ratios, ['ratio', 'coffee'], args.name, (x) => x.slug);
  if (!r) return notFound('ratio', args.name, suggestions, 'list_contents (section ratios or coffee)');
  const calc = calcFor(r);
  const notes: string[] = [];
  const base = r.measure === 'weight' ? 'g' : 'ml';
  const units = UNITS[r.measure].map((u) => u.value);
  const ranged = r.parts.findIndex((p) => p.range);
  const pers = r.parts.map((p) => p.per);

  // The adjustable part: a named setting or a number of parts, kept inside its range.
  if (ranged >= 0) {
    const part = r.parts[ranged];
    const presets = r.adjust?.presets ?? [];
    if (args.setting) {
      const s = presets.find((x) => norm(x.name) === norm(args.setting!)) ?? presets.find((x) => norm(x.name).includes(norm(args.setting!)));
      if (s) pers[ranged] = s.per;
      else notes.push(`“${args.setting}” isn’t one of this ratio’s settings (${presets.map((x) => x.name).join('; ') || 'it has none'}), so the usual ratio is used.`);
    }
    if (args.strength !== undefined) {
      const [lo, hi] = part.range!;
      const v = Math.min(hi, Math.max(lo, args.strength));
      if (v !== args.strength) notes.push(`The ${part.name} goes from ${perText(lo)} to ${perText(hi)} parts on this page, so ${perText(args.strength)} was kept to ${perText(v)}.`);
      pers[ranged] = v;
    }
  } else if (args.strength !== undefined || args.setting) {
    notes.push('This ratio has no adjustable part, so `strength` and `setting` were ignored.');
  }

  // Which part the amount is of.
  let of = r.start.of;
  if (args.of) {
    const p = r.parts.find((x) => x.key === norm(args.of!) || norm(x.name) === norm(args.of!)) ?? r.parts.find((x) => norm(x.name).includes(norm(args.of!)) || norm(args.of!).includes(norm(x.name)));
    if (p) of = p.key;
    else notes.push(`This ratio has no part called “${args.of}” (its parts: ${r.parts.map((x) => x.name).join(', ')}), so the amount is taken as ${r.parts.find((x) => x.key === of)!.name}.`);
  }

  // The amount, in the ratio's own measure. A volume ratio can't take grams (or the other way
  // round) without knowing how dense each part is, so that's refused with the units it takes.
  let amount = r.start.amount;
  let unit: Unit = r.start.unit;
  let mismatch = false;
  if (args.amount !== undefined) {
    if (args.unit && !units.includes(args.unit)) {
      mismatch = true;
      notes.push(
        `This ratio is measured by ${r.measure} (${units.join(', ')}), so ${args.unit} can’t be worked out without knowing how heavy each part is. The amounts below are for the page’s own starting amount; ask again in ${units.join(', ')}.`,
      );
    } else {
      amount = Math.max(0, args.amount);
      unit = args.unit ?? (base as Unit);
    }
  }
  const baseAmount = toBase(amount, unit);
  const known = Math.max(0, r.parts.findIndex((p) => p.key === of));
  const one = baseAmount / pers[known];
  const each = r.parts.map((_, i) => one * pers[i]);
  const total = each.reduce((a, b) => a + b, 0);
  const worked = work(calc, pers, baseAmount, of);
  const round = (x: number) => Number(x.toFixed(x < 10 ? 2 : 1));

  return {
    kind: r.group === 'coffee' ? 'coffee' : 'ratio',
    name: r.name,
    slug: r.slug,
    url: abs(ratioHref(r)),
    group: ratioGroupName(r.group),
    summary: r.summary,
    measured_by: r.measure,
    units: units,
    ratio: {
      figures: figures(calc, pers),
      in_words: r.said ?? said(calc, pers),
      parts: r.parts.map((p, i) => ({
        key: p.key,
        name: p.name,
        parts: pers[i],
        ...(p.range ? { adjustable: { from: p.range[0], to: p.range[1], ...(p.step ? { step: p.step } : {}) } } : {}),
      })),
      ...(r.extras.length ? { extras: r.extras.map((e) => ({ name: e.name, amount: e.amount, unit: e.unit, for_every: e.per, of: e.of === 'total' ? 'everything' : r.parts.find((p) => p.key === e.of)!.name, ...(e.note ? { note: e.note } : {}) })) } : {}),
    },
    ...(r.adjust && ranged >= 0
      ? {
          adjust: {
            part: r.parts[ranged].name,
            label: r.adjust.label,
            hint: r.adjust.hint,
            ...(r.adjust.presets?.length ? { settings: r.adjust.presets.map((s) => ({ name: s.name, parts: s.per })) } : {}),
          },
        }
      : {}),
    worked_out: {
      for: `${amount} ${unit} of ${r.parts[known].name}`,
      ...(mismatch ? { note: 'For the page’s starting amount: the unit asked for doesn’t fit this ratio.' } : {}),
      // What a cook reads, exactly as the page's calculator shows it, then the plain numbers.
      amounts: worked.rows.map((row) => ({ name: row.name, amount: row.text })),
      [`in_${base === 'g' ? 'grams' : 'millilitres'}`]: Object.fromEntries(r.parts.map((p, i) => [p.name, round(each[i])])),
      ...(worked.makes ? { makes: worked.makes } : {}),
      ...(r.measure === 'weight' ? {} : { total_ml: round(total) }),
      how: `One part is ${round(one)} ${base} (${round(baseAmount)} ${base} of ${r.parts[known].name} ÷ ${perText(pers[known])}); each part is that times its number of parts.${r.extras.length ? ' Extras are sized against the part named in `of`.' : ''}`,
    },
    ...(r.note ? { note: r.note } : {}),
    why_it_works: r.why,
    method: r.method,
    ...(r.swaps.length
      ? { ways_to_vary: r.swaps.map((s) => ({ style: s.style, ...(s.cuisine ? { cuisine: s.cuisine.name } : {}), ...Object.fromEntries(r.swapRows.map((row, i) => [row, s.values[i]])) })) }
      : {}),
    ...(r.resources?.length ? { learn_it_from: learnFrom(r.resources) } : {}),
    related: related(r.related),
    ...goesWith([...r.parts.map((p) => p.ingredient), ...r.extras.map((e) => e.ingredient)]),
    ...(r.findish ? { recipes: { label: r.findish.label.replace(/Findish|finDish/g, 'Recipe Aha'), url: `${RECIPE_AHA}/?${r.findish.query}` } } : {}),
    sources: wikiSources(r.sources),
    sources_are: 'background',
    sources_note: sourcesNote(r.sources),
    ...backgroundLicense(r.sources),
    reading: reading(r.reading),
    ...(notes.length ? { notes } : {}),
  };
}

// ---------- Blends and sauces ----------

const FORM: Record<Blend['form'], string> = { dry: 'dry spice blend', herbs: 'herb mix', paste: 'paste', sauce: 'sauce' };

export function getBlend({ name }: { name: string }) {
  const { item: b, suggestions } = find(blends, ['blend'], name, (x) => x.slug);
  if (!b) return notFound('blend or sauce', name, suggestions, 'list_contents (section blends)');
  return {
    kind: 'blend',
    name: b.name,
    slug: b.slug,
    url: abs(B + b.slug + '/'),
    region: regionName(b.region),
    cuisine: b.cuisine.name,
    form: FORM[b.form],
    summary: b.summary,
    about: b.about,
    makes: b.makes,
    amounts: b.amounts.map((a) => ({ amount: a.amount, ingredient: a.ingredient.name, ...(a.note ? { note: a.note } : {}) })),
    method: b.method,
    how_it_varies: b.varies,
    make_or_buy: b.makeOrBuy,
    use_it_for: b.uses,
    ...goesWith([...(b.id ? [{ name: b.name, id: b.id }] : []), ...b.amounts.map((a) => a.ingredient)]),
    recipes: { label: `${b.name} recipes on Recipe Aha`, url: `${RECIPE_AHA}/?q=${encodeURIComponent(b.name.toLowerCase())}` },
    sources: wikiSources(b.sources),
    sources_are: 'background',
    sources_note: sourcesNote(b.sources, ' Blends vary from kitchen to kitchen, so the amounts are a place to start.'),
    ...backgroundLicense(b.sources),
    reading: reading(b.reading),
  };
}

// ---------- Meals ----------

export function howAMealIsBuilt({ cuisine }: { cuisine?: string } = {}) {
  if (!cuisine?.trim()) {
    return {
      meals: meals.map((m) => ({ name: m.name, cuisine: m.slug, region: m.region, summary: m.summary, url: abs(mealHref(m)) })),
      notes: ['Pass `cuisine` (for example "japanese" or "thali") for how one meal is put together.'],
    };
  }
  let { item: m, suggestions } = find(meals, ['meal'], cuisine, (x) => x.slug);
  // "Japan", "Indian", "Korea": match the start of the cuisine's own name.
  if (!m) {
    const q = norm(cuisine).replace(/ (food|cuisine|meal|dinner)$/, '');
    const root = q.slice(0, Math.max(4, q.length - 3));
    m = meals.find((x) => x.slug.startsWith(root) || norm(x.name).split(' ').some((w) => w.length > 3 && w.startsWith(root)));
  }
  if (!m) {
    return {
      error: `Cooking reference has no meal guide for “${cuisine}” yet.`,
      meals: meals.map((x) => ({ name: x.name, cuisine: x.slug, region: x.region })),
      ...(suggestions.length ? { did_you_mean: suggestions } : {}),
      notes: [`For recipes in a cuisine, Recipe Aha has cuisine pages: ${RECIPE_AHA}/browse/`],
    };
  }
  return mealOut(m);
}

function mealOut(m: Meal) {
  return {
    kind: 'meal',
    name: m.name,
    cuisine: m.slug,
    url: abs(mealHref(m)),
    region: m.region,
    ...(m.aliases?.length ? { also_called: m.aliases } : {}),
    summary: m.summary,
    about: m.about,
    parts: m.parts.map((p) => ({ part: p.name, what_goes_in_it: p.what, ...(p.links?.length ? { how_to: related(p.links) } : {}) })),
    how_it_balances: m.balance,
    related: related(m.related),
    ...(m.findish ? { recipes: { label: m.findish.label.replace(/Findish|finDish/g, 'Recipe Aha'), url: `${RECIPE_AHA}/cuisine/${m.findish.cuisine}/` } } : {}),
    sources: wikiSources(m.sources),
    license: WIKIPEDIA_LICENSE,
  };
}

// ---------- Equipment ----------

export function getEquipment({ name }: { name: string }) {
  const { item: e, suggestions } = find(equipment, ['equipment'], name, (x) => x.slug);
  if (!e) return notFound('piece of equipment', name, suggestions, 'list_contents (section equipment)');
  return gearOut(e);
}

function gearOut(e: Gear) {
  const videos = e.resources.filter((r) => r.kind === 'Video');
  return {
    kind: 'equipment',
    name: e.name,
    slug: e.slug,
    url: abs(`/equipment/${e.slug}/`),
    group: e.group,
    summary: e.summary,
    about: e.about,
    the_short_version: e.short,
    what_to_look_for: e.lookFor.map((x) => `${x.lead} ${x.text}`),
    what_to_skip: e.skip.map((x) => ({ what: x.what, why: x.why })),
    ...(e.care?.length ? { looking_after_it: e.care } : {}),
    ...(videos.length ? { watch_first: { title: videos[0].title, by: videos[0].by, url: videos[0].url } } : {}),
    learn_it_from: learnFrom(e.resources),
    related: related(e.related),
    sources: wikiSources(e.sources),
    ...(e.sources?.length ? { license: WIKIPEDIA_LICENSE } : {}),
    notes: ['Only gear Kyle recommends is listed, with no shop links or brand picks; the facts come from the guides in `learn_it_from` and the articles in `sources`.'],
  };
}

// ---------- Learn from ----------

export type Topic = (typeof TOPICS)[number]['key'];
export const TOPIC_KEYS = TOPICS.map((t) => t.key) as [Topic, ...Topic[]];

export function whoToLearnFrom({ topic, seattle, name }: { topic?: Topic; seattle?: boolean; name?: string } = {}) {
  let list = creators.filter((c) => (!topic || c.topics.includes(topic)) && (!seattle || c.local));
  let courseList = courses.filter((c) => !seattle || c.local);
  if (name?.trim()) {
    const q = norm(name);
    list = list.filter((c) => norm(c.name).includes(q) || c.id === q.replace(/ /g, '-'));
    courseList = courseList.filter((c) => norm(c.name).includes(q) || norm(c.by).includes(q));
  }
  return {
    url: `${SITE}/learn/`,
    about: 'The people and places Cooking reference trusts to teach cooking, described in its own words. Every link goes to their own site or channel.',
    ...(topic ? { topic: topicName(topic) } : {}),
    topics: TOPICS.map((t) => ({ key: t.key, name: t.name })),
    teachers: list.map((c) => ({
      name: c.name,
      kind: c.kind.toLowerCase(),
      who: c.who,
      why: c.why,
      topics: c.topics.map(topicName),
      url: c.url,
      ...(c.start ? { start_with: { title: c.start.title, url: c.start.url } } : {}),
      ...(c.local ? { in_seattle: true } : {}),
      page: abs(`/learn/#${c.id}`),
    })),
    courses: courseList.map((c) => ({
      name: c.name,
      by: c.by,
      url: c.url,
      format: c.format,
      teaches: c.teaches,
      why: c.why,
      ...(c.taken ? { kyle_took_it: true } : {}),
      ...(c.local ? { in_seattle: true } : {}),
      facts_checked: c.checked,
      page: abs('/learn/courses/'),
    })),
    notes: ['Courses are Kyle’s own recommendations. Prices change with sales, so check the provider’s page.'],
  };
}
