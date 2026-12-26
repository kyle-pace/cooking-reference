// The Cuisines section: one page per cuisine, seeded from the world cuisine explorer's list
// (kyle-pace/world-cuisines, 592 cuisines with a Wikipedia article and a Wikidata item; see
// scripts/cuisines.mjs and design/IA.md). The seed gives each cuisine its name, article,
// Wikidata id, where it sits (continent, region, parents, children) and Wikidata's one-line
// description (CC0). Everything else on a cuisine's page is gathered here from the rest of the
// reference: its meal guide, the techniques, blends and ratio versions tied to it, and where
// to find recipes on Recipe Aha. Wikipedia's own text is never copied in.
import seed from './cuisines.json';
import recipeLinks from './recipe-links.json';
import { blends, guides, meals, ratios, guideHref, mealHref, ratioHref } from './foundations';
import { cuisineArticleFits } from './intros';
import { B, type Blend, type Guide, type Meal, type Ratio, type Source } from './types';

export interface Cuisine {
  /** The explorer's id: the Wikipedia article title ("Thai cuisine"). */
  id: string;
  slug: string;
  name: string;
  qid: string;
  url: string;
  /** national, regional, peoples, diaspora, historical, religious or style. */
  kind: string;
  /** The index group: a continent, or Ways of eating, Religious cooking, Historical cooking. */
  group: string;
  /** The region path from the continent down ("Asian cuisine", "East Asian cuisine", ...). */
  region: string[];
  parents: string[];
  children: string[];
  /** Wikidata's description (CC0): "culinary traditions of Siam". */
  desc?: string;
  iso3?: string;
}

export const cuisines: Cuisine[] = seed as Cuisine[];
const byId = new Map(cuisines.map((c) => [c.id, c]));
const bySlug = new Map(cuisines.map((c) => [c.slug, c]));
export const cuisineHref = (c: Pick<Cuisine, 'slug'>) => `/cuisines/${c.slug}/`;
export const cuisineBySlug = (slug: string) => bySlug.get(slug);
export const cuisineById = (id: string) => byId.get(id);

/** Which cuisine each meal guide describes, by meal slug and cuisine id. */
export const MEAL_CUISINES: Record<string, string> = {
  japanese: 'Japanese cuisine',
  korean: 'Korean cuisine',
  chinese: 'Chinese cuisine',
  thali: 'Indian cuisine',
  mezze: 'Levantine cuisine',
  italian: 'Italian cuisine',
  french: 'French cuisine',
  ethiopian: 'Ethiopian cuisine',
  thai: 'Thai cuisine',
  vietnamese: 'Vietnamese cuisine',
  filipino: 'Filipino cuisine',
};

/** Techniques that belong to a cuisine, by guide slug. Only the clear cases; most techniques belong everywhere. */
const GUIDE_CUISINES: Record<string, string[]> = {
  'stir-frying': ['Chinese cuisine'],
  velveting: ['Chinese cuisine'],
  'red-cooking': ['Chinese cuisine'],
  'white-cut-chicken': ['Cantonese cuisine', 'Chinese cuisine'],
  'double-steaming': ['Cantonese cuisine', 'Chinese cuisine'],
  'clay-pot-cooking': ['Chinese cuisine'],
  // Sauerkraut has no tag: the seed has no plain German cuisine entry (only its regions).
  'hot-pot': ['Chinese cuisine'],
  'tempering-spices': ['Indian cuisine'],
  bhuna: ['Indian cuisine'],
  'dum-pukht': ['Indian cuisine'],
  tandoor: ['Indian cuisine'],
  tempura: ['Japanese cuisine'],
  nabemono: ['Japanese cuisine'],
  jeon: ['Korean cuisine'],
  'en-papillote': ['French cuisine'],
  confit: ['French cuisine'],
  flambe: ['French cuisine'],
  'clarified-butter-and-ghee': ['Indian cuisine', 'French cuisine'],
  barbecue: ['Cuisine of the Southern United States'],
};

const slugOfHref = (href: string) => href.replace(/\/$/, '').split('/').pop() ?? '';

/** What the reference holds about one cuisine. */
export interface CuisineContent {
  meal?: Meal;
  guides: Guide[];
  blends: Blend[];
  /** A ratio with a version from this cuisine, and that version's name. */
  ratios: { ratio: Ratio; style: string }[];
  /** Recipe Aha's page for it, when it has one. */
  recipes?: string;
  /** Its entry count here, for the index. */
  count: number;
}

