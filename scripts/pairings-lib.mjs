// What each ingredient goes well with, for the reference's ingredient pages ("Goes well with").
// The pairs are counted from Recipe Aha's recipes by Recipe Aha's own scoring
// (its src/lib/pairings.mjs, buildPairings); this file only keeps the ingredients the
// reference has pages for and tidies each list. Kyle, 2026-12-06: what goes with what belongs
// on the reference, still counted from Recipe Aha's recipes. Pure logic, tested in
// pairings.test.mjs; scripts/pairings.mjs runs it.

/** Fewer partners than this and a list isn't shown. */
export const MIN_SHOWN = 3;
/** Bands Recipe Aha gives, strongest first. */
export const BANDS = ['strong', 'good'];

const ok = (x) => x && typeof x.id === 'string' && x.id && BANDS.includes(x.band) && Number.isFinite(x.together) && x.together > 0;

/**
 * pairs: Map or object of ingredient id -> [{ id, name, together, band }], best first.
 * wanted: the ingredient ids to keep (the reference's ingredient facts).
 * nameOf: id -> the name to show for a partner (falls back to Recipe Aha's).
 * Returns { id: [{ id, name, together, band }] } for each wanted id with MIN_SHOWN or more good
 * partners. A malformed partner is skipped and logged; the rest of its list stays. Refuses
 * (throws) when fewer than `minimum` ingredients end up with a list.
 */
export function collectPairings(pairs, wanted, { nameOf = () => '', minimum = 100, log = () => {} } = {}) {
  const get = (id) => (pairs instanceof Map ? pairs.get(id) : pairs?.[id]);
  const out = {};
  for (const id of [...wanted].sort()) {
    const list = get(id);
    if (!Array.isArray(list)) continue;
    const kept = [];
    for (const x of list) {
      if (!ok(x)) {
        log(`${id}: skipped a partner that isn't shaped right (${JSON.stringify(x)})`);
        continue;
      }
      if (x.id === id || kept.some((k) => k.id === x.id)) continue;
      kept.push({ id: x.id, name: nameOf(x.id) || String(x.name || x.id), together: x.together, band: x.band });
    }
    if (kept.length >= MIN_SHOWN) out[id] = kept;
  }
  const n = Object.keys(out).length;
  if (n < minimum) throw new Error(`Only ${n} ingredients have pairings (want ${minimum} or more). Is the Recipe Aha index complete?`);
  return out;
}
