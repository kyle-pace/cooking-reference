// The Ingredients section (step 3 of design/IA.md, added 2026-12-06 at Kyle's request: "we
// should have an ingredient index"): one page per ingredient the reference names, by its
// KitchenCatalog id, so the ids match Recipe Aha, Grocery Deals and Henwood. The facts come from
// src/data/ingredient-facts.json, written by `npm run ingredients` (scripts/ingredients.mjs):
// the catalog's own name, other names and store section (kyle-pace/kitchen-catalog is the source
// of truth for what an ingredient is called), the English Wikipedia article, the Wikidata item
// and its one-line description (CC0), and the explorer's credited Commons photo. Everything else
// on an ingredient's page is gathered here
// from the entries that name it: blends by their amounts, ratios by their parts and extras,
// techniques by their `ingredients`. Wikipedia's text is never copied in.
import { cleanDesc } from './intros';
import facts from './ingredient-facts.json';
import articleCheck from './ingredient-article-check.json';
import merged from './ingredient-aliases.json';
import { nameKey } from '../lib/name-key.mjs';
import { alsoCalled as alsoCalledFor } from '../lib/also-called.mjs';
import pairing from './pairings.json';
import { blends, guides, ratios, guideHref, ratioHref } from './foundations';
import { B, wp, type Blend, type Guide, type Ingredient, type Ratio, type Source } from './types';
import type { Photo } from './images';

interface Fact {
  /** The catalog's name, other names and store section. */
  name: string;
  aliases: string[];
  section: string;
  /** 'catalog' when the catalog's own reviewed Wikidata id gave the article, 'explorer' when World cuisine's link did. */
  linked_by: 'catalog' | 'explorer';
  title: string;
  url: string;
  /** The Wikidata item. Left out on the few articles corrected by hand until `npm run ingredients` fills it in. */
  qid?: string;
  desc?: string;
  photo?: Photo;
  /** The explorer's slug, when it has a page (and a place on the globe) for it. */
  explorer?: string;
}
const FACTS = facts as Record<string, Fact>;

export interface IngredientPage {
  id: string;
  name: string;
  fact: Fact;
  blends: Blend[];
  ratios: Ratio[];
  guides: Guide[];
  /** The catalog's other names worth showing ("jeera"; not "ground cumin"): see src/lib/also-called.mjs. */
  alsoCalled: string[];
  /** All the catalog's other names and wordings, for the filter. */
  words: string[];
  /** The names the entries here use for it that aren't the catalog's. */
  saidAs: string[];
  count: number;
}