const content = new Map<string, CuisineContent>();
const get = (id: string) => {
  let x = content.get(id);
  if (!x) content.set(id, (x = { guides: [], blends: [], ratios: [], count: 0 }));
  return x;
};
const must = (id: string, where: string) => {
  if (!byId.has(id)) throw new Error(`${where} names a cuisine that isn't in cuisines.json: ${id}`);
  return id;
};
const mustSlug = (slug: string, where: string) => {
  const c = bySlug.get(slug);
  if (!c) throw new Error(`${where} links a cuisine that isn't in cuisines.json: ${slug}`);
  return c.id;
};

for (const m of meals) {
  const id = MEAL_CUISINES[m.slug];
  if (!id) throw new Error(`meal ${m.slug} has no cuisine in MEAL_CUISINES`);
  get(must(id, `meal ${m.slug}`)).meal = m;
}
for (const g of guides) for (const id of GUIDE_CUISINES[g.slug] ?? []) get(must(id, `guide ${g.slug}`)).guides.push(g);
for (const b of blends) get(mustSlug(slugOfHref(b.cuisine.href), `blend ${b.slug}`)).blends.push(b);
for (const r of ratios) for (const s of r.swaps) if (s.cuisine) get(mustSlug(slugOfHref(s.cuisine.href), `ratio ${r.slug}`)).ratios.push({ ratio: r, style: s.style });
// Recipes for a cuisine (Kyle, 2026-12-06: "relink recipes to cuisines"): every cuisine the
// recipe search has a page for, from src/data/recipe-links.json (npm run recipe-links).
for (const [slug, v] of Object.entries((recipeLinks as { cuisines: Record<string, { page: string }> }).cuisines)) {
  const c = bySlug.get(slug);
  if (c) get(c.id).recipes = `https://recipeaha.com${v.page}`;
}
for (const x of content.values()) x.count = (x.meal ? 1 : 0) + x.guides.length + x.blends.length + x.ratios.length;
for (const id of Object.keys(GUIDE_CUISINES)) if (!guides.some((g) => g.slug === id)) throw new Error(`GUIDE_CUISINES names a guide that doesn't exist: ${id}`);

/** The cuisine a meal guide describes. */
export const mealCuisine = (m: Pick<Meal, 'slug'>): Cuisine | undefined => byId.get(MEAL_CUISINES[m.slug] ?? '');
export const contentOf = (c: Pick<Cuisine, 'id'>): CuisineContent => content.get(c.id) ?? { guides: [], blends: [], ratios: [], count: 0 };
/** Cuisines the reference has something about, most first. */
export const cuisinesWithContent = cuisines.filter((c) => contentOf(c).count > 0);

/** The cuisine's Wikipedia article and Wikidata item, as a background source. */
export const cuisineSources = (c: Cuisine): Source[] => (cuisineArticleFits(c.id) ? [{ title: c.id.replace(/#.*$/, ''), url: c.url, wikidata: c.qid }] : []);
/** Where it sits on Recipe Aha's globe. */
export const globeHref = (c: Pick<Cuisine, 'slug'>) => `/globe/app/#${c.slug}`;

export { guideHref, mealHref, ratioHref, B };

// ---- What the globe adds ----
// The recipe sites, cookbooks, dishes and key ingredients the world cuisine explorer lists for a
// cuisine (Kyle's own data, on Recipe Aha), written by `npm run cuisine-more` into
// cuisine-more.json. The notes are the explorer's own words; dish lines come from its links.
import more from './cuisine-more.json';
import { dishesOfCuisine } from './cuisine-dishes';
export { dishesOfCuisine };

export interface CuisineMore {
  sites?: { name: string; url: string; note: string; kind?: string }[];
  books?: { name: string; by: string; url?: string; note: string }[];
  dishes?: { name: string; href: string; line?: string; qid?: string }[];
  ingredients?: { name: string; href: string }[];
}
export const moreOf = (c: Pick<Cuisine, 'slug'>): CuisineMore => (more as Record<string, CuisineMore>)[c.slug] ?? {};

/** Whether search engines should index the cuisine's page: it has something of its own here
 * (a meal, techniques, blends, ratios), or dishes, recipe sites or cookbooks from the globe's data.
 * Key ingredients alone aren't enough. Kyle, 2026-12-07: index the ones with dishes, sites or books. */
export const isIndexable = (c: Pick<Cuisine, 'id' | 'slug'>): boolean => {
  if (contentOf(c).count > 0) return true;
  const m = moreOf(c);
  return Boolean(dishesOfCuisine(c.slug).length || m.sites?.length || m.books?.length);
};
