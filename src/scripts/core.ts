// A core recipe's controls: start from a version, tap a part of the ratio and choose what goes in
// it, change how much of one part there is or how many it feeds. The page already holds every
// option; this shows the picked ones, scales their amounts and works the ratio out again from
// them, so the figures always match the recipe. The parts have to go together (`goes` in the
// data): a part's choices list what goes with the rest first, and picking anything else changes
// the parts it clashes with, says what they are now, and offers an undo.
import { track } from '../lib/track';
import { about, alsoChanged, amount, figure, fits, inWords, listed, lower, partsOf, partsWord, settle, weighed, type CoreItem, type Pairing, type Picks } from '../lib/core';

interface Data {
  slug: string;
  serves: number;
  sizes: number[];
  prep: number;
  whole: number;
  against: string;
  slide: string;
  range: [number, number];
  names: [string, string][];
  goes: Pairing;
  versions: { id: string; name: string; picks: Picks }[];
  options: Record<string, Record<string, { name: string; g: number; some: boolean; min: number }>>;
}

const page = document.querySelector<HTMLElement>('[data-core]');
if (page) {
  const d: Data = JSON.parse(page.dataset.core!);
  const $ = <T extends HTMLElement>(s: string) => page.querySelector<T>(s)!;
  const all = <T extends HTMLElement>(s: string) => [...page.querySelectorAll<T>(s)];
  const known = d.versions.map((v) => v.picks);
  const partName = Object.fromEntries(all('[data-panel]').map((p) => [p.dataset.panel!, lower(p.querySelector('h3')!.textContent!)]));

  let picks: Picks = { ...known[0] };
  let serves = d.serves;
  const own = (key: string) => partsOf(d.options[key][picks[key]].g, d.options[d.against][picks[d.against]].g, d.whole);
  /** Parts of the one part that can be turned up and down. */
  let amountOf = own(d.slide);
  let before: { picks: Picks; amountOf: number; key: string } | null = null;

  const version = () => d.versions.find((v) => Object.entries(v.picks).every(([key, id]) => picks[key] === id));
  const pressed = (b: Element, on: boolean) => b.setAttribute('aria-pressed', String(on));

  // Each part's choices in the order they're written, to sort back into their two lists.
  const panels = all('[data-panel]').map((panel) => ({
    key: panel.dataset.panel!,
    easy: panel.querySelector<HTMLElement>('[data-group="easy"]')!,
    other: panel.querySelector<HTMLElement>('[data-group="other"]')!,
    choices: Object.keys(d.options[panel.dataset.panel!]).map((id) => panel.querySelector<HTMLElement>(`[data-id="${id}"]`)!),
  }));

  function sort() {
    for (const { key, easy, other, choices } of panels) {
      const [ok, no]: HTMLElement[][] = [[], []];
      for (const b of choices) {
        const id = b.dataset.id!;
        const goes = fits(d.goes, { ...picks, [key]: id });
        pressed(b, picks[key] === id);
        b.querySelector('span')!.textContent = goes ? b.dataset.does! : `Also changes the ${listed(alsoChanged(d.goes, picks, key, id, known).map((k) => partName[k]))}`;
        (goes ? ok : no).push(b.parentElement!);
      }
      easy.querySelector('ul')!.replaceChildren(...ok);
      other.querySelector('ul')!.replaceChildren(...no);
      other.hidden = !no.length;
    }
  }

  function draw() {
    sort();
    const size = serves / d.serves;
    // Turning a part up or down scales it from where its own amounts put it.
    const more = amountOf / own(d.slide);
    const pers = d.names.map(([key]) => (key === d.slide ? amountOf : own(key)));
    $('[data-figure]').textContent = figure(pers);
    $('[data-said]').textContent = inWords(pers, d.names.map(([, name]) => name));
    d.names.forEach(([key], n) => {
      $(`[data-open="${key}"]`).style.flexGrow = String(pers[n] || 0.01);
      for (const x of all(`[data-per="${key}"]`)) x.textContent = partsWord(pers[n], d.options[key][picks[key]].some);
    });
    for (const [key, id] of Object.entries(picks)) $(`[data-now="${key}"]`).textContent = d.options[key][id].name;
    for (const part of all('[data-part]')) {
      const key = part.dataset.part!;
      const times = size * (key === d.slide ? more : 1);
      for (const o of part.querySelectorAll<HTMLElement>('[data-option]')) {
        o.hidden = o.dataset.option !== picks[key];
        if (o.hidden) continue;
        const items = o.querySelectorAll<HTMLElement>('[data-item]');
        part.hidden = !items.length;
        for (const li of items) {
          const item: CoreItem = JSON.parse(li.dataset.item!);
          li.querySelector('[data-amt]')!.textContent = amount(item, times);
          const g = li.querySelector('[data-g]');
          if (g) g.textContent = weighed(item, times);
        }
      }
    }
    for (const step of all('[data-step]')) {
      const [key, id] = step.dataset.step!.split(':');
      const on = picks[key] === id;
      if (!on && !step.hidden) step.querySelector('input')!.checked = false;
      step.hidden = !on;
    }
    const v = version();
    for (const b of all('[data-from]')) pressed(b, b.dataset.from === v?.id);
    $('[data-name]').textContent = v?.name ?? 'My own mix';
    $('[data-serves]').textContent = `${serves} people`;
    $('[data-time]').textContent = about(d.prep + Object.entries(picks).reduce((t, [key, id]) => t + d.options[key][id].min, 0));
    // The video and the full recipe belong to a version, so a mix of your own has neither.
    for (const x of all('[data-version]')) x.hidden = x.dataset.version !== v?.id;
    for (const b of all<HTMLButtonElement>('[data-slide]')) {
      const to = amountOf + Number(b.dataset.slide);
      b.disabled = to < d.range[0] || to > d.range[1];
    }
    for (const b of all<HTMLButtonElement>('[data-size]')) b.disabled = !d.sizes[d.sizes.indexOf(serves) + Number(b.dataset.size)];
    $('[data-note]').hidden = !before;
    // The address follows the version, so a link opens on the one being cooked.
    history.replaceState(null, '', location.pathname + (v && v !== d.versions[0] ? `?as=${v.id}` : ''));
  }

  const say = (text: string) => ($('[data-status]').textContent = `${text} ${$('[data-said]').textContent}.`);

  /** Redraw after a press, keeping the button that was pressed focused and where it was on screen. */
  function redraw(b: HTMLButtonElement) {
    const top = b.getBoundingClientRect().top;
    draw();
    // At the end of its range a button turns off, so the keyboard moves to the one beside it.
    const to = b.disabled ? b.parentElement!.querySelector<HTMLButtonElement>('button:not(:disabled)')! : b;
    to.focus({ preventScroll: true });
    scrollBy({ top: b.getBoundingClientRect().top - top, behavior: 'instant' });
  }

  function open(key: string) {
    for (const p of panels) p.easy.parentElement!.hidden = p.key !== key;
    for (const b of all('[data-open]')) pressed(b, b.dataset.open === key);
  }

  function start(id: string) {
    const v = d.versions.find((x) => x.id === id);
    if (!v) return false;
    picks = { ...v.picks };
    amountOf = own(d.slide);
    before = null;
    return true;
  }

  function pick(b: HTMLButtonElement) {
    const { pick: key = '', id = '' } = b.dataset;
    if (picks[key] === id) return;
    const changed = alsoChanged(d.goes, picks, key, id, known);
    const was = { picks, amountOf, key };
    picks = settle(d.goes, picks, key, id, known);
    if ([key, ...changed].some((k) => k === d.slide || k === d.against)) amountOf = own(d.slide);
    before = changed.length ? was : null;
    const also = changed.length
      ? `To go with ${lower(d.options[key][id].name)}, ${listed(changed.map((k) => `the ${partName[k]} is now ${lower(d.options[k][picks[k]].name)}`))}.`
      : '';
    $('[data-note] span').textContent = also;
    redraw(b);
    say(`Swapped. ${also}`.trim());
    track('Swapped Core Part', { foundation: d.slug, part: key, option: id, also_changed: changed.length });
  }

  page.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!b) return;
    const { from, open: part, slide, size } = b.dataset;
    if (from && start(from)) {
      redraw(b);
      say(`The recipe is now ${d.versions.find((v) => v.id === from)!.name}.`);
      track('Changed Core Version', { foundation: d.slug, version: from, changed_from: 'top' });
    } else if (part) {
      open(part);
      track('Opened Core Part', { foundation: d.slug, part });
    } else if (b.dataset.pick) pick(b);
    else if (slide) {
      amountOf += Number(slide);
      redraw(b);
      say('');
      track('Changed Core Ratio', { foundation: d.slug, parts: amountOf });
    } else if (size) {
      serves = d.sizes[d.sizes.indexOf(serves) + Number(size)];
      redraw(b);
      $('[data-status]').textContent = `For ${serves} people.`;
      track('Changed Core Size', { foundation: d.slug, serves });
    } else if ('undo' in b.dataset && before) {
      const { key } = before;
      ({ picks, amountOf } = before);
      before = null;
      open(key);
      draw();
      $(`[data-pick="${key}"][aria-pressed="true"]`).focus();
      say('Put back.');
    }
  });

  page.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-cook]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !start(a.dataset.cook!)) return;
    e.preventDefault();
    draw();
    // Up to the ratio, where the change shows, with the keyboard following.
    $(`[data-from="${a.dataset.cook}"]`).focus({ preventScroll: true });
    $('.core-from').scrollIntoView({ block: 'start' });
    say(`The recipe is now ${$('[data-name]').textContent}.`);
    track('Changed Core Version', { foundation: d.slug, version: a.dataset.cook, changed_from: 'world' });
  });

  start(new URLSearchParams(location.search).get('as') ?? '');
  draw();
  track('Viewed Core Recipe', { foundation: d.slug, version: version()?.id });
}
