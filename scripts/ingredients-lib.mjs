// The Ingredients seed: for every KitchenCatalog id the reference could name, the catalog's own
// name, other names and store section, the English Wikipedia article about it, its Wikidata item
// and description, and the explorer's photo. Pure functions; scripts/ingredients.mjs reads the
// catalog and the explorer's data, asks Wikidata and writes src/data/ingredient-facts.json.
// src/data/ingredients.ts then keeps only the ids the reference's entries actually name.
//
// KitchenCatalog (kyle-pace/kitchen-catalog, catalog.json) is the source of truth for what an
// ingredient is called. Its `wikidata` field (a Q-id a person accepted) is the article link when
// set; until then the link comes from the explorer's catalog_links.json (World cuisine's own
// mapping of its Wikipedia ingredients to catalog ids) plus scripts/ingredient-titles.json.
import { photoRecord, slug } from './images-lib.mjs';

/**
 * Catalog ids to Wikipedia titles. The explorer's catalog_links.json maps each of its ingredient
 * articles to a catalog id (several articles can share one id: "Cumin" and "Cumin seed" both to
 * `cumin`, and "Kaffir lime", "Lime" and "Lime (fruit)" all to `limes`). The title that best
 * matches the catalog's own name wins (titleScore), else the first. `extra` adds hand-picked
 * titles, and wins: the explorer's first title can be a redirect ("Carrots") that Wikidata
 * doesn't know, or no title matches the name at all ("Salt" has only "Celery salt", "Edible salt"
 * and "Salt-cured meat").
 */
export function titlesFor(links, extra = {}) {
  const out = {};
  const best = {};
  for (const [title, v] of Object.entries(links)) {
    if (!v?.id) continue;
    const score = titleScore(title, v.name);
    if (!(v.id in out) || score > best[v.id]) {
      out[v.id] = title;
      best[v.id] = score;
    }
  }
  for (const [id, title] of Object.entries(extra)) if (!id.startsWith('_')) out[id] = title;
  return out;
}

// Brackets that name the food itself: "Lime (fruit)", "Mustard (condiment)". When an article has
// one, the bare title is usually a page listing every meaning ("Mustard"), so it ranks first.
const FOOD_BRACKET = /^(?:food|fruit|condiment|spice|herb|vegetable|plant|ingredient|cheese|sauce|nut|grain|seasoning)$/i;
const singularWord = (w) => (/ies$/.test(w) ? w.slice(0, -3) + 'y' : /(?:oes|ches|shes|sses|xes)$/.test(w) ? w.slice(0, -2) : /[^su]s$/.test(w) ? w.slice(0, -1) : w);
const singularName = (s) => String(s).toLowerCase().trim().replace(/\S+$/, singularWord);

/**
 * How well a Wikipedia title fits a catalog name: 3 for the name with a food bracket ("Limes" and
 * "Lime (fruit)") or "as food" ("Anchovies as food"), 2 for the name itself, 1 for its singular or plural ("Limes" and "Lime"), 0 for
 * anything else ("Kaffir lime").
 */
export function titleScore(title, name) {
  const t = String(title).toLowerCase().trim();
  const n = String(name ?? '').toLowerCase().trim();
  if (!n) return 0;
  const m = t.match(/^(.*?) \(([^)]*)\)$/);
  if (m && FOOD_BRACKET.test(m[2]) && singularName(m[1]) === singularName(n)) return 3;
  if (/ as food$/.test(t) && singularName(t.replace(/ as food$/, '')) === singularName(n)) return 3;
  if (t === n) return 2;
  if (singularName(t) === singularName(n)) return 1;
  return 0;
}

/**
 * The catalog's items ({id: {name, aliases, section, wikidata?}}) to what the seed keeps of each:
 * { name, aliases, section, qid? }. An item with no name is skipped and logged.
 */
