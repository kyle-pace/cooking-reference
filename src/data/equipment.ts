// Equipment: the gear Kyle recommends, and what to look for when you buy it. Only gear he has
// picked goes here (he started the section on 2026-12-02 with The Woks of Life's wok video).
// Each entry says what to look for in our own words, with the facts taken from the linked
// guides and from Wikipedia (cited under Sources), and points to the best outside video or
// guide under "Learn it from". No shop links and no brand picks unless Kyle names them.
import { wp, type Resource, type Source } from './types';
import { guides, ratios, guideHref, ratioHref } from './foundations';
import { basics } from './equipment-basics';
import { linkedFrom } from '../lib/related.mjs';

/** One piece of gear: what to look for, what to skip, how to look after it, where to learn more. */
export interface Gear {
  kind: 'gear';
  slug: string;
  name: string;
  /** What it's listed under on the Equipment index ("Pans"). */
  group: string;
  /** One sentence for the index and the share card. */
  summary: string;
  about: string[];
  /** The short version, for the side column: what to buy in a few words each. */
  short: string[];
  /** How to use it, step by step: a short bold lead and the rest of the sentence. */
  use?: { lead: string; text: string }[];
  /** What to look for, one choice at a time: a short bold lead and the rest of the sentence. */
  lookFor: { lead: string; text: string }[];
  /** What to pass on, and why. */
  skip: { what: string; why: string }[];
  /** Looking after it, a short paragraph or two. */
  care?: string[];
  /** The pick first: it becomes the page's "Rather watch?" link when it's a video. */
  resources: Resource[];
  related: { name: string; note: string; href: string }[];
  sources?: Source[];
  aliases?: string[];
}

export const EQUIPMENT_GROUPS = ['Knives and boards', 'Pans and pots', 'For the oven', 'Measuring'] as const;

const T = '/techniques/';

