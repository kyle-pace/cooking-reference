// The reference's sections, in the order the header and the home page list them. Coffee and
// Fermentation are groups inside Techniques (their own index pages stay at /coffee/ and
// /fermentation/), and the meal guides sit under Cuisines (their index stays at /meals/). Ingredients (step 3 of design/IA.md) joined on 2026-12-06,
// Core recipes (a dish as a ratio, with swaps and versions from other cuisines) on 2026-12-23,
// Charts (cooking times, temperatures and conversions on one page) on 2026-12-12.
export const SECTIONS = [
  { key: 'core', name: 'Core recipes', href: '/core/' },
  { key: 'techniques', name: 'Techniques', href: '/techniques/' },
  { key: 'cuisines', name: 'Cuisines', href: '/cuisines/' },
  { key: 'ingredients', name: 'Ingredients', href: '/ingredients/' },
  { key: 'ratios', name: 'Ratios', href: '/ratios/' },
  { key: 'charts', name: 'Charts', href: '/charts/' },
  { key: 'blends', name: 'Blends and sauces', href: '/blends/' },
  { key: 'equipment', name: 'Equipment', href: '/equipment/' },
  { key: 'learn', name: 'Learn from', href: '/learn/' },
] as const;

/** The tab a page lights up: coffee and fermentation pages sit under Techniques, meals and dishes under Cuisines. */
export const tabFor = (current: string) => (current === 'coffee' || current === 'fermentation' ? 'techniques' : current === 'meals' || current === 'dishes' ? 'cuisines' : current);
