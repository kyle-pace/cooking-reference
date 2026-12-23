// The arithmetic of a core recipe page (/core/soup/). The recipe is worked out from what is
// picked for each part: its amounts, and the ratio those amounts come to by weight, counted
// against a fixed number of parts of the first (4 parts liquid for a soup). Shared by the page at
// build time, so it reads fine without JavaScript, and by src/scripts/core.ts in the browser.
import { fraction, grams, teaspoons } from './amounts';

/** One line of the shopping list, at the recipe's own size. */
export interface CoreItem {
  name: string;
  /** How many of the unit: 2 (medium), 1.5 (cup), 3 (tbsp). */
  n: number;
  /** cup, lb, tsp and tbsp scale into each other; anything else is a word like "medium" or "cloves". */
  unit: string;
  /** The word for more than one, when it changes: "stalk", "stalks". */
  many?: string;
  /** Its weight in grams at that size, when it counts toward the ratio. */
  g?: number;
}

const ONE: Record<string, string> = { cup: 'cups' };

/** An amount the way a cook reads it: "7½ cups", "3 tbsp", "2 medium". */
export function amount(i: CoreItem, times: number): string {
  const n = i.n * times;
  if (i.unit === 'tsp') return teaspoons(n);
  if (i.unit === 'tbsp') return teaspoons(n * 3);
  // Less than a quarter cup is measured in spoons.
  if (i.unit === 'cup' && n < 0.24) return teaspoons(n * 48);
  // Whole things come in halves: nobody cuts a third of a carrot.
  const shown = i.unit === 'cup' || i.unit === 'lb' ? n : Math.max(0.5, Math.round(n * 2) / 2);
  const word = shown > 1.01 ? (i.many ?? ONE[i.unit] ?? i.unit) : i.unit;
  return `${fraction(shown)} ${word}`.trim();
}

/** Its weight beside that, for the lines that count toward the ratio. */
export const weighed = (i: CoreItem, times: number) => (i.g ? grams(i.g * times) : '');

export const sum = (items: CoreItem[]) => items.reduce((t, i) => t + (i.g ?? 0), 0);

/** Parts of `g` to `whole` parts of the liquid, to the nearest half. */
export const partsOf = (g: number, liquid: number, whole: number) => Math.round((g / liquid) * whole * 2) / 2;

/** "4 : 2 : 1", leaving out a part with nothing in it. */
export const figure = (pers: number[]) => pers.filter((p) => p > 0).map((p) => fraction(p)).join(' : ');

/** "4 parts liquid, 2 parts filling, 1 part base, by weight". */
export function inWords(pers: number[], names: string[]): string {
  const bits = pers.map((p, i) => (p > 0 ? `${fraction(p)} ${p > 1 ? 'parts' : 'part'} ${names[i]}` : '')).filter(Boolean);
  return `${bits.length === 2 ? bits.join(' to ') : bits.join(', ')}, by weight`;
}

/** "2 parts", "1 part", or for a part that comes to nothing by weight, "a little" when something goes in and "none" when nothing does. */
export const partsWord = (n: number, some = false) => (n ? `${fraction(n)} ${n > 1 ? 'parts' : 'part'}` : some ? 'a little' : 'none');

/** A name inside a sentence: "Lemon and parsley" to "lemon and parsley", leaving names of places alone. */
export const lower = (s: string) => (/^(Gruyère|Parmesan)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/** "a, b and c". */
export const listed = (words: string[]) => (words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words[0]);

/** Minutes, rounded to five: "About 50 minutes", "About 1 hour 15 minutes". */
export function about(min: number): string {
  const m = Math.round(min / 5) * 5;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return `About ${[h ? `${h} hour${h > 1 ? 's' : ''}` : '', rest ? `${rest} minutes` : ''].filter(Boolean).join(' ')}`;
}

// ---------- What goes with what ----------

/** One option's id for every part. */
export type Picks = Record<string, string>;
/** The mixes that make sense: any one `kind` lists what can be combined with what, part by part. */
export interface Pairing {
  kinds: Record<string, string[]>[];
  /** Pairs that don't work even inside a kind. */
  not: Picks[];
}

/** Whether a whole recipe holds together: one kind covers every part, and no pair in it clashes. */
export const fits = (g: Pairing, picks: Picks) =>
  g.kinds.some((k) => Object.entries(picks).every(([key, id]) => k[key].includes(id))) &&
  !g.not.some((n) => Object.entries(n).every(([key, id]) => picks[key] === id));

/**
 * The recipe after picking `id` for `key`: the picks as they were when they still go together,
 * otherwise with as few other parts changed as it takes. Between equal answers, the one closest
 * to a version people already cook, then the one listed first.
 */
export function settle(g: Pairing, picks: Picks, key: string, id: string, versions: Picks[]): Picks {
  const want = { ...picks, [key]: id };
  if (fits(g, want)) return want;
  const same = (a: Picks, b: Picks) => Object.keys(a).filter((k) => a[k] === b[k]).length;
  const known = versions.filter((v) => v[key] === id);
  let best = want;
  let score = -1;
  for (const kind of g.kinds) {
    if (!kind[key].includes(id)) continue;
    let mixes: Picks[] = [{}];
    for (const k of Object.keys(picks)) mixes = mixes.flatMap((m) => (k === key ? [id] : kind[k]).map((o) => ({ ...m, [k]: o })));
    for (const m of mixes) {
      const s = same(m, want) * 100 + Math.max(0, ...known.map((v) => same(m, v)));
      if (s > score && fits(g, m)) [best, score] = [m, s];
    }
  }
  return best;
}

/** The other parts that have to change for `id` to go in, as `settle` would change them. */
export function alsoChanged(g: Pairing, picks: Picks, key: string, id: string, versions: Picks[]): string[] {
  const next = settle(g, picks, key, id, versions);
  return Object.keys(next).filter((k) => k !== key && next[k] !== picks[k]);
}
