// The search box on the home page. Type what you want to do ("how do I braise", "garam
// masala", "5% brine") and the matches appear below, grouped by what they are, ranked the same
// way the MCP server ranks them (src/lib/search-core.ts). The entries come from /search.json,
// fetched once on the first keystroke; until then, and without JavaScript, the page is a plain
// contents list. Enter opens the first match.
import { prepare, rank, type SearchEntry } from '../lib/search-core';
import { track } from '../lib/track';
import { isAutomated } from 'kp-design/analytics';

// Remembers, on this device only, that the first-visit note was shown.
const WELCOMED = 'cooking-reference:welcomed';

const KIND_NAMES: Record<string, string> = {
  technique: 'Technique',
  coffee: 'Coffee',
  fermentation: 'Fermentation',
  meal: 'Meal',
  ratio: 'Ratio',
  blend: 'Blend or sauce',
  equipment: 'Equipment',
  teacher: 'Learn from',
  course: 'Course',
  cuisine: 'Cuisine',
  ingredient: 'Ingredient',
  dish: 'Dish',
  chart: 'Chart',
};

const form = document.querySelector<HTMLFormElement>('[data-search]');
if (form) {
  const input = form.querySelector<HTMLInputElement>('input[type=search]')!;
  const results = document.querySelector<HTMLElement>('[data-results]')!;
  const list = results.querySelector<HTMLOListElement>('ol')!;
  const status = results.querySelector<HTMLElement>('[data-status]')!;
  const contents = document.querySelector<HTMLElement>('[data-contents]');
  const examples = form.querySelectorAll<HTMLButtonElement>('[data-ask]');
  const MAX = 12;

  // A fresh set of example asks on each visit, drawn from the pool the page lists, before the
  // form is shown so they never change in front of anyone.
  try {
    const pool: string[] = JSON.parse(form.dataset.asks ?? '[]');
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    examples.forEach((b, i) => {
      if (!pool[i]) return;
      b.dataset.ask = pool[i];
      b.textContent = pool[i];
    });
  } catch {
    // Keep the six the page was built with.
  }

  form.hidden = false;

  // "What is this?" opens the one-paragraph note as a native modal dialog (Esc and the button
  // close it; a click on the dimmed page closes it too).
  const what = form.querySelector<HTMLButtonElement>('[data-what]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-what-dialog]');
  if (what && dialog) {
    what.addEventListener('click', () => {
      dialog.showModal();
      track('Opened Home Note', { opened_from: 'home' });
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('a')) dialog.close();
    });
    // A first visit sees the note on its own, once per browser (Kyle, 2026-12-10), the way Recipe
    // Aha's welcome works. Never for bots and test browsers, and not when storage is off (private
    // mode), so nobody is shown it on every visit. "What is this?" still opens it any time.
    let seen = true;
    try {
      seen = localStorage.getItem(WELCOMED) !== null;
    } catch {}
    if (!seen && !isAutomated()) {
      dialog.showModal();
      track('Opened Home Note', { opened_from: 'first_visit' });
      dialog.addEventListener(
        'close',
        () => {
          try {
            localStorage.setItem(WELCOMED, new Date().toISOString());
          } catch {}
          // Closing returns focus to nowhere on a fresh page; start a keyboard user at the title
          // (not the search box, which would pop a phone's keyboard up).
          const h1 = document.querySelector<HTMLElement>('main h1');
          if (h1) {
            h1.setAttribute('tabindex', '-1');
            h1.focus({ preventScroll: true });
          }
        },
        { once: true },
      );
    }
  }
  let pool: ReturnType<typeof prepare>[] | null = null;
  let loading: Promise<void> | null = null;
  let timer = 0;
  let shown = 0;

  // The cuisines, ingredients and dishes come in a second, compact file (src/pages/search-more.json.ts):
  // rows of [address, name, short line, other names, other words]. They join the pool when they
  // arrive, so the entries above can be searched first on a slow connection.
  type Row = [url: string, name: string, line: string, also?: string[], text?: string];
  const expand = (kind: string, rows: Row[]): SearchEntry[] =>
    rows.map(([url, name, summary, also = [], text = '']) => ({ kind, slug: url, name, summary, group: '', url, also, text, weight: -3 }));
  const loadMore = () =>
    fetch('/search-more.json')
      .then((r) => r.json())
      .then((more: Record<string, Row[]>) => {
        const extra = Object.entries(more).flatMap(([kind, rows]) => expand(kind, rows).map(prepare));
        pool = [...(pool ?? []), ...extra];
        if (input.value.trim()) render();
      })
      .catch(() => {});
  const load = () =>
    (loading ??= (void loadMore(), fetch('/search.json'))
      .then((r) => r.json())
      .then((entries: SearchEntry[]) => {
        pool = [...entries.map(prepare), ...(pool ?? [])];
      })
      .catch(() => {
        status.textContent = 'Search isn’t available right now. The contents below list everything.';
      }));

  function render() {
    const query = input.value.trim();
    if (!query) {
      results.hidden = true;
      list.replaceChildren();
      status.textContent = '';
      if (contents) contents.hidden = false;
      document.body.classList.remove('searching');
      return;
    }
    if (!pool) {
      load().then(render);
      return;
    }
    const { hits, all } = rank(pool, query);
    shown = hits.length;
    const top = hits.slice(0, MAX);
    list.replaceChildren(
      ...top.map(({ p: { e } }, i) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = e.url;
        a.textContent = e.name;
        a.dataset.position = String(i + 1);
        a.dataset.kind = e.kind;
        const kind = document.createElement('span');
        kind.className = 'kind';
        kind.textContent = KIND_NAMES[e.kind] ?? e.kind;
        const note = document.createElement('span');
        note.className = 'note';
        note.textContent = e.summary;
        li.append(a, ' ', kind, note);
        return li;
      }),
    );
    status.textContent = !hits.length
      ? 'Nothing matches those words. Try another word for it, or browse the contents below.'
      : !all
        ? `Nothing matches every word. ${hits.length} match some of them.`
        : hits.length > MAX
          ? `The best ${MAX} of ${hits.length} matches.`
          : `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}.`;
    results.hidden = false;
    if (contents) contents.hidden = hits.length > 0;
    document.body.classList.add('searching');
    // One event once the typing stops, with how many matched and never what was typed.
    clearTimeout(timer);
    timer = window.setTimeout(() => track('Searched Reference', { result_count: shown, matched_all: all }), 1500);
  }

  input.addEventListener('focus', () => void load(), { once: true });
  input.addEventListener('input', render);
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const first = list.querySelector<HTMLAnchorElement>('a');
    if (first) first.click();
  });
  list.addEventListener('click', (ev) => {
    const a = (ev.target as HTMLElement).closest<HTMLAnchorElement>('a');
    if (a) track('Opened Search Result', { kind: a.dataset.kind, position: Number(a.dataset.position), result_count: shown });
  });
  for (const b of examples) {
    b.addEventListener('click', () => {
      input.value = b.dataset.ask ?? b.textContent ?? '';
      input.focus();
      render();
    });
  }
  if (input.value) render();
}

// "Dishes this week" (2026-12-10): which plate was opened, and the photo credits. The dish's slug
// is the page's own address; nothing typed is sent.
document.querySelector('.week')?.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a');
  if (!a) return;
  if (a.dataset.source) track('Opened Source', { opened_from: 'home', source_site: a.dataset.source });
  else if (a.dataset.outLink === 'dish') track('Opened Dish', { foundation: a.pathname.split('/')[2] || '', opened_from: 'home', on_site: 'reference' });
});

// "Find recipes" on the Try line, the way over to Recipe Aha (2026-12-10). Same event as the contents' "Find recipes" link.
document.querySelector('.asks')?.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-switch]');
  if (a) track('Opened Findish Link', { opened_from: 'home_switch' });
});
