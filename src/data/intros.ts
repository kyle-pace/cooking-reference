// Wikipedia intros by article title (src/data/intros.json, written by npm run intros). Build-time
// only: the pages are prerendered, so the file never reaches a browser.
import intros from './intros.json';
import { introIsAboutFood } from '../../scripts/intros-lib.mjs';

const byTitle = intros as Record<string, string>;
export const introFor = (title: string): string | undefined => byTitle[title];

import { cleanDesc } from '../lib/clean-desc.mjs';
export { cleanDesc };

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
  return t && !OTHER_CUISINE.has(title) && introIsAboutFood(t) ? t : undefined;
};
// Titles Wikipedia sends to another cuisine's article (Karachi's, Uyghur): read by hand, 2026-12-26.
const OTHER_CUISINE = new Set(['Muhajir cuisine', 'Xinjiang cuisine']);

/** Whether to link the cuisine's article: not when its opening showed it's about something else. A title with a section ("Hebei#Cuisine") goes to the right part. */
export const cuisineArticleFits = (title: string) => title.includes('#') || !byTitle[title] || Boolean(cuisineIntroFor(title));
