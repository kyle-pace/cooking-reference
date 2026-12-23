// A core recipe's controls: start from a version, swap any part, change how many it feeds or how
// much filling it has. The page already holds every option; this shows the picked ones, scales
// their amounts and works the ratio out again from them, so the figures always match the recipe.
// The parts have to go together (`goes` in the data). A menu lists what goes with the rest first,
// and picking anything else changes the parts it clashes with, says which, and offers an undo.
import { track } from '../lib/track';
import { about, amount, figure, fits, inWords, partsOf, settle, weighed, type CoreItem, type Pairing, type Picks } from '../lib/core';
import { fraction } from '../lib/amounts';

interface Data {
  slug: string;
  serves: number;
  prep: number;
  whole: number;
  against: string;
  slide: string;
  names: [string, string][];
  goes: Pairing;
  versions: { id: string; name: string; picks: Picks }[];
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

  const names = Object.fromEntries(all('[data-part]').map((p) => [p.dataset.part!, p.querySelector('h3')!.textContent!.toLowerCase()]));
  const now = (): Picks => Object.fromEntries(picks.map((s) => [s.dataset.pick!, s.value]));
  const put = (to: Picks) => { for (const [key, id] of Object.entries(to)) pick[key].value = id; };

  // Each menu in two groups: what goes with the other parts as they are, and what would change them.
  const menus = picks.map((s) => {
    const options = [...s.options];
    const [easy, others] = ['Goes with the rest', 'Changes other parts too'].map((label) => Object.assign(document.createElement('optgroup'), { label }));
    return { s, options, easy, others };
  });
  function sort() {
    const picked = now();
    for (const { s, options, easy, others } of menus) {
      const key = s.dataset.pick!;
      const ok = options.filter((o) => fits(d.goes, { ...picked, [key]: o.value }));
      easy.replaceChildren(...ok);
      others.replaceChildren(...options.filter((o) => !ok.includes(o)));
      s.replaceChildren(easy, ...(others.children.length ? [others] : []));
      s.value = picked[key];
    }
  }
  const quiet = () => { for (const n of all('[data-note]')) n.hidden = true; };
  const list = (words: string[]) => (words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words[0]);

  function draw() {
    sort();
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
    last = now();
    const version = d.versions.find((v) => Object.entries(v.picks).every(([key, id]) => pick[key].value === id));
    as.value = version?.id ?? 'own';
    $('[data-name]').textContent = version?.name ?? 'My own mix';
    $('[data-serves]').textContent = `Serves ${serves.value}`;
    $('[data-time]').textContent = about(d.prep + Object.keys(pick).reduce((t, key) => t + chosen(key).min, 0));
    // The video and the full recipe belong to a version, so a mix of your own has neither.
    for (const v of all('[data-version]')) v.hidden = v.dataset.version !== version?.id;
    return version;
  }

  const level = () => (slide.value = String(own(d.slide)));
  const say = (text: string) => ($('[data-status]').textContent = `${text} ${$('[data-said]').textContent}.`);

  function start(id: string) {
    const v = d.versions.find((x) => x.id === id);
    if (!v) return false;
    put(v.picks);
    quiet();
    level();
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
  const address = (v?: { id: string }) => history.replaceState(null, '', location.pathname + (v && v.id !== d.versions[0].id ? `?as=${v.id}` : ''));
  // What the menus said before the last change, since a menu has already moved when it tells us.
  let last = now();
  for (const s of picks)
    s.addEventListener('change', () => {
      const key = s.dataset.pick!;
      const before = last;
      const filling = slide.value;
      const next = settle(d.goes, before, key, s.value, d.versions.map((v) => v.picks));
      const changed = Object.keys(next).filter((k) => k !== key && next[k] !== before[k]);
      put(next);
      if ([key, ...changed].some((k) => k === d.slide || k === d.against)) level();
      quiet();
      address(draw());
      let also = '';
      if (changed.length) {
        also = `The ${list(changed.map((k) => names[k]))} changed too, to go with it.`;
        for (const k of changed) {
          const n = $(`[data-note="${k}"]`);
          n.textContent = `Changed to go with the ${names[key]}.`;
          n.hidden = false;
        }
        const undo = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Undo' });
        undo.addEventListener('click', () => {
          put(before);
          slide.value = filling;
          quiet();
          address(draw());
          s.focus();
          say('Put back.');
        });
        const n = $(`[data-note="${key}"]`);
        n.replaceChildren(also, ' ', undo);
        n.hidden = false;
      }
      say(`Swapped. ${also}`.trim());
      track('Swapped Core Part', { foundation: d.slug, part: key, option: s.value, also_changed: changed.length });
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
