// Structured data (JSON-LD) for the entry pages, so a search engine or an assistant reading the
// page can see what it is about and tie it to the same thing on Wikipedia and Wikidata. The
// `about` block carries `sameAs` links to the entry's sources, which is where the reference's
// grounding in Wikidata shows up on the page itself, not just in the Sources list.
//
// Only what the page already shows goes in: no ratings, no made-up times, no author photos.
// Page.astro turns the object into a <script type="application/ld+json">.
import type { ExplorerPage } from '../data/explorer';
import { cuisinePhoto, photoFor, photoSrc, type Photo } from '../data/images';
import type { Blend, Guide, Meal, Ratio, Source } from '../data/types';
import { guideHref, mealHref, ratioHref, B } from '../data/foundations';
import { coreHref, picksOf, type CoreRecipe } from '../data/core-recipes';
import { amount } from './core';
import type { Gear } from '../data/equipment';
import { cuisineSource, type Cuisine } from '../data/cuisines';
import { cuisineDesc } from '../data/intros';
import { ingredientSource, ingredientDesc, type IngredientPage } from '../data/ingredients';

const SITE = 'https://cookreference.com';
const KYLE = { '@id': 'https://kylepace.net/#kyle' };
const WEBSITE = { '@id': `${SITE}/#site` };

/** Wikipedia and Wikidata links for the thing the page is about. */
const sameAs = (sources: Source[] = []) =>
  sources.flatMap((s) => [s.url, ...(s.wikidata ? [`https://www.wikidata.org/wiki/${s.wikidata}`] : [])]);

/** The thing a page is about, when it has a Wikipedia source to tie it to. */
const about = (name: string, sources: Source[] = []) =>
  sources.length ? { about: { '@type': 'Thing', name, sameAs: sameAs(sources) } } : {};

/** The page's photo, when it has one (src/data/images.ts). */
const image = (p?: Photo) => (p ? { image: photoSrc(p) } : {});

const base = (url: string, name: string, description: string) => ({
  '@context': 'https://schema.org',
  url: SITE + url,
  name,
  description,
  inLanguage: 'en',
  author: KYLE,
  isPartOf: WEBSITE,
});

/** A guide (technique, cooking method, coffee skill, ferment) as a HowTo with its steps. */
export const guideData = (g: Guide) => ({
  ...base(guideHref(g), g.name, g.summary),
  '@type': 'HowTo',
  tool: g.gear.map((name) => ({ '@type': 'HowToTool', name })),
  step: g.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.lead, text: `${s.lead} ${s.text}` })),
  ...about(g.name, g.sources),
});

/** A core recipe as a HowTo: the simple version's shopping list and steps. */
export const coreData = (r: CoreRecipe) => {
  const picks = picksOf(r, r.versions[0]).map((x) => x.option);
  // In cooking order, the way the page lists them: the base goes in before the liquid.
  const steps = [...picksOf(r, r.versions[0])].sort((a, b) => Number(b.part.key === 'base') - Number(a.part.key === 'base')).flatMap((x) => (x.option.step ? [x.option.step] : []));
  return {
    ...base(coreHref(r), `How to make ${r.name.toLowerCase()}`, r.summary),
    '@type': 'HowTo',
    yield: `Serves ${r.serves}`,
    supply: picks.flatMap((o) => o.items).map((it) => ({ '@type': 'HowToSupply', name: it.name, requiredQuantity: amount(it, 1) })),
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.lead, text: `${s.lead} ${s.text}` })),
    ...about(r.name, r.sources),
  };
};

/** A ratio as an Article about the dish, with its parts in the description. */
export const ratioData = (r: Ratio) => ({
  ...base(ratioHref(r), `${r.name} ratio`, r.summary),
  '@type': 'Article',
  ...about(r.name, r.sources),
  ...image(photoFor(r.sources)),
});

/** A blend or sauce as a HowTo: the amounts are its supplies, the method its steps. */
export const blendData = (b: Blend) => ({
  ...base(B + b.slug + '/', b.name, b.summary),
  '@type': 'HowTo',
  yield: b.makes,
  supply: b.amounts.map((a) => ({ '@type': 'HowToSupply', name: a.ingredient.name, requiredQuantity: a.amount })),
  step: b.method.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
  ...about(b.name, b.sources),
  ...image(photoFor(b.sources)),
});

/** A meal guide as an Article about the meal. */
export const mealData = (m: Meal) => ({
  ...base(mealHref(m), m.name, m.summary),
  '@type': 'Article',
  ...about(m.name, m.sources),
});

/** A piece of equipment as an Article about it (no offers, no prices: the pages have none). */
export const gearData = (g: Gear) => ({
  ...base(`/equipment/${g.slug}/`, g.name, g.summary),
  '@type': 'Article',
  ...about(g.name, g.sources),
});

/** A cuisine as an Article about it, tied to its Wikipedia article and Wikidata item. */
export const cuisineData = (c: Cuisine) => ({
  ...base(`/cuisines/${c.slug}/`, c.name, cuisineDesc(c.desc) ? `${c.name}: ${cuisineDesc(c.desc)}.` : c.name),
  '@type': 'Article',
  ...about(c.name, [cuisineSource(c)]),
  ...image(cuisinePhoto(c.slug)),
});

/** An ingredient page: an Article about the thing, with its photo when it has one. */
export const ingredientData = (p: IngredientPage) => ({
  ...base(`/ingredients/${p.id}/`, p.name, ingredientDesc(p) ? `${p.name}: ${ingredientDesc(p)}.` : p.name),
  '@type': 'Article',
  ...about(p.name, [ingredientSource(p)]),
  ...image(p.fact.photo),
});

/** A dish, or an ingredient with a page of its own from the globe's data: an Article about the thing. */
export const explorerData = (p: ExplorerPage, url: string, name: string, description: string) => ({
  ...base(url, name, description),
  '@type': 'Article',
  ...about(name, p.wiki ? [{ title: p.wiki.title, url: p.wiki.url }] : []),
  ...image(p.photo),
});