export const equipment: Gear[] = [
  {
    kind: 'gear',
    slug: 'wok',
    name: 'Wok',
    group: 'Pans and pots',
    aliases: ['carbon steel wok', 'pao wok', 'wok spatula', 'wok lid'],
    summary: 'A carbon steel wok about 14 inches across, with a lid, and a bottom that matches your stove.',
    about: [
      'A wok is the deep, round-sided pan of Chinese cooking. It stir-fries, but it also steams, deep fries, braises and smokes, so one good wok covers a lot of cooking. A good one isn’t expensive; the choices below matter more than the price.',
      'The pick here is The Woks of Life’s video on buying a wok: Bill goes through each of these choices in order and ends with the woks the family would buy if they were starting over.',
    ],
    short: ['Carbon steel', 'About 14 inches (36 cm) across', 'Round bottom on gas, flat on electric or induction', '14 to 16 gauge steel, about 1.5 to 2 mm', 'A lid that fits', 'A metal wok spatula'],
    lookFor: [
      { lead: 'Carbon steel.', text: 'It’s light, heats up fast, costs little and seasons to a slick, dark surface. It’s what most woks are made of, and what The Woks of Life recommend first.' },
      { lead: 'About 14 inches across.', text: 'The most common size: enough for a family of three or four, and it fits a home burner. Bigger woks are for big batches or a whole fish.' },
      { lead: 'A bottom that suits your stove.', text: 'A round bottom is the classic shape and works best over gas, sitting in a wok ring on a flat-top range. On an electric, glass or induction stove, get a flat bottom so it touches the heat; a flat bottom works on gas too, without a ring.' },
      { lead: 'Hammered or spun, not stamped.', text: 'Hand-hammered woks are thought the best, and machine-hammered or spun ones are good. Woks stamped from one thin sheet warp and get hot spots more easily.' },
      { lead: 'Thick enough, not heavy.', text: 'Carbon steel of 14 to 16 gauge, about 1.5 to 2 mm, is sturdy without being too heavy to lift and toss. 16 gauge is the lighter of the two.' },
      { lead: 'The handle for how you cook.', text: 'One long handle (the northern style, sometimes called a pao wok) is for tossing food over the flame. Two small loop handles (the Cantonese style) are steadier for steaming and big batches. Many long-handled woks add a small loop opposite, to help lift it.' },
      { lead: 'A lid.', text: 'You need one to steam, braise and stew in it. A domed metal lid is the usual kind and gives extra room; glass lets you see in.' },
      { lead: 'A wok spatula.', text: 'A metal spatula with a rounded edge follows the curve of the pan, so it scoops and tosses. Metal is fine on carbon steel.' },
    ],
    skip: [
      { what: 'Non-stick woks.', why: 'Coatings are rated to about 260 °C (500 °F), below the heat of a good stir-fry, they can’t take metal tools, and the food steams more than it browns.' },
      { what: 'Thin stamped woks.', why: 'They warp and heat unevenly.' },
      { what: 'Clad stainless steel for stir-frying.', why: 'It costs several times as much as carbon steel and heats more slowly. Plain stainless is fine for steaming and braising acidic food, just not for stir-frying.' },
      { what: 'Heavy Western cast iron.', why: 'It’s slow to heat and slow to cool, so it’s hard to stir-fry in. Thin Chinese cast iron is lighter but can crack if dropped.' },
    ],
    care: [
      'A new carbon steel wok needs seasoning before you cook in it: heat turns a thin coat of oil into a dark layer that stops food sticking and takes away the metallic taste. The layer builds every time you cook. The Woks of Life’s seasoning guide, below, walks through it step by step.',
    ],
    resources: [
      {
        title: 'The Woks We Would Buy Today (If we had to start over!)',
        by: 'The Woks of Life',
        url: 'https://www.youtube.com/watch?v=7EyI_6HZKRU',
        kind: 'Video',
        note: 'Bill covers material, size, shape, how it’s made, lids, thickness, handles and spatulas in under ten minutes, then shows the woks the family would buy now.',
      },
      {
        title: 'How to Buy a Wok: What We Recommend',
        by: 'The Woks of Life',
        url: 'https://thewoksoflife.com/best-wok-to-buy/',
        kind: 'Guide',
        note: 'The same advice written out, with sizes, gauges and their picks, to keep open while you shop.',
      },
      {
        title: 'How to Season a Wok and Daily Wok Care',
        by: 'The Woks of Life',
        url: 'https://thewoksoflife.com/how-to-season-a-wok/',
        kind: 'Guide',
        note: 'What to do the day it arrives, and how to wash and look after it from then on.',
      },
    ],
    related: [
      { name: 'Stir-frying', note: 'What the wok is built for.', href: `${T}stir-frying/` },
      { name: 'Steaming', note: 'Another job for the wok and its lid.', href: `${T}steaming/` },
      { name: 'Deep frying', note: 'Another job a wok does well.', href: `${T}deep-frying/` },
      { name: 'Velveting', note: 'Silky meat for a stir-fry.', href: `${T}velveting/` },
    ],
    sources: [wp('Wok')],
  },
];

// The everyday basics (2026-12-06), placed so each group reads in a sensible order.
// The wok sits after the Dutch oven, then the oven and measuring gear.
equipment.splice(0, 0, ...basics.slice(0, 5));
equipment.push(...basics.slice(5));

export const gearHref = (g: Gear) => `/equipment/${g.slug}/`;

// Fail the build if an entry is put together wrong: a group that isn't listed, nothing to learn
// from, or a related link to a technique, coffee or ratio page that doesn't exist.
const pages = new Set([...guides.map(guideHref), ...ratios.map(ratioHref)]);
for (const g of equipment) {
  if (!(EQUIPMENT_GROUPS as readonly string[]).includes(g.group)) throw new Error(`Equipment "${g.slug}": group "${g.group}" isn't in EQUIPMENT_GROUPS.`);
  if (!g.resources.length) throw new Error(`Equipment "${g.slug}" needs at least one resource.`);
  if (!g.lookFor.length || !g.short.length) throw new Error(`Equipment "${g.slug}" needs what to look for and the short version.`);
  for (const r of g.related) if (!pages.has(r.href)) throw new Error(`Equipment "${g.slug}": related link ${r.href} isn't a page here.`);
}

/** The gear that lists a page among its related links: "Gear for this" on a guide page. */
const gearBack = linkedFrom(equipment.map((g) => ({ href: gearHref(g), name: g.name, summary: g.summary, related: g.related })));
export const gearFor = (href: string) => gearBack.get(href) ?? [];
