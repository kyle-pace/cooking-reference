// Events for the links out of a page: to an ingredient's pairings on finDish, to finDish's search, to World cuisine, and to
// the outside resources under "Learn it from". Each carries the page's slug and kind, and
// never anything typed.
import { track } from '../lib/track';

const page = document.querySelector<HTMLElement>('[data-foundation]');
const foundation = page?.dataset.foundation || '';
// ratio, blend, technique, coffee or learn
const kind = page?.dataset.kind || (location.pathname.startsWith('/learn/') ? 'learn' : location.pathname.includes('/blends/') ? 'blend' : 'ratio');

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-out-link], a[data-resource]');
  if (!a) return;
  if (a.dataset.resource) {
    track('Opened Resource', { foundation, opened_from: kind, resource_kind: a.dataset.resource, resource_host: a.hostname.replace(/^www\./, '') });
    return;
  }
  const to = a.dataset.outLink;
  if (to === 'pairings') track('Opened Pairings', { foundation, opened_from: kind, ingredient_id: a.pathname.split('/')[2] || '' });
  else if (to === 'findish') track('Opened Findish Link', { foundation, opened_from: kind });
  else if (to === 'world-cuisine') track('Opened World Cuisine', { foundation, opened_from: kind, cuisine: a.textContent?.trim() || '' });
});
