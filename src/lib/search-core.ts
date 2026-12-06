// How the reference is searched, shared by the MCP server (src/mcp/reference.ts) and the home
// page's search box (src/scripts/home-search.ts), so "how do I braise" finds the same thing in
// an assistant and in a browser. Pure functions, no data: the caller hands in the entries.
//
// An entry is matched on its name first, then its other names (aliases, the cuisine of a
// blend), then the rest of its text (summary, group, ingredients, what it's about). A word in
// the name counts far more than one in the text, so "braise short ribs" finds Braising before
// a sauce whose text happens to mention all three words.

export interface SearchEntry {
  kind: string;
  slug: string;
  name: string;
  summary: string;
  group: string;
  url: string;
  /** Other names it goes by. */
  also: string[];
  /** Everything else worth matching: ingredients, what it's about. */
  text: string;
}

/** Lowercase, no accents or punctuation: "Ichijū-sansai" and "ichiju sansai" read the same. */
export function norm(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9%]+/g, ' ')
    .trim();
}

const STOP = new Set(['a', 'an', 'the', 'to', 'how', 'do', 'i', 'of', 'and', 'for', 'make', 'making', 'what', 'is', 'in', 'my', 'with', 'about']);
export const words = (s: string) => norm(s).split(' ').filter((w) => w.length > 0 && !STOP.has(w));

/** A light trim so "dice", "dicing" and "diced", or "onion" and "onions", meet. Good enough here. */
export function stem(w: string): string {
  if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith('ed')) w = w.slice(0, -2);
  else if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
  else if (w.length > 4 && /(sh|ch|x|ss)es$/.test(w)) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
  return w.length > 3 && w.endsWith('e') ? w.slice(0, -1) : w;
}

export interface Prepared<E extends SearchEntry = SearchEntry> {
  e: E;
  name: string;
  also: string[];
  nameWords: Set<string>;
  alsoWords: Set<string>;
  restWords: Set<string>;
}

/** The haystack for one entry, worked out once. */
export function prepare<E extends SearchEntry>(e: E): Prepared<E> {
  return {
    e,
    name: norm(e.name),
    also: e.also.map(norm),
    nameWords: new Set(words(e.name).map(stem)),
    alsoWords: new Set(e.also.flatMap(words).map(stem)),
    restWords: new Set(words(`${e.summary} ${e.group} ${e.text}`).map(stem)),
  };
}

export function score(p: Prepared, q: string, qs: string[]): { s: number; all: boolean } {
  if (!qs.length) return { s: 0, all: false };
  let s = 0;
  if (p.name === q || p.e.slug === q.replace(/ /g, '-') || p.also.includes(q)) s += 100;
  else if (p.name.includes(q) || p.also.some((a) => a.includes(q))) s += 40;
  let hit = 0;
  for (const w of qs) {
    if (p.nameWords.has(w)) (s += 30), hit++;
    else if (p.alsoWords.has(w)) (s += 20), hit++;
    else if (p.restWords.has(w)) (s += 4), hit++;
  }
  const all = hit === qs.length;
  return { s: hit ? s + (all ? 10 : 0) : 0, all };
}

/** Every entry that matches, best first; `all` says whether the best one matched every word. */
export function rank<E extends SearchEntry>(pool: Prepared<E>[], query: string): { hits: { p: Prepared<E>; s: number; all: boolean }[]; all: boolean } {
  const q = norm(query ?? '');
  const qs = words(query ?? '').map(stem);
  const hits = pool
    .map((p) => ({ p, ...score(p, q, qs) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.p.e.name.localeCompare(b.p.e.name));
  return { hits, all: hits.length > 0 && hits[0].all };
}
