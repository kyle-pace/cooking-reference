// The filter on every section index: type a word and only the rows that mention it stay (in
// the name, the summary or the ingredients). Words match from their start, so "rice" finds Rice
// and Rice vinegar, not Liquorice. Rows whose name matches come first, then groups with the best
// match: "salt" puts Salt above Butter (which matches by "salted butter"). Groups with nothing left
// are hidden. Clearing the box puts everything back in its order. Without this script the filter
// box never shows.
import { track } from '../lib/track';

/** Lower case, accents off, split into words: "Crème fraîche" reads "creme", "fraiche". */
const wordsOf = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

/** Every query word starts some word of the text. */
const hits = (query: string[], text: string[]) => query.every((q) => text.some((w) => w.startsWith(q)));

/** How well the name fits: 3 the name itself (or its plural: "egg" and Eggs), 2 the name starts with it, 1 a word of the name does, 0 a match elsewhere. */
function nameScore(query: string[], name: string[]) {
  const q = query.join(' ');
  const n = name.join(' ');
  if (n === q || n === q + 's' || n === q + 'es') return 3;
  if (query.every((q, i) => (i < query.length - 1 ? name[i] === q : name[i]?.startsWith(q)))) return 2;
  return hits(query, name) ? 1 : 0;
}

const index = document.querySelector<HTMLElement>('[data-index]');
const find = index?.querySelector<HTMLElement>('[data-find]');
if (index && find) {
  const input = find.querySelector<HTMLInputElement>('input')!;
  const count = find.querySelector<HTMLElement>('[data-count]')!;
  const none = index.querySelector<HTMLElement>('[data-none]')!;
  const jump = index.querySelector<HTMLElement>('[data-jump]');
  const groups = [...index.querySelectorAll<HTMLElement>('[data-group]')].map((el, order) => ({
    el,
    order,
    best: 0,
    rows: [...el.querySelectorAll<HTMLElement>('[data-text]')].map((li, n) => ({
      li,
      n,
      score: 0,
      text: wordsOf(li.dataset.text!),
      name: wordsOf(li.querySelector('a')?.textContent ?? ''),
    })),
  }));
  const after = groups.length ? groups[groups.length - 1].el.nextSibling : null;
  const total = Number(count.dataset.total);
  find.hidden = false;
  let shown = total;
  let timer = 0;

  function apply() {
    const words = wordsOf(input.value);
    shown = 0;
    for (const g of groups) {
      let any = false;
      g.best = 0;
      for (const row of g.rows) {
        const hit = hits(words, row.text);
        row.li.hidden = !hit;
        row.score = hit && words.length ? nameScore(words, row.name) : 0;
        if (hit) (any = true), shown++, (g.best = Math.max(g.best, row.score));
      }
      g.el.hidden = !any;
      // Best names first within each list (a folded tail keeps its own list).
      const lists = new Set(g.rows.map((r) => r.li.parentElement!));
      for (const list of lists) {
        const rows = g.rows.filter((r) => r.li.parentElement === list).sort((a, b) => b.score - a.score || a.n - b.n);
        for (const r of rows) list.appendChild(r.li);
      }
    }
    // Then the groups with the best match first.
    for (const g of [...groups].sort((a, b) => b.best - a.best || a.order - b.order)) index!.insertBefore(g.el, after);
    if (jump) jump.hidden = words.length > 0;
    // A folded tail (the regional cuisines) opens while filtering, so a match in it is seen, and closes after.
    for (const more of index!.querySelectorAll<HTMLDetailsElement>('[data-more]')) more.open = words.length > 0;
    for (const back of index!.querySelectorAll<HTMLElement>('[data-back]')) back.hidden = words.length > 0;
    // The contents page shows a few of each long section until you search; then everything can match.
    index!.classList.toggle('filtering', words.length > 0);
    none.hidden = shown > 0;
    count.textContent = words.length ? `${shown} of ${total}` : '';
    // One event once the typing stops, with how many matched and never what was typed.
    clearTimeout(timer);
    if (words.length) timer = window.setTimeout(() => track('Changed List Filter', { list: index!.dataset.index, result_count: shown }), 1500);
  }

  input.addEventListener('input', apply);
  none.querySelector('button')!.addEventListener('click', () => {
    input.value = '';
    apply();
    input.focus();
  });
  if (input.value) apply();
}
