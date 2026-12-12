// The games on /play/ (Dish drop and Name the cuisine): the parts that aren't drawing, shared by
// both games' scripts and tested by scripts/play.test.mjs. Dish drop started as a prototype in
// kyle-pace/world-cuisines (drop.html, 2026-11-10); it moved here with the globe, and Kyle asked
// on 2026-12-06 to bring it back alongside a multiple-choice "Name the cuisine".
//
// No imports, so the browser scripts and Node's test runner can both load it.

/** One dish in a game's pool (/play/dishes.json, src/pages/play/dishes.json.ts). */
export interface PlayDish {
  /** Name */
  n: string;
  /** The dish's page here, or the globe's address for it */
  href: string;
  img: { p: string; w: number; h: number; by: string; lic: string; page: string };
  /** The cuisine it's from: its slug in `cuisines` */
  c: string;
  kind: 'national' | 'regional';
  /** Its country (ISO 3166 alpha-3) and the cuisine's spot on the map */
  iso: string;
  loc: [number, number];
  /** The opening of Wikipedia's article, quoted, and where it's from */
  sum?: string;
  wiki?: string;
}

export interface PlayCuisine {
  name: string;
  href: string;
  iso: string;
  /** Cuisines that are this one's parents or children, never offered as a wrong answer */
  fam: string[];
}

export interface PlayPool {
  places: Record<string, { n: string; loc: [number, number] }>;
  cuisines: Record<string, PlayCuisine>;
  dishes: PlayDish[];
}

export const ROUNDS = 5;

/** The local day, counted from a game's first day (No. 1). */
export function dayNumber(first: Date, today = new Date()): number {
  const a = new Date(first);
  a.setHours(0, 0, 0, 0);
  const b = new Date(today);
  b.setHours(0, 0, 0, 0);
  return Math.round((b.getTime() - a.getTime()) / 864e5) + 1;
}

