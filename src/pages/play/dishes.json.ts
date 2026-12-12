// /play/dishes.json: the dish pool both games on /play/ read. It is the globe's Dish drop pool
// (vendor/explore/data/drop.json, built weekly in kyle-pace/world-cuisines by
// scripts/build_drop.mjs: dishes with a Commons photo and exactly one national or regional
// cuisine), pointed at the pages here: each dish at its /dishes/ page, each cuisine at its
// /cuisines/ page (or the globe's address when there's no page), with the cuisine's family so
// Name the cuisine never offers a parent as a wrong answer. Built once, at build time.
import type { APIRoute } from 'astro';
import drop from '../../../vendor/explore/data/drop.json';
import { cuisineBySlug, cuisineById, cuisineHref } from '../../data/cuisines';
import { dishes as dishPages, dishHref } from '../../data/explorer';
import type { PlayCuisine, PlayDish, PlayPool } from '../../lib/play';

export const prerender = true;

type DropDish = {
  n: string;
  ref: string;
  img: PlayDish['img'];
  c: string;
  cref: string;
  kind: string;
  iso: string;
  loc: [number, number];
  sum?: string;
};

const slugOf = (ref: string) => ref.split('/')[1] ?? '';

export function buildPool(): PlayPool {
  const source = drop as unknown as { places: PlayPool['places']; dishes: DropDish[] };
  const pages = new Map(dishPages.map((p) => [p.slug, p]));
  const cuisines: Record<string, PlayCuisine> = {};
  const dishes: PlayDish[] = [];
  for (const d of source.dishes) {
    if (d.kind !== 'national' && d.kind !== 'regional') continue;
    if (!d.img?.p || !source.places[d.iso]) continue;
    const slug = slugOf(d.ref);
    const cslug = slugOf(d.cref);
    if (!slug || !cslug) continue;
    if (!cuisines[cslug]) {
      const c = cuisineBySlug(cslug);
      const fam = c ? [...c.parents, ...c.children].map((id) => cuisineById(id)?.slug).filter((s): s is string => !!s) : [];
      cuisines[cslug] = { name: c?.name ?? d.c, href: c ? cuisineHref(c) : `/globe/cuisine/${cslug}/`, iso: d.iso, fam };
    }
    const page = pages.get(slug);
    // Not a dish (a restaurant, a house): not in the games.
    if (page?.hidden) continue;
    const wiki = page?.wiki?.url;
    dishes.push({
      n: d.n.replace(/\s*\(.*?\)/g, '').trim() || d.n,
      href: page ? dishHref(slug) : `/globe/dish/${slug}/`,
      img: d.img,
      c: cslug,
      kind: d.kind,
      iso: d.iso,
      loc: d.loc,
      // The quoted sentence only shows with its source
      // and only when the page's own quote is about the dish (a redirected title brings another article's)
      ...(d.sum && wiki && page?.intro ? { sum: d.sum, wiki } : {}),
    });
  }
  if (dishes.length < 300) throw new Error(`Only ${dishes.length} dishes for the games; the globe's drop.json looks thin.`);
  return { places: source.places, cuisines, dishes };
}

export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildPool()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
