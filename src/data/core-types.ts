// The shape of a core recipe (core-recipes.ts), shared by the file each dish is written in.
import type { CoreItem, Picks, Pairing } from '../lib/core';
import type { Source } from './types';

export interface CoreOption {
  id: string;
  /** As it reads in the menu: "Leeks and butter". */
  name: string;
  /** What choosing it does to the dish. */
  does: string;
  items: CoreItem[];
  /** What to do with it, with no amounts in it (they change with the size). None: nothing to do. */
  step?: { lead: string; text: string };
  /** Something to do before anything else goes in the pan: bake the crust. */
  early?: { lead: string; text: string };
  /** Minutes it adds. */
  min: number;
  link?: { name: string; href: string };
}
export interface CorePart {
  key: string;
  name: string;
  /** What it's called in the ratio's sentence. Only the parts with one count toward the ratio. */
  ratioName?: string;
  what: string;
  options: CoreOption[];
}
export interface CoreVersion {
  id: string;
  name: string;
  /** The dish's page here (/dishes/<slug>/) and the cuisines whose pages show it. */
  dish?: string;
  cuisines: string[];
  picks: Picks;
  /** How it differs from the simple one. */
  about: string;
  recipe: { title: string; by: string; url: string };
  video?: { title: string; by: string; url: string };
}
export interface CoreRecipe {
  slug: string;
  name: string;
  summary: string;
  serves: number;
  /** Minutes of getting ready before the first step. */
  prep: number;
  /** The ratio is counted against this many parts of the part named `against`. */
  whole: number;
  against: string;
  /** The part with the slider. */
  slide: { part: string; label: string; hint: string; range: [number, number] };
  why: string[];
  parts: CorePart[];
  /** The parts in cooking order, for the steps. */
  order: string[];
  /** The first and last things you do, whatever was picked. */
  first?: { lead: string; text: string };
  last: { lead: string; text: string };
  /** How many it can be made for. */
  sizes: number[];
  /** Which options go together (src/lib/core.ts). A menu can't leave the page on a mix outside it. */
  goes: Pairing;
  /** The first is the simple one. */
  versions: CoreVersion[];
  cues: string[];
  fixes: { problem: string; fix: string }[];
  related: { name: string; note: string; href: string }[];
  sources: Source[];
}

/** One line of an option's shopping list. The weight goes on what counts toward the ratio. */
export const i = (name: string, n: number, unit = '', g?: number, many?: string): CoreItem => ({ name, n, unit, g, many });
