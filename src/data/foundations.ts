// The foundations: ratios, and blends and sauces, written for this lab. Facts about cooking are
// common knowledge; the wording, choices and structure here are our own. Books that cover the
// same ground are listed under `reading` as recommendations, never copied.
//
// Ingredient ids are KitchenCatalog ids (the same ones finDish uses), so each one can link to
// "what goes with it" on its finDish page.
//
// The entries live in ratios-*.ts and blends-*.ts. This file gathers them and refuses to build
// if one is put together wrong (a link to a page that doesn't exist, a swap table with a
// missing cell), so a typo fails here and not on the live page.
import { RATIO_GROUPS, BLEND_REGIONS, GUIDE_SECTIONS, METHOD_GROUPS, B, T, C, M, ratioHref, type Ratio, type Blend, type Foundation, type Guide, type Meal, type Source } from './types';
import { doughs } from './ratios-doughs';
import { sauces } from './ratios-sauces';
import { pantry } from './ratios-pantry';
import { sweets } from './ratios-sweets';
import { asia } from './blends-asia';
import { middleEastAfrica } from './blends-middle-east-africa';
import { west } from './blends-west';
import { coffee } from './ratios-coffee';
import { techniques, coffeeGuides } from './guides-techniques';
import { fermentationGuides } from './guides-fermentation';
import { methods } from './guides-methods';
import { methods2 } from './guides-methods-2';
import { methods3 } from './guides-methods-3';
import { prep, moreMethods } from './guides-techniques-2';
import { meals as mealList } from './meals';
import { ratioSources, blendSources } from './sources';

import { bothWays } from '../lib/related.mjs';

export * from './types';

const byGroup = <T, K extends string>(items: T[], groups: readonly { key: K }[], key: (item: T) => K) =>
  groups.flatMap((g) => items.filter((item) => key(item) === g.key));

/** The cooking methods, in the order of their groups on the Techniques index. */
const byMethodGroup = (gs: Guide[]) => METHOD_GROUPS.flatMap((k) => gs.filter((g) => g.group === k));
/** Every ratio, coffee included. Coffee ratios live in the Coffee section (ratioHref). */
/** Background sources (src/data/sources.ts) joined onto the entries by slug. */
const withSources = <T extends { slug: string; sources?: Source[] }>(items: T[], map: Record<string, Source[]>): T[] =>
  items.map((x) => (map[x.slug] ? { ...x, sources: map[x.slug] } : x));
export const ratios: Ratio[] = withSources(byGroup([...doughs, ...sauces, ...pantry, ...sweets, ...coffee], RATIO_GROUPS, (r) => r.group), ratioSources);
/** The ratios on the Ratios index: everything but coffee. */
export const cookingRatios = ratios.filter((r) => r.group !== 'coffee');
export const coffeeRatios = ratios.filter((r) => r.group === 'coffee');
/** Techniques and coffee guides. Guide pages live at /<section>/<slug>/. */
const allMethods = [...methods, ...methods2, ...methods3, ...moreMethods];
export const guides: Guide[] = [...techniques, ...prep, ...byMethodGroup(allMethods), ...coffeeGuides, ...fermentationGuides];
/** How a typical meal is put together, one cuisine at a time. Pages at /meals/<slug>/. */
export const meals: Meal[] = mealList;
export const mealHref = (m: Pick<Meal, 'slug'>) => M + m.slug + '/';
export const guideHref = (g: Pick<Guide, 'section' | 'slug'>) => GUIDE_SECTIONS.find((s) => s.key === g.section)!.path + g.slug + '/';
/** A guide's related links both ways: its own first, then the guides that link to it (src/lib/related.mjs). */
const guideLinks = bothWays(guides.map((g) => ({ href: guideHref(g), name: g.name, summary: g.summary, related: g.related })));
export const guideRelated = (g: Guide) => guideLinks.get(guideHref(g)) ?? g.related;
export const blends: Blend[] = withSources(byGroup([...asia, ...middleEastAfrica, ...west], BLEND_REGIONS, (b) => b.region), blendSources);
export const foundations: Foundation[] = [...ratios, ...blends];
export { GUIDE_SECTIONS };

// ---------- Checks, run whenever the site builds ----------
const problems: string[] = [];
const pages = new Set([...ratios.map(ratioHref), ...blends.map((b) => B + b.slug + '/'), ...guides.map(guideHref), ...meals.map(mealHref)]);
if (pages.size !== foundations.length + guides.length + meals.length) problems.push('two entries share a slug');

