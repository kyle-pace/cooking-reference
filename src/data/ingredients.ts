// The ingredient index: a page for every ingredient the reference names in two or more entries
// (a ratio, a blend or a technique), by its KitchenCatalog id, the id every entry already uses.
// What the reference itself says comes from those entries. What it is comes from
// src/data/ingredients.json (`npm run ingredients`, scripts/ingredients.mjs): the catalog's name
// and aisle, and from the world cuisine explorer (Kyle's own, on Recipe Aha) its Wikipedia article
// and the cuisines whose dishes on the globe use it. "What goes with it" links Recipe Aha's
// ingredient page when it has one (src/lib/findish.ts).
import facts from './ingredients.json';
import { ratios, blends, guides, guideHref, ratioHref, B, type Ingredient, type Source } from './foundations';
import { cuisineBySlug, type Cuisine } from './cuisines';
import { onFindish, findishPairs } from '../lib/findish';

interface Fact {
  name: string;
  aisle: string;
  parent?: string;
  article?: { title: string; url: string };
  cuisines?: [string, number][];
  dishes?: number;
  cuisineCount?: number;
  explore?: string;
  /** The broader thing the article is about, when it isn't this one (scripts/ingredients-lib.mjs). */
  articleFor?: string;
}
const FACTS = facts as Record<string, Fact>;

/** An entry that uses the ingredient, with what it's called there ("ground cumin"). */
export interface Use {
  kind: 'ratio' | 'blend' | 'technique';
  name: string;
  href: string;
  summary: string;
  as: string;
}

export interface IngredientPage {
  id: string;
  name: string;
  aisle: string;
  /** What the entries call it, most used first, when that differs from the name. */
  calledHere: string[];
  uses: Use[];
  /** The Wikipedia article (its own, or its catalog parent's). */
  article?: Fact['article'];
  /** What the article is about, when it's a broader thing ("Ginger" for ground ginger). */
  articleOf?: string;
  /** Cuisines here whose dishes on the globe use it, with how many. */
  cuisines: { cuisine: Cuisine; dishes: number }[];
  dishes?: number;
  cuisineCount?: number;
  /** Its page in the explorer on Recipe Aha. */
  explore?: string;
  /** Recipe Aha's "Goes well with", when Recipe Aha has a page for it. */
  pairs?: string;
}

/** The fewest entries that earn an ingredient its own page. */
export const MIN_USES = 2;

const found = new Map<string, { names: Map<string, number>; uses: Use[] }>();
function add(ing: Ingredient | undefined, use: Omit<Use, 'as'>) {
  if (!ing?.id) return;
  const e = found.get(ing.id) ?? { names: new Map(), uses: [] };
  const as = ing.name.trim();
  e.names.set(as.toLowerCase(), (e.names.get(as.toLowerCase()) ?? 0) + 1);
  if (!e.uses.some((u) => u.href === use.href)) e.uses.push({ ...use, as });
  found.set(ing.id, e);
}
for (const r of ratios) {
  const use = { kind: 'ratio' as const, name: r.name, href: ratioHref(r), summary: r.summary };
  for (const p of r.parts) add(p.ingredient, use);
  for (const x of r.extras ?? []) add(x.ingredient, use);
}
for (const b of blends) for (const a of b.amounts) add(a.ingredient, { kind: 'blend', name: b.name, href: B + b.slug + '/', summary: b.summary });
for (const g of guides) for (const i of g.ingredients ?? []) add(i, { kind: 'technique', name: g.name, href: guideHref(g), summary: g.summary });

const ORDER = { technique: 0, ratio: 1, blend: 2 };
const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// The catalog writes some names in title case ("Green Onion"); the reference writes sentence case,
// keeping words that name a place or people ("Thai chilies", "Sichuan peppercorns").
const PROPER = /^(thai|sichuan|szechuan|korean|chinese|japanese|indian|mexican|italian|greek|french|spanish|turkish|aleppo|kashmiri|parmigiano|reggiano|dijon|worcestershire|shaoxing|maldon|scotch|english|persian|vietnamese|madras|kosher)$/i;
const sentenceCase = (s: string) =>
  s
    .split(' ')
    .map((w, n) => (n === 0 ? sentence(w).replace(/-[A-Z]/g, (m) => m.toLowerCase()) : PROPER.test(w) ? sentence(w.toLowerCase()) : /^[A-Z][a-z]/.test(w) ? w.toLowerCase() : w))
    .join(' ');

export const ingredients: IngredientPage[] = [...found]
  .filter(([, e]) => e.uses.length >= MIN_USES)
  .map(([id, e]) => {
    const f = FACTS[id];
    // An id the catalog copy doesn't know yet still gets a page, named as the entries name it.
    const called = [...e.names].sort((a, b) => b[1] - a[1]).map(([n]) => n);
    const name = sentenceCase(f?.name ?? called[0]);
    const parent = f?.parent ? FACTS[f.parent] : undefined;
    const article = f?.article ?? parent?.article;
    const own = f?.cuisines ? f : f?.article ? undefined : parent;
    return {
      id,
      name,
      aisle: f?.aisle || 'Other',
      calledHere: called.filter((n) => n !== name.toLowerCase()),
      uses: e.uses.sort((a, b) => ORDER[a.kind] - ORDER[b.kind] || a.name.localeCompare(b.name)),
      ...(article ? { article } : {}),
      ...(f?.articleFor ? { articleOf: f.articleFor } : article && !f?.article && parent ? { articleOf: parent.name } : {}),
      cuisines: (own?.cuisines ?? []).flatMap(([slug, dishes]) => {
        const cuisine = cuisineBySlug(slug);
        return cuisine ? [{ cuisine, dishes }] : [];
      }),
      ...(own?.dishes ? { dishes: own.dishes, cuisineCount: own.cuisineCount } : {}),
      ...(own?.explore ? { explore: `https://recipeaha.com/explore/${own.explore}/` } : {}),
      ...(onFindish([{ id, name }]).length ? { pairs: findishPairs(id) } : {}),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const ingredientHref = (i: Pick<IngredientPage, 'id'>) => `/ingredients/${i.id}/`;
const byId = new Map(ingredients.map((i) => [i.id, i]));
export const ingredientById = (id: string) => byId.get(id);

/** The aisles, in the catalog's own order, each with its ingredients. */
const AISLES = ['Produce', 'Meat', 'Seafood', 'Dairy & eggs', 'Bakery', 'Frozen', 'Pantry', 'Spices', 'International', 'Snacks & drinks', 'Prepared foods', 'Other'];
export const aisles = [...new Set([...AISLES, ...ingredients.map((i) => i.aisle)])]
  .map((name) => ({ name, items: ingredients.filter((i) => i.aisle === name) }))
  .filter((a) => a.items.length > 0);

/** "In 3 blends, 2 ratios and a technique." */
export function usedIn(i: Pick<IngredientPage, 'uses'>) {
  const n = (k: Use['kind']) => i.uses.filter((u) => u.kind === k).length;
  const words = (['technique', 'ratio', 'blend'] as const)
    .map((k) => [k, n(k)] as const)
    .filter(([, c]) => c > 0)
    .map(([k, c]) => (c === 1 ? `a ${k === 'blend' ? 'blend or sauce' : k}` : `${c} ${k === 'blend' ? 'blends and sauces' : k + 's'}`));
  const list = words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words[0];
  return `In ${list}.`;
}

/** The ingredient's Wikipedia article as a source (no Wikidata item yet: the explorer has none for ingredients). */
export const ingredientSources = (i: IngredientPage): Source[] => (i.article ? [{ title: i.article.title, url: i.article.url }] : []);