const plain = (s: string) => s.replace(/, .*| \(.*/, '');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// The grocery list names things in Title Case ("Fennel Seed"); the pages use sentence case, like
// every other name here ("Fennel seed"), keeping the words that are names of places or peoples.
const PROPER = new Set(['Asian', 'Chinese', 'Dijon', 'Shaoxing', 'Sichuan', 'Thai', 'Worcestershire', 'Arborio', 'Indian', 'Japanese', 'Korean', 'Mexican', 'Italian', 'Greek', 'French', 'Spanish', 'Kashmiri', 'Persian', 'Turkish', 'Vietnamese', 'Aleppo', 'Espelette', 'Parmesan', 'Parmigiano', 'Reggiano', 'Pecorino', 'Romano', 'Gruyère', 'Marsala', 'Madeira', 'Tabasco']);
export const sentenceCase = (s: string) =>
  cap(
    s
      .split(' ')
      .map((w, i) => w.split('-').map((part, j) => ((i === 0 && j === 0) || PROPER.has(part) ? part : part.toLowerCase())).join('-'))
      .join(' '),
  );
/** The name inside a sentence: "Find recipes with fennel seed", "with Thai basil". */
export const lowerName = (s: string) => (PROPER.has(s.split(' ')[0]) ? s : s.charAt(0).toLowerCase() + s.slice(1));

function gather(): IngredientPage[] {
  const byId = new Map<string, IngredientPage>();
  const page = (g: Ingredient | undefined) => {
    if (!g?.id) return;
    const fact = FACTS[g.id];
    if (!fact) return;
    let p = byId.get(g.id);
    if (!p) {
      const name = sentenceCase(fact.name);
      const words = fact.aliases.map((a) => a.toLowerCase()).filter((a, i, all) => a !== name.toLowerCase() && all.indexOf(a) === i);
      byId.set(g.id, (p = { id: g.id, name, fact, blends: [], ratios: [], guides: [], alsoCalled: alsoCalledFor(name, words), words, saidAs: [], count: 0 }));
    }
    const said = plain(g.name).toLowerCase();
    if (said !== p.name.toLowerCase() && !p.words.includes(said) && !p.saidAs.includes(said)) p.saidAs.push(said);
    return p;
  };
  for (const b of blends) for (const a of b.amounts) { const p = page(a.ingredient); if (p && !p.blends.includes(b)) p.blends.push(b); }
  for (const r of ratios) {
    for (const part of r.parts) { const p = page(part.ingredient); if (p && !p.ratios.includes(r)) p.ratios.push(r); }
    for (const x of r.extras ?? []) { const p = page(x.ingredient); if (p && !p.ratios.includes(r)) p.ratios.push(r); }
  }
  for (const g of guides) for (const i of g.ingredients ?? []) { const p = page(i); if (p && !p.guides.includes(g)) p.guides.push(g); }
  const out = [...byId.values()];
  for (const p of out) p.count = p.blends.length + p.ratios.length + p.guides.length;
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export const ingredients: IngredientPage[] = gather();
const bySlug = new Map(ingredients.map((p) => [p.id, p]));
export const ingredientHref = (p: Pick<IngredientPage, 'id'>) => `/ingredients/${p.id}/`;
export const ingredientById = (id: string) => bySlug.get(id);
/** Whether its Wikipedia article is about it (Kyle, 2026-12-26: "leave it out if in doubt"): when not, no quote, link, line or photo from it. */
const WRONG_ARTICLE = new Set(articleCheck.wrong);
export const articleFits = (p: Pick<IngredientPage, 'id'>) => !WRONG_ARTICLE.has(p.id);
export const ingredientSources = (p: IngredientPage): Source[] => (articleFits(p) ? [wp(p.fact.title, p.fact.qid)] : []);
export const ingredientDesc = (p: IngredientPage) => (articleFits(p) ? cleanDesc(p.fact.desc) : '');
/** Its place on the globe. */
export const globeHref = (p: IngredientPage) => (p.fact.explorer ? `/globe/app/#ingredient-${p.fact.explorer}` : undefined);
// The globe's ingredients (src/data/explorer.ts) and these pages are one list at /ingredients/.
// The build merges the globe's own duplicates first (scripts/explorer-pages-lib.mjs,
// mergeIngredients): src/data/ingredient-aliases.json maps each merged slug to the one kept, and
// each name key to its slug. A globe ingredient is then shown on the catalog page here that is the
// same ingredient: the page with the same name ("Almonds" and the globe's "Almond"), else the
// page whose facts name it, else the page with its slug as id. Otherwise it gets a page of its
// own at /ingredients/<slug>/. No big data here, so the Worker's /globe/<type>/<slug>/ route can
// use it too.
const MERGED = merged as { aliases: Record<string, string>; keys: Record<string, string>; hidden: string[]; gone: string[]; folded: string[] };
/** The slug a globe ingredient is kept under, after its duplicates are merged. */
export const keptSlug = (slug: string) => MERGED.aliases[slug] ?? slug;
const globeSlugs = new Set(Object.values(MERGED.keys));
const claimed = new Map<string, IngredientPage>();
const claimOf = new Map<IngredientPage, string>();
const claim = (slug: string | undefined, p: IngredientPage) => {
  if (!slug || claimed.has(slug) || claimOf.has(p)) return;
  claimed.set(slug, p);
  claimOf.set(p, slug);
};
for (const p of ingredients) claim(MERGED.keys[nameKey(p.name)], p);
// Several pages can name the same globe item ("Bread flour", "00 pizza flour" and "All-purpose
// flour" all name Wheat flour): the one used most across the reference claims it, so links to
// "wheat flour" land on All-purpose flour, not on whichever comes first A to Z.
for (const p of ingredients.filter((x) => x.fact.explorer).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))) claim(keptSlug(p.fact.explorer!), p);
for (const p of ingredients) if (globeSlugs.has(keptSlug(p.id))) claim(keptSlug(p.id), p);
/** The catalog page that shows this globe ingredient, if one does. */
export const pageForExplorer = (slug: string): IngredientPage | undefined => claimed.get(keptSlug(slug));
/** The globe ingredient a catalog page shows: the one it claimed, else the one its facts name, else its own id. */
export const explorerSlugOf = (p: IngredientPage): string => claimOf.get(p) ?? keptSlug(p.fact.explorer ?? p.id);
const GONE = new Set(MERGED.gone);
/** Where a globe ingredient's page is here: a folded one's is the broader page (Intestine is on Offal). Undefined for one with too little for a page. */
export const explorerIngredientHref = (slug: string): string | undefined => {
  const p = pageForExplorer(slug);
  if (p) return ingredientHref(p);
  return GONE.has(keptSlug(slug)) ? undefined : `/ingredients/${keptSlug(slug)}/`;
};
/** The pages taken down on 2026-12-26, old address to new: a folded ingredient to its broader page, the rest to the dish of that name or the A to Z. */
export const movedIngredients = (isDish: (slug: string) => boolean): [string, string][] =>
  [...MERGED.folded, ...MERGED.gone]
    .filter((s) => !bySlug.has(s))
    .map((s) => [`/ingredients/${s}/`, explorerIngredientHref(s) ?? (isDish(s) ? `/dishes/${s}/` : '/ingredients/')]);