for (const r of ratios) {
  const say = (what: string) => problems.push(`ratio ${r.slug}: ${what}`);
  const keys = new Set(r.parts.map((p) => p.key));
  if (r.parts.length < 2) say('needs at least two parts');
  if (r.show === 'percent' && (r.parts.length !== 2 || r.parts[0].per !== 100)) say('a percent ratio is 100 of one part and some of another');
  if (!keys.has(r.start.of)) say(`starts with a part it doesn't have (${r.start.of})`);
  const ranged = r.parts.filter((p) => p.range);
  if (ranged.length > 1) say('only one part can have a range');
  if (ranged.length === 1 && !r.adjust) say('a part with a range needs `adjust` (the slider label and hint)');
  if (r.adjust && ranged.length === 0) say('`adjust` needs a part with a range');
  for (const p of ranged) {
    if (p.per < p.range![0] || p.per > p.range![1]) say(`${p.key} starts outside its range`);
    for (const s of r.adjust?.presets ?? []) if (s.per < p.range![0] || s.per > p.range![1]) say(`preset "${s.name}" is outside the range`);
  }
  for (const e of r.extras) if (e.of !== 'total' && !keys.has(e.of)) say(`extra "${e.name}" is sized against a part it doesn't have (${e.of})`);
  for (const s of r.swaps) if (s.values.length !== r.swapRows.length) say(`swap "${s.style}" has ${s.values.length} values for ${r.swapRows.length} rows`);
  for (const x of r.related) if (x.href && !pages.has(x.href)) say(`related link to a page that doesn't exist (${x.href})`);
}
for (const b of blends) {
  if (!b.amounts.length || !b.method.length || !b.uses.length) problems.push(`blend ${b.slug}: missing amounts, method or uses`);
}
// A background source has to belong to an entry that exists, and has to be a Wikipedia article.
for (const [slug] of Object.entries(ratioSources)) if (!ratios.some((r) => r.slug === slug)) problems.push(`sources.ts: no ratio has the slug "${slug}"`);
for (const [slug] of Object.entries(blendSources)) if (!blends.some((b) => b.slug === slug)) problems.push(`sources.ts: no blend has the slug "${slug}"`);
for (const f of foundations) {
  for (const s of f.sources ?? []) {
    if (!s.url.startsWith('https://en.wikipedia.org/wiki/')) problems.push(`${f.kind} ${f.slug}: source "${s.title}" should be an English Wikipedia article`);
    if (s.wikidata && !/^Q\d+$/.test(s.wikidata)) problems.push(`${f.kind} ${f.slug}: source "${s.title}" has a malformed Wikidata id (${s.wikidata})`);
  }
}
for (const g of guides) {
  const say = (what: string) => problems.push(`guide ${g.slug}: ${what}`);
  if (!g.steps.length || !g.cues.length) say('needs steps and cues');
  if (!g.resources.length && !g.sources?.length) say('needs at least one resource or source');
  for (const s of g.sources ?? []) {
    if (!s.url.startsWith('https://en.wikipedia.org/wiki/')) say(`source "${s.title}" should be an English Wikipedia article`);
    if (s.wikidata && !/^Q\d+$/.test(s.wikidata)) say(`source "${s.title}" has a malformed Wikidata id (${s.wikidata})`);
  }
  for (const x of g.related) if (!pages.has(x.href)) say(`related link to a page that doesn't exist (${x.href})`);
  for (const r of g.resources) if (!/^https:\/\//.test(r.url)) say(`resource "${r.title}" needs a full https link`);
}
for (const m of meals) {
  const say = (what: string) => problems.push(`meal ${m.slug}: ${what}`);
  if (!m.parts.length || !m.sources.length) say('needs parts and at least one source');
  for (const x of [...m.related.map((r) => r.href), ...m.parts.flatMap((p) => (p.links ?? []).map((l) => l.href))]) if (!pages.has(x)) say(`link to a page that doesn't exist (${x})`);
  for (const s of m.sources) if (s.wikidata && !/^Q\d+$/.test(s.wikidata)) say(`source "${s.title}" has a malformed Wikidata id`);
}
if (byMethodGroup(allMethods).length !== allMethods.length) problems.push('a cooking method has a group that is not in METHOD_GROUPS');
if (problems.length) throw new Error('foundations.ts:\n  ' + problems.join('\n  '));