export function fromCatalog(catalog, { log = console.warn } = {}) {
  const out = {};
  for (const [id, it] of Object.entries(catalog?.items ?? {})) {
    if (!it?.name) {
      log(`${id}: catalog item has no name`);
      continue;
    }
    const rec = { name: it.name, aliases: Array.isArray(it.aliases) ? it.aliases.filter((a) => typeof a === 'string') : [], section: it.section ?? '' };
    if (/^Q\d+$/.test(it.wikidata ?? '')) rec.qid = it.wikidata;
    out[id] = rec;
  }
  return out;
}

/** Wikidata's answer rows ({title, item, desc}) to a map by title. */
export function byTitle(rows) {
  const out = {};
  for (const r of rows) {
    const title = r.title?.value;
    const qid = r.item?.value?.split('/').pop();
    if (!title || !/^Q\d+$/.test(qid)) continue;
    if (!out[title]) out[title] = { qid, desc: r.desc?.value };
  }
  return out;
}

/** Wikidata's answer rows to a map by item: { qid: {title, desc} }, for the catalog's own Q-ids. */
export function byQid(rows) {
  const out = {};
  for (const r of rows) {
    const title = r.title?.value;
    const qid = r.item?.value?.split('/').pop();
    if (!title || !/^Q\d+$/.test(qid)) continue;
    if (!out[qid]) out[qid] = { title, desc: r.desc?.value };
  }
  return out;
}

/** The SPARQL that resolves the catalog's Q-ids to their English Wikipedia titles and descriptions. */
export const sparqlForQids = (qids) =>
  `SELECT ?title ?item ?desc WHERE { VALUES ?item { ${qids.map((q) => 'wd:' + q).join(' ')} } ?sitelink schema:about ?item; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?title . OPTIONAL { ?item schema:description ?desc FILTER(LANG(?desc)="en") } }`;

/** The SPARQL that resolves Wikipedia titles to items and English descriptions. */
export const sparqlFor = (titles) =>
  `SELECT ?title ?item ?desc WHERE { VALUES ?title { ${titles.map((t) => JSON.stringify(t) + '@en').join(' ')} } ?sitelink schema:about ?item; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?title . OPTIONAL { ?item schema:description ?desc FILTER(LANG(?desc)="en") } }`;

/**
 * Put it together: one record per catalog id with a known article and item: { name, aliases,
 * section, title, url, qid, desc?, photo?, explorer? (the explorer's ingredient slug, when it has
 * a page), linked_by ('catalog' when the catalog's own Q-id gave the article, else 'explorer') }.
 * An id the catalog doesn't have is skipped and logged: the reference only names catalog ids.
 */
export function buildFacts({ links, titles, wikidata, byItem = {}, catalog = {}, items }, { minimum = 100, log = console.warn } = {}) {
  const out = {};
  const ids = new Set([...Object.keys(titles), ...Object.keys(catalog).filter((id) => catalog[id].qid)]);
  for (const id of ids) {
    const c = catalog[id];
    if (!c) {
      log(`${id}: not in the catalog`);
      continue;
    }
    let title = titles[id];
    let w = title && wikidata[title];
    let linked_by = 'explorer';
    if (c.qid) {
      const own = byItem[c.qid];
      if (own) {
        title = own.title;
        w = { qid: c.qid, desc: own.desc };
        linked_by = 'catalog';
      } else log(`${id}: the catalog's ${c.qid} has no English article; using the explorer's link`);
    }
    if (!w) {
      log(`${id}: Wikidata has no English article "${title}"`);
      continue;
    }
    const rec = { name: c.name, aliases: c.aliases, section: c.section, title, url: `https://en.wikipedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`, qid: w.qid, linked_by };
    if (w.desc) rec.desc = w.desc;
    const item = items[`ingredient/${slug(title)}`];
    if (item) {
      rec.explorer = slug(title);
      const photo = item.img && photoRecord(item.img, id, log);
      if (photo) rec.photo = photo;
    }
    out[id] = rec;
  }
  const n = Object.keys(out).length;
  if (n < minimum) throw new Error(`only ${n} ingredients resolved (need ${minimum})`);
  return out;
}
