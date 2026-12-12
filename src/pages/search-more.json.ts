// The home page's search box also finds cuisines, ingredients and dishes (2026-12-08: in a mock
// test of the site, "japanese", "fennel" and "pad thai" found none of the pages that answer
// them). There are a few thousand, so they come in their own, compact file, fetched beside
// /search.json on the first keystroke: each row is [address, name, short line, other names, other words].
// src/scripts/home-search.ts turns the rows back into entries. The MCP server doesn't search
// these yet.
import type { APIRoute } from 'astro';
import { cuisines, cuisineHref } from '../data/cuisines';
import { cleanDesc } from '../data/intros';
import { ingredients, ingredientHref, ingredientDesc, explorerIngredientHref } from '../data/ingredients';
import { listedDishes, dishHref, listedIngredients, plainName } from '../data/explorer';

type Row = [url: string, name: string, line: string, also?: string[], text?: string];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const short = (s: string) => (s.length > 100 ? s.slice(0, s.lastIndexOf(' ', 98)) + '…' : s);
const noCuisine = (s: string) => s.replace(/ cuisine$/i, '');
const row = (url: string, name: string, line: string, also: string[] = [], text = ''): Row =>
  text ? [url, name, line, also, text] : also.length ? [url, name, line, also] : [url, name, line];

const cuisineRows = cuisines.map((c) => {
  const plain = noCuisine(c.name);
  return row(cuisineHref(c), c.name, short(cap(cleanDesc(c.desc) || c.group)), plain !== c.name ? [plain, `${plain} food`, `${plain} cooking`] : []);
});

const ingredientRows = [
  ...ingredients.map((p) => row(ingredientHref(p), p.name, short(cap(ingredientDesc(p) || '')), [...p.alsoCalled, ...p.saidAs])),
  ...listedIngredients.map((p) => {
    const where = (p.cooked ?? []).slice(0, 2).map(([c]) => noCuisine(c));
    return row(explorerIngredientHref(p.slug), plainName(p.name), where.length ? `Cooked in ${list(where)} cooking.` : '', p.alsoNames ?? []);
  }),
];

const dishRows = listedDishes.map((d) => {
  const from = (d.from ?? [])[0]?.[0];
  const made = (d.ingredients ?? []).slice(0, 3).map(([n]) => plainName(n).toLowerCase());
  const line = [from ? `${noCuisine(from)}.` : '', made.length ? `Made with ${list(made)}.` : ''].filter(Boolean).join(' ');
  // The cuisine goes in as a word to match, so "thai noodles" finds Thai noodle dishes.
  return row(dishHref(d.slug), plainName(d.name), line, [], from ? noCuisine(from) : '');
});

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ cuisine: cuisineRows, ingredient: ingredientRows, dish: dishRows }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  });