/** Globe items that aren't ingredients ("Charcoal"): their pages stay, off the lists and out of search engines. */
export const notAnIngredient = (slug: string) => MERGED.hidden.includes(keptSlug(slug));
/** The key that says two names are one ingredient. */
export { nameKey };
export const recipesHref = (p: IngredientPage) => `https://recipeaha.com/?with=${encodeURIComponent(p.id)}`;
export { B, guideHref, ratioHref };

// What goes with what (Kyle, 2026-12-06: it belongs here, still counted from Recipe Aha's
// recipes). src/data/pairings.json is written by npm run pairings (scripts/pairings.mjs) from
// Recipe Aha's index with its own scoring; only ingredients with three or more partners are in it.
type Pair = { id: string; name: string; together: number; band: 'strong' | 'good' };
const PAIRS = (pairing as { recipes: number; pairs: Record<string, Pair[]> }).pairs;
/** How many Recipe Aha recipes the pairings were counted from. */
export const pairingRecipes = (pairing as { recipes: number }).recipes;
export const PAIR_BANDS = { strong: 'Goes very well', good: 'Goes well' } as const;
/** What an ingredient goes well with, best first: each partner's page here when it has one,
 *  and a Recipe Aha search for recipes with both. */
export function pairsFor(p: Pick<IngredientPage, 'id'>) {
  return (PAIRS[p.id] || []).map((x) => {
    const page = bySlug.get(x.id);
    const globe = page ? undefined : globePageFor(x.id, x.name);
    return {
      id: x.id,
      name: page ? page.name : sentenceCase(plain(x.name)),
      href: page ? ingredientHref(page) : globe ? explorerIngredientHref(globe) : undefined,
      band: PAIR_BANDS[x.band],
      both: `https://recipeaha.com/?with=${encodeURIComponent(p.id)},${encodeURIComponent(x.id)}`,
    };
  });
}
/** The globe ingredient that is a partner with no catalog page here ("Oyster sauce"): by its name, else its facts' link. */
function globePageFor(id: string, name: string): string | undefined {
  const slug = MERGED.keys[nameKey(plain(name))] ?? (FACTS[id]?.explorer && globeSlugs.has(keptSlug(FACTS[id].explorer!)) ? keptSlug(FACTS[id].explorer!) : undefined);
  return slug && !notAnIngredient(slug) && explorerIngredientHref(slug) ? slug : undefined;
}
/** Whether an ingredient's page here has a "Goes well with" list. */
export const hasPairs = (id: string) => bySlug.has(id) && (PAIRS[id]?.length ?? 0) > 0;

/** Ingredient ids the reference names that have no facts yet: listed by the build so the map in scripts/ingredient-titles.json can grow. */
export function unresolvedIngredientIds(): string[] {
  const ids = new Set<string>();
  const take = (g?: Ingredient) => { if (g?.id && !FACTS[g.id]) ids.add(g.id); };
  for (const b of blends) for (const a of b.amounts) take(a.ingredient);
  for (const r of ratios) { for (const part of r.parts) take(part.ingredient); for (const x of r.extras ?? []) take(x.ingredient); }
  for (const g of guides) for (const i of g.ingredients ?? []) take(i);
  return [...ids].sort();
}
