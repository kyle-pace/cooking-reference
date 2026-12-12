// "Also called" on an ingredient page: the grocery list's other names for it, kept to the ones a
// reader would call it. The list also holds the wording recipes use ("garlic cloves", "chicken for
// stir fry", "lime juice"), which isn't another name: those are left out, as are repeats of the
// name in the singular or plural, and the list is cut short. Used by src/data/ingredients.ts;
// tested by scripts/also-called.test.mjs.
import { nameKey } from './name-key.mjs';

// Words that say how it's bought or cut, not what it's called.
const PREP = new Set(
  'fresh dried dry ground whole chopped minced sliced diced grated crushed peeled raw cooked large medium small extra boneless skinless bone in skin on clove juice wedge zest leaf seed powder root stalk sprig head piece fillet salted unsalted regular plain white yolk liquid canned tinned frozen ripe baby organic and or of'
    .split(' ')
    .map((w) => nameKey(w)),
);

/** At most this many other names. */
export const ALSO_CALLED_MAX = 6;

/**
 * The other names worth showing for an ingredient called `name`, lower case, in the list's order.
 * @param {string} name
 * @param {string[]} aliases
 * @returns {string[]}
 */
export function alsoCalled(name, aliases, max = ALSO_CALLED_MAX) {
  const own = new Set(String(name).split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((w) => nameKey(w)));
  const seen = new Set([nameKey(name)]);
  const out = [];
  for (const raw of aliases) {
    const a = String(raw).toLowerCase().trim();
    if (!a || /\bfor\b/.test(a)) continue;
    const key = nameKey(a);
    if (!key || seen.has(key)) continue;
    const words = a.split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((w) => nameKey(w));
    if (words.every((w) => own.has(w) || PREP.has(w))) continue;
    seen.add(key);
    out.push(a);
    if (out.length >= max) break;
  }
  return out;
}
