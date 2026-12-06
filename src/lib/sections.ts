// The reference's sections, in the order the header and the home page list them. Coffee and
// Fermentation are groups inside Techniques (their own index pages stay at /coffee/ and
// /fermentation/); Meals becomes Cuisines, and Ingredients joins, in later IA steps (design/IA.md).
export const SECTIONS = [
  { key: 'techniques', name: 'Techniques', href: '/techniques/' },
  { key: 'meals', name: 'Meals', href: '/meals/' },
  { key: 'ratios', name: 'Ratios', href: '/ratios/' },
  { key: 'blends', name: 'Blends and sauces', href: '/blends/' },
  { key: 'equipment', name: 'Equipment', href: '/equipment/' },
  { key: 'learn', name: 'Learn from', href: '/learn/' },
] as const;

/** The tab a page lights up: coffee and fermentation pages sit under Techniques. */
export const tabFor = (current: string) => (current === 'coffee' || current === 'fermentation' ? 'techniques' : current);
