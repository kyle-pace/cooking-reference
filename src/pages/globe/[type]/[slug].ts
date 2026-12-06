// /globe/<type>/<slug>/: the explorer's "Copy link" address for one of its pages (a cuisine, dish
// or ingredient). The reference's own page wins where there is one (/cuisines/<slug>/, or the
// ingredient page whose explorer page this is); anything else opens the explorer's page in its
// page browser. A 302, since a dish or ingredient may get a page of its own here later.
import type { APIRoute } from 'astro';
import { cuisineBySlug, cuisineHref } from '../../../data/cuisines';
import { ingredients, ingredientHref } from '../../../data/ingredients';

export const prerender = false;

const TYPES = new Set(['cuisine', 'dish', 'ingredient', 'site', 'book']);
const SLUG = /^[a-z0-9][a-z0-9-]*$/;
const byExplorer = new Map(ingredients.filter((p) => p.fact.explorer).map((p) => [p.fact.explorer as string, p]));

/** Where an explorer page's address goes: one of our pages, or the page browser. */
export function targetFor(type: string, slug: string): string | undefined {
  if (!TYPES.has(type) || !SLUG.test(slug)) return undefined;
  const cuisine = type === 'cuisine' ? cuisineBySlug(slug) : undefined;
  if (cuisine) return cuisineHref(cuisine);
  const ingredient = type === 'ingredient' ? byExplorer.get(slug) : undefined;
  if (ingredient) return ingredientHref(ingredient);
  return `/globe/app/web.html#/${type}/${slug}`;
}

export const GET: APIRoute = ({ params }) => {
  const to = targetFor(params.type ?? '', params.slug ?? '');
  if (!to) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return new Response(null, { status: 302, headers: { location: to, 'cache-control': 'public, max-age=3600' } });
};
