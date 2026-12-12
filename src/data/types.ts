// The shapes of the foundations: ratios, and blends and sauces. The entries themselves are in
// ratios.ts and the blends-*.ts files; foundations.ts gathers and checks them.
import type { Unit, WeightHelp } from '../lib/amounts';

export interface Ingredient {
  name: string;
  /** KitchenCatalog id, when the catalog has it: links to its finDish page (what goes with it). */
  id?: string;
}

export interface Swap {
  /** Column heading: a style, like "Japanese-style". */
  style: string;
  /** The cuisine's page here, for that style. */
  cuisine?: { name: string; href: string };
  /** One value per row in the ratio's `swapRows`. */
  values: string[];
}

export const RATIO_GROUPS = [
  { key: 'doughs', name: 'Bread and pasta doughs' },
  { key: 'batters', name: 'Pastry and batters' },
  { key: 'sauces', name: 'Sauces and dressings' },
  { key: 'salt', name: 'Meat, brines and pickles' },
  { key: 'grains', name: 'Rice and grains' },
  { key: 'stocks', name: 'Stocks' },
  { key: 'sweets', name: 'Custards and sweets' },
  // Coffee ratios are listed in the Coffee section, not on the Ratios index, and live at
  // /coffee/<slug>/.
  { key: 'coffee', name: 'Coffee' },
] as const;
export type RatioGroup = (typeof RATIO_GROUPS)[number]['key'];

/** One part of a ratio. Weight ratios can say how a cook reads each part (see WeightHelp). */
export interface Part extends WeightHelp {
  key: string;
  name: string;
  /** How many parts of it in the ratio. */
  per: number;
  ingredient?: Ingredient;
  /** For the one part a cook adjusts: the lowest and highest sensible `per`. */
  range?: [number, number];
  step?: number;
}

/** A small addition, sized against one part (or 'total'): "½ tsp for every 60 ml of acid". */
export interface Extra {
  name: string;
  amount: number;
  unit: 'tsp' | 'g';
  per: number;
  of: string;
  ingredient?: Ingredient;
  note?: string;
}

export interface Ratio {
  kind: 'ratio';
  slug: string;
  name: string;
  /** One sentence for the index and the share card. */
  summary: string;
  group: RatioGroup;
  /** What the parts are measured in: spoons and cups, or a scale. */
  measure: 'volume' | 'weight';
  /** 'percent' is for two parts where the second is read as a percentage of the first (a 5% brine). */
  show?: 'percent';
  /** The parts in the order a cook says them. The first is the strong color in the bar. */
  parts: Part[];
  /** The ratio in words, when the usual "3 parts this, 1 part that" doesn't fit. */
  said?: string;
  /** What the calculator starts with, and what the page shows without JavaScript. */
  start: { amount: number; unit: Unit; of: string };
  /** For the part with a `range`: its slider's label and hint, and named settings to pick from. */
  adjust?: { label: string; hint: string; presets?: { name: string; per: number }[] };
  extras: Extra[];
  /** What the parts add up to, as in "Makes about 840 g of dough". Leave out when a total means nothing. */
  makes?: string;
  /** A line under the amounts: what an egg weighs, how many it feeds. */
  note?: string;
  why: string[];
  method: string[];
  swapRows: string[];
  swaps: Swap[];
  related: { name: string; note: string; href?: string }[];
  /** Recipes on Findish. Left out where recipes don't apply (coffee). */
  findish?: { label: string; query: string };
  /** Other names it goes by ("salad dressing"), for search. */
  aliases?: string[];
  reading: { title: string; author: string }[];
  /** The best outside places to learn it: videos, articles, classes. */
  resources?: Resource[];
  /**
   * Background sources: the Wikipedia article (and Wikidata item) for what this is. The amounts
   * are the reference's own, so these say what the thing is, not what the numbers are. Set in
   * src/data/sources.ts, not here.
   */
  sources?: Source[];
}

/** An outside place to learn something, credited to who made it. Linked, never embedded. */
export interface Resource {
  title: string;
  /** Who made it: a person, a shop, a publication. */
  by: string;
  url: string;
  kind: 'Video' | 'Article' | 'Class' | 'Guide';
  /** One line on why it's worth the time, in our words. */
  note: string;
}

/**
 * Where a page's facts come from. For techniques and meals that's an English Wikipedia article
 * (CC BY-SA: linked and credited, never copied) and the matching Wikidata item (CC0). The
 * wording on our pages is our own; facts the cited articles don't support are left out.
 */
export interface Source {
  /** The Wikipedia article's title, as Wikipedia shows it. */
  title: string;
  url: string;
  /** The Wikidata item for the same thing, like "Q784148". */
  wikidata?: string;
}
/** A Wikipedia article and its Wikidata item: wp('Braising', 'Q784148'). */
export const wp = (title: string, wikidata?: string): Source => ({
  title,
  url: `https://en.wikipedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`,
  wikidata,
});

