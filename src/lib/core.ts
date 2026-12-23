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

/** Minutes, rounded to five: "About 50 minutes", "About 1 hour 15 minutes". */
export function about(min: number): string {
  const m = Math.round(min / 5) * 5;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return `About ${[h ? `${h} hour${h > 1 ? 's' : ''}` : '', rest ? `${rest} minutes` : ''].filter(Boolean).join(' ')}`;
}
