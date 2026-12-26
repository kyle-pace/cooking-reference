// /globe/<type>/<slug>/: the explorer's "Copy link" address for one of its pages (a cuisine, dish
// or ingredient). Cuisines, dishes and ingredients go to their pages here (/cuisines/<slug>/,
// /dishes/<slug>/, /ingredients/...: since 2026-12-06 every dish and ingredient has one); a cuisine
// with no page here, a site or a book opens in the globe's page browser. A 302.
import type { APIRoute } from 'astro';
import { cuisineBySlug, cuisineHref } from '../../../data/cuisines';
import { explorerIngredientHref } from '../../../data/ingredients';
import aliasData from '../../../data/ingredient-aliases.json';

const DISH_ALIASES = (aliasData as { dishAliases?: Record<string, string> }).dishAliases ?? {};

export const prerender = false;

const TYPES = new Set(['cuisine', 'dish', 'ingredient', 'site', 'book']);
const SLUG = /^[a-z0-9][a-z0-9-]*$/;

/** Where an explorer page's address goes: one of our pages, or the page browser. */
export function targetFor(type: string, slug: string): string | undefined {
  if (!TYPES.has(type) || !SLUG.test(slug)) return undefined;
  const cuisine = type === 'cuisine' ? cuisineBySlug(slug) : undefined;
  if (cuisine) return cuisineHref(cuisine);
  if (type === 'dish') return `/dishes/${DISH_ALIASES[slug] ?? slug}/`;
  if (type === 'ingredient') return explorerIngredientHref(slug) ?? '/ingredients/';
  return `/globe/app/web.html#/${type}/${slug}`;
}

export const GET: APIRoute = ({ params }) => {
  const to = targetFor(params.type ?? '', params.slug ?? '');
  if (!to) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return new Response(null, { status: 302, headers: { location: to, 'cache-control': 'public, max-age=3600' } });
};
