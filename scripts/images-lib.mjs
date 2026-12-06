// Photos for the reference's pages, from the world cuisine explorer's set: freely licensed
// Wikimedia Commons files it already picked, sized, credited and keeps in Recipe Aha's image
// bucket (served at recipeaha.com/explore/img/...). Nothing here fetches from Wikimedia: the
// explorer did that once, with its credit (author, licence, file page) kept beside each photo.
//
// Pure functions, so they can be tested without the files. scripts/images.mjs reads the
// explorer's data and writes src/data/images.json.

/** Licences we show: public domain, CC0, CC BY and CC BY-SA (any version, any country port). */
const FREE = /^(public domain|pd(?:[ -]|$)|cc0|cc[ -]by(?:[ -]sa)?(?:[ -]\d(?:\.\d)?)?(?: [a-z]{2,3})?$)/i;
export const isFree = (lic) => typeof lic === 'string' && FREE.test(lic.trim());

/** The explorer's photo path ("/world-cuisine/img/thumb/1/11/X.jpg/500px-X.jpg") to the part under Recipe Aha's /explore/img/. */
export function photoPath(src) {
  const m = /^\/(?:world-cuisine|explore)\/img\/(.+)$/.exec(src || '');
  return m ? m[1] : null;
}

/** One explorer photo record to ours, or null (and a logged reason) when it can't be shown. */
export function photoRecord(img, name, log = () => {}) {
  if (!img || !img.src) return null;
  const path = photoPath(img.src);
  if (!path) return log(`${name}: photo path not under the image route: ${img.src}`), null;
  if (!isFree(img.lic)) return log(`${name}: licence not shown here: ${img.lic}`), null;
  if (!img.by || !img.page) return log(`${name}: photo has no author or file page`), null;
  if (!(img.w > 0 && img.h > 0)) return log(`${name}: photo has no size`), null;
  const rec = { path, w: img.w, h: img.h, by: img.by, lic: img.lic, page: img.page };
  if (img.licUrl) rec.licUrl = img.licUrl;
  if (img.of) rec.of = img.of;
  return rec;
}

/** The explorer's slug: accents dropped, anything not a letter or digit to a dash. */
export const slug = (s) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Gather the photos: `cuisines` keyed by the explorer's cuisine slug (ours too), `items` keyed
 * by Wikidata id for dishes and ingredients (so a ratio or blend with that Wikidata item in its
 * sources can show it). `items` is the explorer's data/web/items/*.json merged; `food` its
 * data/food.json ({dishes, ingredients}, each with id and qid).
 */
export function collectImages({ items, food }, { minimum = 300, log = console.warn } = {}) {
  if (!items || typeof items !== 'object') throw new Error('no explorer items');
  const cuisines = {};
  const byQid = {};
  for (const [key, it] of Object.entries(items)) {
    if (!key.startsWith('cuisine/') || !it.img) continue;
    const rec = photoRecord(it.img, key, log);
    if (rec) cuisines[key.slice('cuisine/'.length)] = rec;
  }
  for (const kind of ['dishes', 'ingredients']) {
    const t = kind === 'dishes' ? 'dish' : 'ingredient';
    for (const f of food?.[kind] ?? []) {
      if (!f.qid || !f.id) continue;
      const it = items[`${t}/${slug(f.id)}`];
      if (!it?.img || byQid[f.qid]) continue;
      const rec = photoRecord(it.img, f.id, log);
      if (rec) byQid[f.qid] = rec;
    }
  }
  const n = Object.keys(cuisines).length;
  if (n < minimum) throw new Error(`only ${n} cuisine photos (need ${minimum}); is the explorer data complete?`);
  return { cuisines, items: byQid };
}
