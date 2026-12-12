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
  /** Added to a match's score: the home box gives the thousands of cuisines, ingredients and
   * dishes a little less than the reference's own entries, so a tie goes to the guide. */
  weight?: number;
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

// Words that say nothing about which page is wanted. "Cook" and "make" are here because nearly
// everything is cooked or made: "how to cook rice" is about rice, and left in they matched every
// "Puerto Rican cooking" and "Clay pot cooking" ahead of Rice and water.
const STOP = new Set([
  'a', 'an', 'the', 'to', 'how', 'do', 'does', 'i', 'you', 'your', 'it', 'of', 'and', 'or', 'for', 'what', 'is', 'in', 'on', 'my', 'with', 'about', 'can', 'should',
  'make', 'makes', 'making', 'made', 'cook', 'cooks', 'cooking', 'cooked', 'best', 'way',
]);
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

/** Whether two words are one typed letter apart: one added, dropped or changed ("garm", "garam"). */
export function oneOff(a: string, b: string): boolean {
  if (a === b) return false;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

/** Whether a mistyped word is close enough to a name's word to count. One letter added, dropped
 * or changed, but for short words ("cook", "rice") never a letter added or dropped at the end:
 * that makes a different word ("cooky" from "cookies" is not "cook"), and the stems already
 * catch plurals. */
export function typo(w: string, n: string): boolean {
  if (w.length < 4 || n.length < 4 || !oneOff(w, n)) return false;
  const [short, long] = w.length <= n.length ? [w, n] : [n, w];
  return !(short.length <= 4 && short.length < long.length && long.startsWith(short));
}

/** A half-typed or slightly mistyped word still finds the name: "bra" finds Braising while the
 * word is being typed, and "garm masala" finds Garam masala. Only for words of three letters or
 * more, and only against names, so it never outranks a whole-word match. The half-typed match
 * uses the word as typed, not its stem, so "rice" (stem "ric") doesn't find "Rican". */
function near(w: string, raw: string, set: Set<string>): boolean {
  if (w.length < 3) return false;
  for (const n of set) {
    if (n.startsWith(raw)) return true;
    if (typo(w, n)) return true;
  }
  return false;
}

/** `raw` is the query's words as typed, before stemming, in the same order as `qs`. */
export function score(p: Prepared, q: string, qs: string[], raw: string[] = qs): { s: number; all: boolean } {
  let s = 0;
  if (!q) return { s: 0, all: false };
  if (p.name === q || p.e.slug === q.replace(/ /g, '-') || p.also.includes(q)) s += 100;
  else if (p.name.includes(q) || p.also.some((a) => a.includes(q))) s += 40;
  // Only common words ("cooking"): match the name as typed, or nothing.
  if (!qs.length) return { s: s ? s + (p.e.weight ?? 0) : 0, all: s > 0 };
  let hit = 0;
  qs.forEach((w, i) => {
    const r = raw[i] ?? w;
    if (p.nameWords.has(w)) (s += 30), hit++;
    else if (p.alsoWords.has(w)) (s += 20), hit++;
    else if (p.restWords.has(w)) (s += 4), hit++;
    else if (near(w, r, p.nameWords)) (s += 18), hit++;
    else if (near(w, r, p.alsoWords)) (s += 10), hit++;
  });
  const all = hit === qs.length;
  return { s: hit ? Math.max(1, s + (all ? 10 : 0) + (p.e.weight ?? 0)) : 0, all };
}

/** Every entry that matches, best first; `all` says whether the best one matched every word. */
export function rank<E extends SearchEntry>(pool: Prepared<E>[], query: string): { hits: { p: Prepared<E>; s: number; all: boolean }[]; all: boolean } {
  const q = norm(query ?? '');
  const raw = words(query ?? '');
  const qs = raw.map(stem);
  const hits = pool
    .map((p) => ({ p, ...score(p, q, qs, raw) }))
    .filter((x) => x.s > 0)
    // A tie goes to the shorter name, the one most nearly what was asked: "cook rice" finds
    // Rice and water before "A Korean meal: rice, soup and banchan".
    .sort((a, b) => b.s - a.s || a.p.nameWords.size - b.p.nameWords.size || a.p.e.name.localeCompare(b.p.e.name));
  return { hits, all: hits.length > 0 && hits[0].all };
}
