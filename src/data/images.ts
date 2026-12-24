// Photos for the pages: freely licensed Wikimedia Commons files the world cuisine explorer
// picked and credited, kept in the globe's image bucket and served at /globe/img/... (since
// 2026-12-06; Recipe Aha's route before), so pages never load them from Wikimedia directly. `npm run images`
// writes src/data/images.json from the explorer's data (scripts/images.mjs): cuisines by slug,
// dishes and ingredients by Wikidata id. Every photo carries its author, licence and file page,
// shown under it by Photo.astro as the licences ask.
import data from './images.json';
import type { Source } from './types';

export interface Photo {
  /** The path under the image route: "thumb/1/11/Rijsttafel.jpg/500px-Rijsttafel.jpg". */
  path: string;
  w: number;
  h: number;
  /** The author as Commons credits them. */
  by: string;
  /** "CC BY-SA 4.0", "CC0", "Public domain". */
  lic: string;
  licUrl?: string;
  /** The file's page on Commons. */
  page: string;
  /** What's pictured, when the explorer noted it ("rijsttafel"). */
  of?: string;
}

/** The globe's image route (src/pages/globe/img/): the explorer's photos, fetched from Wikimedia once and kept. */
export const IMAGE_HOST = '/globe/img/';
export const photoSrc = (p: Photo) => IMAGE_HOST + p.path;

/**
 * The small size of a photo, for a row in a list: Wikimedia's 250 px step in place of the stored
 * 500 (the image route takes any listed photo at this size too, and falls back to the 500). A
 * photo kept at its original size has no smaller one.
 */
export const thumbSrc = (p: Photo) => IMAGE_HOST + p.path.replace(/\/500px-([^/]+)$/, '/250px-$1');

const cuisinePhotos = data.cuisines as Record<string, Photo>;
const itemPhotos = data.items as Record<string, Photo>;

export const cuisinePhoto = (slug: string): Photo | undefined => cuisinePhotos[slug];

/**
 * A photo for a ratio or blend: the one for its first source's Wikidata item, so the picture
 * is of the thing the page is about (pizza on the pizza dough page), never a loosely related one.
 */
export const photoFor = (sources?: Source[]): Photo | undefined => {
  const q = sources?.[0]?.wikidata;
  return q ? itemPhotos[q] : undefined;
};

/** The photo the globe picked for a dish or ingredient, by its Wikidata id. */
export const itemPhoto = (qid?: string): Photo | undefined => (qid ? itemPhotos[qid] : undefined);

/** "CC BY-SA 3.0", "CC0" or "Public domain", the way a credit line names a licence. */
export const licenceName = (p: Photo) => (/^cc0/i.test(p.lic) ? 'CC0' : /^(pd|public domain)/i.test(p.lic) ? 'Public domain' : p.lic);
