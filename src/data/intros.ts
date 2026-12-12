// Wikipedia intros by article title (src/data/intros.json, written by npm run intros). Build-time
// only: the pages are prerendered, so the file never reaches a browser.
import intros from './intros.json';
import { introIsAboutFood } from '../../scripts/intros-lib.mjs';

const byTitle = intros as Record<string, string>;
export const introFor = (title: string): string | undefined => byTitle[title];

/**
 * Wikidata's one-line description without the notes meant for its editors
 * ("spice; for the species, use Q158468" reads "Spice").
 */
export function cleanDesc(desc: string | undefined): string {
  if (!desc) return '';
  const kept = desc
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s && !/\bQ\d+\b/.test(s) && !/^(for the|not to be confused|use |see |do not)/i.test(s));
  const out = kept.join('; ');
  return out ? out.charAt(0).toUpperCase() + out.slice(1) : '';
}

/**
 * Wikidata's line for a cuisine, only when it's about the food: a cuisine whose item is really the
 * place or the people ("Province of China.", "Ethnic group in Greece.") shows no line, since it
 * would describe the wrong thing (2026-12-12).
 */
export function cuisineDesc(desc: string | undefined): string {
  const d = cleanDesc(desc);
  return /uisine|culinar|cook|food|dish|diet|eat|gastronom|meal|recipe|vegetarian|vegan|fasts?\b|fasting|drink|beverage|kitchen|sustenance/i.test(d) ? d : '';
}

/** A cuisine's quoted intro, only when it's about food (a redirected title can bring "The culture of Chicago…"). */
export const cuisineIntroFor = (title: string): string | undefined => {
  const t = byTitle[title];
  return t && introIsAboutFood(t) ? t : undefined;
};