/** A seeded random number generator (mulberry32), so a day's dishes are the same for everyone. */
export function rng(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Five dishes from five different countries, so a country with many dishes doesn't crowd out the rest. */
export function pickDishes(dishes: PlayDish[], rand: () => number, rounds = ROUNDS): PlayDish[] {
  const byIso = new Map<string, PlayDish[]>();
  for (const d of dishes) {
    if (!byIso.has(d.iso)) byIso.set(d.iso, []);
    byIso.get(d.iso)!.push(d);
  }
  return shuffle([...byIso.keys()].sort(), rand)
    .slice(0, rounds)
    .map((iso) => {
      const list = byIso.get(iso)!;
      return list[Math.floor(rand() * list.length)];
    });
}

// --- Dish drop: points by distance ------------------------------------------------------

export const FULL = 5000;
export const HINT_CAP = 2500;

const rad = (x: number) => (x * Math.PI) / 180;
/** Great-circle distance in km. */
export function km([la1, lo1]: [number, number], [la2, lo2]: [number, number]): number {
  const a = Math.sin(rad(la2 - la1) / 2) ** 2 + Math.cos(rad(la1)) * Math.cos(rad(la2)) * Math.sin(rad(lo2 - lo1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
}

/**
 * Points fall off with distance: about 2,900 at 1,000 km, under 1,000 at 3,000 km. The right
 * country is worth full marks for a national dish and at least 4,000 for a regional one
 * (Sichuan, Oaxacan), whose exact spot inside the country is harder. Showing the name caps it.
 */
export function dropScore(dish: Pick<PlayDish, 'loc' | 'iso' | 'kind'>, guess: { loc: [number, number]; iso: string | null }, hinted = false) {
  const d = km(guess.loc, dish.loc);
  let s = Math.round(FULL * Math.exp(-d / 1800));
  if (guess.iso && guess.iso === dish.iso) s = dish.kind === 'national' ? FULL : Math.max(s, 4000);
  if (d < 100) s = FULL;
  return { d, s: hinted ? Math.min(s, HINT_CAP) : s };
}

/** A square for the shared result, by points (the score is always written out beside it). */
export const dropSquare = (s: number) => (s >= 4500 ? '🟩' : s >= 3000 ? '🟨' : s >= 1500 ? '🟧' : '🟥');

// --- Name the cuisine: four choices -------------------------------------------------------

/**
 * The right cuisine and three wrong ones, shuffled. One wrong answer is a near neighbour (one
 * of the six closest countries' cuisines), so it takes more than a guess at the continent; the
 * other two come from anywhere. The wrong answers are from three different countries, never the
 * dish's own, and never the right one's parent or child (Italian for a Roman dish would also be
 * right).
 */
export function choicesFor(dish: PlayDish, pool: Pick<PlayPool, 'cuisines' | 'places'>, rand: () => number, count = 4): string[] {
  const fam = new Set([dish.c, ...(pool.cuisines[dish.c]?.fam ?? [])]);
  const others = Object.entries(pool.cuisines).filter(([slug, c]) => !fam.has(slug) && c.iso !== dish.iso && !c.fam.includes(dish.c));
  const far = (iso: string) => {
    const p = pool.places[iso];
    return p ? km(dish.loc, p.loc) : Infinity;
  };
  const near = [...new Set(others.map(([, c]) => c.iso))]
    .filter((iso) => Number.isFinite(far(iso)))
    .sort((a, b) => far(a) - far(b))
    .slice(0, 6);
  const picked: string[] = [];
  const isos = new Set<string>();
  const take = ([slug, c]: [string, PlayCuisine]) => {
    if (picked.length >= count - 1 || isos.has(c.iso)) return;
    picked.push(slug);
    isos.add(c.iso);
  };
  if (near.length) {
    const iso = near[Math.floor(rand() * near.length)];
    const there = others.filter(([, c]) => c.iso === iso);
    take(there[Math.floor(rand() * there.length)]);
  }
  for (const e of shuffle(others, rand)) take(e);
  if (picked.length < count - 1) throw new Error(`Only ${picked.length} wrong answers for ${dish.n}.`);
  return shuffle([dish.c, ...picked], rand);
}

// --- Typing a country in Dish drop ------------------------------------------------------------

/** Names people type for a country that the map's own short names don't match. */
const ALSO_CALLED: Record<string, string> = {
  usa: 'USA', us: 'USA', 'u.s.': 'USA', 'u.s.a.': 'USA', 'united states': 'USA', america: 'USA', 'the united states': 'USA',
  uk: 'GBR', 'u.k.': 'GBR', britain: 'GBR', 'great britain': 'GBR', england: 'GBR', scotland: 'GBR', wales: 'GBR', 'northern ireland': 'GBR',
  korea: 'KOR', 'south korea': 'KOR', 'republic of korea': 'KOR', 'north korea': 'PRK',
  'russian federation': 'RUS', 'czech republic': 'CZE', 'ivory coast': 'CIV', "cote d'ivoire": 'CIV',
  uae: 'ARE', emirates: 'ARE', holland: 'NLD', 'the netherlands': 'NLD', burma: 'MMR', persia: 'IRN',
  'east timor': 'TLS', 'cape verde': 'CPV', swaziland: 'SWZ', eswatini: 'SWZ', macedonia: 'MKD', turkiye: 'TUR',
  'democratic republic of the congo': 'COD', 'dr congo': 'COD', drc: 'COD', 'republic of the congo': 'COG',
  'dominican republic': 'DOM', 'central african republic': 'CAF', 'bosnia and herzegovina': 'BIH', bosnia: 'BIH',
  'trinidad': 'TTO', 'antigua and barbuda': 'ATG', 'saint kitts and nevis': 'KNA', 'st kitts and nevis': 'KNA',
  'saint vincent and the grenadines': 'VCT', 'st vincent and the grenadines': 'VCT', 'st lucia': 'LCA',
  'equatorial guinea': 'GNQ', 'south sudan': 'SSD', 'western sahara': 'ESH', 'french polynesia': 'PYF',
  'solomon islands': 'SLB', 'marshall islands': 'MHL', 'cook islands': 'COK', 'faroe islands': 'FRO', 'faroe': 'FRO',
  'cayman islands': 'CYM', 'falkland islands': 'FLK', 'sao tome and principe': 'STP', 'vatican city': 'VAT',
  'hong kong': 'CHN', macau: 'CHN', 'viet nam': 'VNM', 'lao pdr': 'LAO',
};

/** A typed country name made plain: lower case, no accents, curly quotes straightened, no "St." dot. */
export const countryKey = (s: string) =>
  s.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ');

/** A lookup from what someone types to a country code: the map's own names, then the common ones. */
export function countryNames(places: Record<string, { n: string }>): Map<string, string> {
  const names = new Map(Object.entries(places).map(([iso, p]) => [countryKey(p.n), iso]));
  for (const [name, iso] of Object.entries(ALSO_CALLED)) if (places[iso] && !names.has(countryKey(name))) names.set(countryKey(name), iso);
  return names;
}
