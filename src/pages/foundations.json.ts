// foundations.json: everything on the reference that a kitchen app needs to answer "how do I
// braise?" from our own pages instead of guessing. Built with the site (so it's always in step
// with the pages) and served at https://cookreference.com/foundations.json. Henwood bundles a
// copy. The shape is documented in README.md; bump VERSION whenever a field changes meaning or
// goes away (adding a field doesn't need a bump).
import type { APIRoute } from 'astro';
import { ratios, blends, guides, meals, ratioHref, guideHref, guideRelated, mealHref, B, type Ingredient, type Source } from '../data/foundations';
import { formatPer } from '../lib/json-helpers';

const VERSION = 1;
const SITE = 'https://cookreference.com';
const abs = (href: string) => (href.startsWith('http') ? href : SITE + href);
const ing = (xs: (Ingredient | undefined)[]) => {
  const seen = new Set<string>();
  return xs.filter((x): x is Ingredient => !!x).filter((x) => (seen.has(x.name) ? false : (seen.add(x.name), true))).map((x) => ({ name: x.name, ...(x.id ? { id: x.id } : {}) }));
};
const src = (xs: Source[] = []) => xs.map((s) => ({ title: s.title, url: s.url, ...(s.wikidata ? { wikidata: s.wikidata } : {}) }));
const rel = (xs: { name: string; href?: string }[]) => xs.filter((x) => x.href).map((x) => ({ name: x.name, url: abs(x.href!) }));

export const GET: APIRoute = () => {
  const entries = [
    ...guides.map((g) => ({
      slug: g.slug,
      name: g.name,
      kind: g.section === 'techniques' ? 'technique' : g.section === 'coffee' ? 'coffee' : 'fermentation',
      group: g.group,
      aliases: g.aliases ?? [],
      summary: g.summary,
      about: g.about,
      method: g.steps.map((s) => `${s.lead} ${s.text}`),
      cues: g.cues,
      mistakes: g.mistakes.map((m) => ({ problem: m.problem, fix: m.fix })),
      why: g.why,
      ingredients: ing(g.ingredients ?? []),
      related: rel(guideRelated(g)),
      sources: src(g.sources),
      sources_are: g.sources?.length ? 'facts' : 'none',
      url: abs(guideHref(g)),
    })),
    ...meals.map((m) => ({
      slug: m.slug,
      name: m.name,
      kind: 'meal',
      group: m.region,
      aliases: m.aliases ?? [],
      summary: m.summary,
      about: m.about,
      parts: m.parts.map((p) => ({ name: p.name, what: p.what, links: rel(p.links ?? []) })),
      balance: m.balance,
      ingredients: [],
      related: rel(m.related),
      sources: src(m.sources),
      sources_are: 'facts',
      ...(m.findish ? { recipes: `https://recipeaha.com/cuisine/${m.findish.cuisine}/` } : {}),
      url: abs(mealHref(m)),
    })),
    ...ratios.map((r) => ({
      slug: r.slug,
      name: r.name,
      kind: 'ratio',
      group: r.group,
      aliases: [],
      summary: r.summary,
      ratio: {
        measure: r.measure,
        said: r.said ?? formatPer(r.parts),
        parts: r.parts.map((p) => ({ name: p.name, parts: p.per, ...(p.ingredient?.id ? { id: p.ingredient.id } : {}) })),
        extras: r.extras.map((e) => ({ name: e.name, amount: e.amount, unit: e.unit, per: e.per, of: e.of })),
      },
      method: r.method,
      why: r.why,
      ingredients: ing([...r.parts.map((p) => p.ingredient ?? { name: p.name }), ...r.extras.map((e) => e.ingredient)]),
      related: rel(r.related),
      sources: src(r.sources),
      sources_are: 'background',
      url: abs(ratioHref(r)),
    })),
    ...blends.map((b) => ({
      slug: b.slug,
      name: b.name,
      kind: 'blend',
      group: b.region,
      form: b.form,
      aliases: [],
      summary: b.summary,
      about: b.about,
      makes: b.makes,
      amounts: b.amounts.map((a) => ({ amount: a.amount, name: a.ingredient.name, ...(a.ingredient.id ? { id: a.ingredient.id } : {}), ...(a.note ? { note: a.note } : {}) })),
      method: b.method,
      uses: b.uses,
      ingredients: ing(b.amounts.map((a) => a.ingredient)),
      related: [],
      sources: src(b.sources),
      sources_are: 'background',
      url: abs(B + b.slug + '/'),
    })),
  ];
  const body = {
    version: VERSION,
    site: SITE,
    built: new Date().toISOString().slice(0, 10),
    license:
      'Wording, choices and structure are Cooking Reference’s own. Where sources_are is "facts" (cooking methods, meals), the facts come from the English Wikipedia articles in the entry’s sources (CC BY-SA 4.0) and their Wikidata items (CC0); credit and link them when showing these facts. Where sources_are is "background" (ratios, blends), the sources say what the thing is; the amounts and method are common kitchen knowledge written up here, compared across published versions. Knife and prep guides with sources_are "none" draw on the outside guides each page links.',
    counts: entries.reduce<Record<string, number>>((n, e) => ((n[e.kind] = (n[e.kind] ?? 0) + 1), n), {}),
    entries,
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
