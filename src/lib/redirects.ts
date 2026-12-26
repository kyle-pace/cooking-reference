// /_redirects, read by Cloudflare: the ingredient pages taken down on 2026-12-26 go to the broader
// page that covers them (Intestine to Offal), the dish of that name or the Ingredients list, so an
// old link still lands somewhere useful. Added as a route in astro.config.mjs, since Astro skips
// page files whose names start with an underscore.
import type { APIRoute } from 'astro';
import { movedIngredients } from '../data/ingredients';
import { listedDishes } from '../data/explorer';

export const prerender = true;

export const GET: APIRoute = () => {
  const dishes = new Set(listedDishes.map((d) => d.slug));
  // Both spellings of the address: Cloudflare matches a rule exactly.
  const lines = movedIngredients((s) => dishes.has(s)).flatMap(([from, to]) => [`${from} ${to} 301`, `${from.slice(0, -1)} ${to} 301`]);
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
