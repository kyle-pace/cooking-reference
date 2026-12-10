// Events for the links out of a page: to an ingredient's pairings on finDish, to finDish's search, to World cuisine, and to
// the outside resources under "Learn it from". Each carries the page's slug and kind, and
// never anything typed.
import { track } from '../lib/track';

const page = document.querySelector<HTMLElement>('[data-foundation]');
const foundation = page?.dataset.foundation || '';
// ratio, blend, technique, coffee, fermentation, meal, equipment or learn
const kind = page?.dataset.kind || (location.pathname.startsWith('/learn/') ? 'learn' : location.pathname.includes('/blends/') ? 'blend' : 'ratio');

// Seeing a technique, meal or equipment page counts once per visit; page views alone can't say which
// technique group, region or piece of gear was read.
if (kind === 'technique' && page?.dataset.group) track('Viewed Technique', { foundation, technique_group: page.dataset.group });
if (kind === 'meal') track('Viewed Meal', { foundation, region: page?.dataset.region || '' });
if (kind === 'cuisine') track('Viewed Cuisine', { foundation, region: page?.dataset.region || '' });
if (kind === 'ingredient') track('Viewed Ingredient', { foundation });
if (kind === 'dish') track('Viewed Dish', { foundation });
if (kind === 'equipment') track('Viewed Equipment', { foundation, equipment_group: page?.dataset.group || '' });

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-out-link], a[data-resource], a[data-source], a[data-recipe]');
  if (!a) return;
  if (a.dataset.recipe !== undefined) {
    // A recipe under "Recipes to try" (Recipes.astro), by the site it opens on.
    track('Opened Recipe', { foundation, opened_from: kind, recipe_host: a.hostname.replace(/^www\./, '') });
    return;
  }
  if (a.dataset.source) {
    track('Opened Source', { foundation, opened_from: kind, source_site: a.dataset.source });
    return;
  }
  if (a.dataset.resource) {
    track('Opened Resource', { foundation, opened_from: kind, resource_kind: a.dataset.resource, resource_host: a.hostname.replace(/^www\./, '') });
    return;
  }
  const to = a.dataset.outLink;
  if (to === 'pairings') track('Opened Pairings', { foundation, opened_from: kind, ingredient_id: a.pathname.split('/')[2] || '' });
  else if (to === 'findish') track('Opened Findish Link', { foundation, opened_from: kind });
  else if (to === 'globe') track('Opened Globe', { foundation, opened_from: kind });
  else if (to === 'dish' || to === 'ingredient') track(to === 'dish' ? 'Opened Dish' : 'Opened Ingredient', { foundation, opened_from: kind, on_site: a.host !== location.host ? (a.pathname.startsWith('/with/') ? 'recipe_aha_ingredient' : 'recipe_aha_explore') : 'reference' });
  else if (to === 'explorer') track('Opened Explore Page', { foundation, opened_from: kind });
  else if (to === 'world-cuisine') track('Opened World Cuisine', { foundation, opened_from: kind, cuisine: a.textContent?.trim() || '' });
});
