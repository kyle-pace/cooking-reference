// Wikipedia intros by article title (src/data/intros.json, written by npm run intros). Build-time
// only: the pages are prerendered, so the file never reaches a browser.
import intros from './intros.json';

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
