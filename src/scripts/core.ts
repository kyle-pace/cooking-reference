// A core recipe's controls: start from a version, swap any part, change how many it feeds or how
// much filling it has. The page already holds every option; this shows the picked ones, scales
// their amounts and works the ratio out again from them, so the figures always match the recipe.
import { track } from '../lib/track';
import { about, amount, figure, inWords, partsOf, weighed, type CoreItem } from '../lib/core';
import { fraction } from '../lib/amounts';

interface Data {
  slug: string;
  serves: number;
  prep: number;
  whole: number;
  against: string;
  slide: string;
  names: [string, string][];
  versions: { id: string; name: string; picks: Record<string, string> }[];
  options: Record<string, Record<string, { g: number; min: number }>>;
}

const page = document.querySelector<HTMLElement>('[data-core]');
if (page) {
  const d: Data = JSON.parse(page.dataset.core!);
  const $ = <T extends HTMLElement>(s: string) => page.querySelector<T>(s)!;
  const all = <T extends HTMLElement>(s: string) => [...page.querySelectorAll<T>(s)];
  const as = $<HTMLSelectElement>('#as');
  const serves = $<HTMLSelectElement>('#serves');
  const slide = $<HTMLInputElement>('#slide');
  const picks = all<HTMLSelectElement>('[data-pick]');
  const pick = Object.fromEntries(picks.map((s) => [s.dataset.pick!, s]));
  const chosen = (key: string) => d.options[key][pick[key].value];
  const own = (key: string) => partsOf(chosen(key).g, chosen(d.against).g, d.whole);
  const parts = (n: number) => (n ? `${fraction(n)} ${n > 1 ? 'parts' : 'part'}` : 'no parts');

  function draw() {
    const size = Number(serves.value) / d.serves;
    // The slider scales the filling from where its own amounts put it.
    const more = Number(slide.value) / own(d.slide);
    const pers = d.names.map(([key]) => (key === d.slide ? Number(slide.value) : own(key)));
    $('[data-figure]').textContent = figure(pers);
    $('[data-said]').textContent = inWords(pers, d.names.map(([, name]) => name));
    $('#slide-out').textContent = fraction(Number(slide.value));
    d.names.forEach(([key], n) => {
      const bar = $(`[data-bar="${key}"]`);
      bar.hidden = !pers[n];
      bar.style.flexGrow = String(pers[n]);
      $(`[data-per="${key}"]`).textContent = parts(pers[n]);
    });
    for (const part of all('[data-part]')) {
      const key = part.dataset.part!;
      const times = size * (key === d.slide ? more : 1);
      for (const o of part.querySelectorAll<HTMLElement>('[data-option]')) {
        o.hidden = o.dataset.option !== pick[key].value;
        if (o.hidden) continue;
        for (const li of o.querySelectorAll<HTMLElement>('[data-item]')) {
          const item: CoreItem = JSON.parse(li.dataset.item!);
          li.querySelector('[data-amt]')!.textContent = amount(item, times);
          const g = li.querySelector('[data-g]');
          if (g) g.textContent = weighed(item, times);
        }
      }
    }
    for (const step of all('[data-step]')) {
      const [key, id] = step.dataset.step!.split(':');
      const on = pick[key].value === id;
      if (!on && !step.hidden) step.querySelector('input')!.checked = false;
      step.hidden = !on;
    }
    const version = d.versions.find((v) => Object.entries(v.picks).every(([key, id]) => pick[key].value === id));
    as.value = version?.id ?? 'own';
    $('[data-name]').textContent = version?.name ?? 'My own mix';
    $('[data-serves]').textContent = `Serves ${serves.value}`;
    $('[data-time]').textContent = about(d.prep + Object.keys(pick).reduce((t, key) => t + chosen(key).min, 0));
    // The video and the full recipe belong to a version, so a mix of your own has neither.
    for (const v of all('[data-version]')) v.hidden = v.dataset.version !== version?.id;
    return version;
  }

  const settle = () => (slide.value = String(own(d.slide)));
  const say = (text: string) => ($('[data-status]').textContent = `${text} ${$('[data-said]').textContent}.`);

  function start(id: string) {
    const v = d.versions.find((x) => x.id === id);
    if (!v) return false;
    for (const [key, o] of Object.entries(v.picks)) pick[key].value = o;
    settle();
    draw();
    // The address follows the version, so a link opens on the one being cooked.
    history.replaceState(null, '', location.pathname + (v === d.versions[0] ? '' : `?as=${v.id}`));
    say(`The recipe is now ${v.name}.`);
    return true;
  }

  $('[data-controls]').hidden = false;
  for (const s of picks) s.hidden = false;
  for (const x of all('[data-plain]')) x.hidden = true;

  as.addEventListener('change', () => {
    if (start(as.value)) track('Changed Core Version', { foundation: d.slug, version: as.value, changed_from: 'menu' });
  });
  for (const s of picks)
    s.addEventListener('change', () => {
      if (s.dataset.pick === d.slide || s.dataset.pick === d.against) settle();
      const version = draw();
      history.replaceState(null, '', location.pathname + (version && version !== d.versions[0] ? `?as=${version.id}` : ''));
      say('Swapped.');
      track('Swapped Core Part', { foundation: d.slug, part: s.dataset.pick, option: s.value });
    });
  serves.addEventListener('change', () => {
    draw();
    track('Changed Core Size', { foundation: d.slug, serves: Number(serves.value) });
  });
  slide.addEventListener('input', draw);
  slide.addEventListener('change', () => track('Changed Core Ratio', { foundation: d.slug, parts: Number(slide.value) }));
  page.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-cook]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !start(a.dataset.cook!)) return;
    e.preventDefault();
    // Up to the ratio, where the change shows, with the keyboard following.
    as.focus({ preventScroll: true });
    page.querySelector('.intro')!.scrollIntoView({ block: 'start' });
    track('Changed Core Version', { foundation: d.slug, version: a.dataset.cook, changed_from: 'world' });
  });

  const asked = new URLSearchParams(location.search).get('as');
  if (!asked || !start(asked)) draw();
  track('Viewed Core Recipe', { foundation: d.slug, version: as.value });
}
