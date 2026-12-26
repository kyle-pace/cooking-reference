// The opening of a Wikipedia article, for the cuisine and ingredient pages: the intros the world
// cuisine explorer already keeps (Recipe Aha's vendor/explore/data/summaries.json for cuisines,
// food_summaries.json for dishes and ingredients), tidied and cut to a short lead. They are
// Wikipedia's own words, so a page shows one as a marked quotation with its credit and the
// CC BY-SA 4.0 licence (src/components/WikiIntro.astro), never mixed into the reference's text.

/** The longest intro kept, in characters; a longer one is cut at the end of a sentence. */
export const MAX = 900;

// Inside brackets, the pieces a plain-text extract leaves behind when it drops the IPA and audio
// links: "( ,  ; US also  ; Cuminum cyminum)" becomes "(Cuminum cyminum)".
const EMPTY = /^(?:[\s,;:.\-–]*|(?:US|UK|American|British)?\s*(?:also|English)?\s*|listen|pronounced)$/i;

/** Tidy an extract: empty pronunciation brackets dropped, spaces and stray punctuation evened out. */
export function tidy(text) {
  if (typeof text !== 'string') return '';
  let t = text.replace(/\(([^()]*)\)/g, (_, inner) => {
    const parts = inner.split(/[;,]/).map((s) => s.trim());
    // Brackets with nothing missing are left exactly as Wikipedia wrote them.
    if (!parts.some((s) => EMPTY.test(s))) return `(${inner})`;
    const kept = parts.filter((s) => !EMPTY.test(s));
    return kept.length ? `(${kept.join('; ')})` : '';
  });
  t = t
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
  return t;
}

/** Cut to at most `max` characters at the end of a sentence; a single over-long sentence is dropped. */
export function lead(text, max = MAX) {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  // A sentence ends at ". " before a capital letter, which skips most abbreviations ("c. 1500").
  let end = -1;
  for (const m of head.matchAll(/[.!?](?=\s+[A-Z"“(])/g)) end = m.index + 1;
  return end > 0 ? text.slice(0, end) : '';
}

/**
 * The intros for the titles given, keyed by Wikipedia title. A title the explorer has no intro
 * for is logged and left out (the page then shows Wikidata's one line alone). Refuses a thin
 * result, so a bad copy can't strip the pages.
 */
export function collectIntros(titles, sources, { minimum = 300, log = console.warn } = {}) {
  const out = {};
  for (const title of new Set(titles)) {
    const raw = sources.map((s) => s?.[title]).find((t) => typeof t === 'string' && t.trim());
    if (!raw) {
      log(`no intro for ${title}`);
      continue;
    }
    const text = lead(tidy(raw));
    if (text.length < 40) {
      log(`intro for ${title} too short after tidying`);
      continue;
    }
    out[title] = text;
  }
  if (Object.keys(out).length < minimum) throw new Error(`Only ${Object.keys(out).length} intros found (need ${minimum}); nothing written.`);
  return out;
}

// ---- Is the quote about the page's subject? ----
// Wikipedia sends some titles to another article (Torshi to Pickling, Kenyan cuisine to Culture of
// Kenya), and the explorer saved that article's opening. Quoting it would be quoting the wrong
// thing, so these checks say when to leave the quote off (2026-12-12).

/** The first sentence of a text. */
export const firstSentence = (t) => {
  const m = /[.!?](?=\s+[A-Z"“(])/.exec(t ?? '');
  return m ? t.slice(0, m.index + 1) : (t ?? '');
};
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const GENERIC = new Set(['the', 'as', 'of', 'and', 'in', 'with', 'de', 'di', 'la', 'le', 'al', 'alla', 'du', 'des', 'food', 'dish', 'cuisine', 'style']);
const stem = (w) => {
  const s = w.replace(/ies?$|y$/, 'i').replace(/(?:ves?|f)$/, '').replace(/s$/, '');
  return s.length > 6 ? s.slice(0, -2) : s;
};
const wordsOf = (t) => fold(t).split(/[^a-z0-9]+/).filter(Boolean);
// "Cutlet … refers to:" and "Red bean … may refer to:" are lists of articles, not an article.
const POINTER = /\brefers? to:|^this is a list of|^this article (?:provides|is) a list/i;

/**
 * Whether an article's opening is about the thing a page names: every word of the name (brackets
 * and words like "food" aside) is a word of the first sentence, singular or plural, so "Refined
 * flour" isn't answered by "Flour is a powder…" nor "Makizushi" by "Sushi is…". A name written
 * as one word matches two ("Vangibath", "Vangi Bath"). Kyle, 2026-12-26: "leave it out if in
 * doubt", so a right article that opens with another name ("Solanum melongena is…" for Eggplant)
 * has to be let through by hand (`introRight` in the name lists), and one that shares the word
 * but not the meaning (Kidney, Rib) is stopped by hand (`introWrong`).
 */
export function introIsAbout(name, intro) {
  if (typeof intro !== 'string' || !intro || POINTER.test(intro)) return false;
  // Architecture, a town, a person: the bracket says which article was picked.
  if (/\((?:architecture|disambiguation|surname|company|band|film)\)/i.test(String(name))) return false;
  const words = wordsOf(String(name).replace(/\s*\(.*?\)/g, '').replace(/['’]s\b/g, '')).filter((w) => !GENERIC.has(w));
  if (!words.length) return true;
  const first = wordsOf(firstSentence(intro));
  if (words.every((w) => first.some((f) => stem(f).startsWith(stem(w))))) return true;
  const whole = words.join('');
  return whole.length >= 6 && first.some((_, i) => [1, 2, 3].some((n) => first.slice(i, i + n).join('') === whole));
}

const FOOD = /\b(cuisines?|culinary|cook(?:ing|ery|ed|s)?|foods?|foodways|dish(?:es)?|eat(?:s|ing|en)?|recipes?|gastronom\w*|diet\w*|meals?|ingredients?|beverages?|drinks?|vegetarian\w*|dinners?|fasting|meat|pork|bread|rice|spic\w+|vegetables?)\b/gi;

/**
 * Whether a cuisine's intro is about food: its first sentence says so. "The culture of Chicago is
 * known for… performing arts" doesn't, nor does "South Korea is a country in East Asia".
 */
export function introIsAboutFood(intro) {
  if (typeof intro !== 'string' || !intro || POINTER.test(intro)) return false;
  return new RegExp(FOOD.source, 'i').test(firstSentence(intro));
}