/** The sections made of guides: how to do something well. */
export const GUIDE_SECTIONS = [
  { key: 'techniques', name: 'Techniques', path: '/techniques/' },
  { key: 'coffee', name: 'Coffee', path: '/coffee/' },
  { key: 'fermentation', name: 'Fermentation', path: '/fermentation/' },
] as const;
/** How the cooking-method techniques are grouped on the Techniques index, after Knives and Prep. */
export const METHOD_GROUPS = ['Wet heat', 'Dry heat', 'Frying', 'Sauces and finishing', 'Flavor', 'Dough and baking', 'At the table', 'Pantry'] as const;
export type GuideSection = (typeof GUIDE_SECTIONS)[number]['key'];

/** A technique or a coffee skill: what it is, the steps, how you know it's right, where to learn more. */
export interface Guide {
  kind: 'guide';
  slug: string;
  section: GuideSection;
  /** The group it's listed under in its section ("Knives", "Prep", "Milk"). */
  group: string;
  name: string;
  /** One sentence for the index and the share card. */
  summary: string;
  /** What it is and when you'd do it, a short paragraph or two. */
  about: string[];
  /** Roughly how long it takes, in words ("10 minutes"). */
  time?: string;
  /** Where it sits for a home cook: learn it first, or once the basics are in hand. */
  level: 'Start here' | 'Next step';
  gear: string[];
  /** Each step: a short bold lead and the rest of the sentence. */
  steps: { lead: string; text: string }[];
  /** How you know it's going right, at a glance. */
  cues: string[];
  why: string[];
  mistakes: { problem: string; fix: string }[];
  resources: Resource[];
  related: { name: string; note: string; href: string }[];
  findish?: { label: string; query: string };
  /** Where the facts come from (see Source). Every cooking-method guide has at least one. */
  sources?: Source[];
  /** Other names it goes by ("tadka", "chaunk"), for the filter and the export. */
  aliases?: string[];
  /** The ingredients it's most often done with, by KitchenCatalog id where the catalog has one. */
  ingredients?: Ingredient[];
  reading?: { title: string; author: string }[];
}

/** One part of a meal: the rice, the soup, the side dishes. */
export interface MealPart {
  name: string;
  /** What goes in it, in our words. */
  what: string;
  /** Pages here that make or explain it. */
  links?: { name: string; href: string }[];
}

/** How a typical meal is put together in one cuisine: its parts and how they balance. */
export interface Meal {
  kind: 'meal';
  slug: string;
  name: string;
  /** The cuisine or region, as it's listed on the Meals index. */
  region: string;
  summary: string;
  about: string[];
  parts: MealPart[];
  /** How the parts balance each other, and how it's eaten. */
  balance: string[];
  related: { name: string; note: string; href: string }[];
  /** Findish's cuisine page for recipes: recipeaha.com/cuisine/<slug>/. */
  findish?: { label: string; cuisine: string };
  sources: Source[];
  aliases?: string[];
}

export const BLEND_REGIONS = [
  { key: 'south-asia', name: 'South Asia' },
  { key: 'east-asia', name: 'East Asia' },
  { key: 'southeast-asia', name: 'Southeast Asia' },
  { key: 'middle-east', name: 'Middle East and the Caucasus' },
  { key: 'africa', name: 'Africa' },
  { key: 'europe', name: 'Europe' },
  { key: 'americas', name: 'The Americas and the Caribbean' },
] as const;
export type BlendRegion = (typeof BLEND_REGIONS)[number]['key'];

export interface Blend {
  kind: 'blend';
  slug: string;
  name: string;
  summary: string;
  region: BlendRegion;
  /** A dry spice blend, a mix of herbs, a pounded paste or a sauce. */
  form: 'dry' | 'herbs' | 'paste' | 'sauce';
  /** What it is, in a short paragraph or two. */
  about: string[];
  cuisine: { name: string; href: string };
  makes: string;
  amounts: { amount: string; ingredient: Ingredient; note?: string }[];
  method: string[];
  varies: string[];
  makeOrBuy: string[];
  uses: string[];
  /** The blend's own id in KitchenCatalog, for "what goes with it" and Findish. */
  id?: string;
  reading: { title: string; author: string }[];
  /** Background sources for what the blend is (see Ratio.sources). Set in src/data/sources.ts. */
  sources?: Source[];
}

export type Foundation = Ratio | Blend;

// A cuisine's own page here (since 2026-12-06; before that, World cuisine on kylepace.dev). The
// slug is the explorer's, checked against src/data/cuisines.json at build time (cuisines.ts).
export const WC = '/cuisines/';
/** A cuisine link: wc('French', 'french-cuisine'). */
export const wc = (name: string, slug: string) => ({ name, href: `${WC}${slug}/` });
export const R = '/ratios/';
export const B = '/blends/';
export const T = '/techniques/';
export const C = '/coffee/';
export const F = '/fermentation/';
export const M = '/meals/';
/** Where a ratio lives: coffee ratios sit in the Coffee section. */
export const ratioHref = (r: { slug: string; group: string }) => (r.group === 'coffee' ? C : R) + r.slug + '/';
