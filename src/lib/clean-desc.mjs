// Wikidata's one-line descriptions, made fit to show. Shared by src/data/intros.ts (every page
// that shows one) and its test (scripts/clean-desc.test.mjs).

// Lines that say nothing to a cook: a page listing meanings, or where a plant sits in its family
// tree ("species of plant", "genus of plants", "nothospecies of plant").
const UNHELPFUL = /disambiguation|^(?:species|genus|subgenus|family|subfamily|tribe|order|nothospecies|subspecies|variety|cultivar|hybrid|cultivar group|group of cultivars|taxon)(?: of [a-z ]+)?$/i;

/**
 * Wikidata's one-line description without the notes meant for its editors
 * ("spice; for the species, use Q158468" reads "Spice"), and empty when it only says what kind of
 * page or plant it is ("Wikimedia disambiguation page", "genus of plants").
 * @param {string | undefined} desc
 * @returns {string}
 */
export function cleanDesc(desc) {
  if (!desc) return '';
  const kept = desc
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s && !/\bQ\d+\b/.test(s) && !/^(for the|not to be confused|use |see |do not)/i.test(s) && !UNHELPFUL.test(s));
  const out = kept.join('; ');
  return out ? out.charAt(0).toUpperCase() + out.slice(1) : '';
}
