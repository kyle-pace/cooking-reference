// What both games on /play/ share in the browser: the dish pool, the ticket's parts, saved
// results (this browser only, in localStorage: nothing leaves it), sharing and announcements.
import type { PlayDish, PlayPool } from '../lib/play';
import { track } from '../lib/track';

export type Game = 'dish_drop' | 'name_the_cuisine';
export type Mode = 'daily' | 'practice';

export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const fmt = (n: number) => n.toLocaleString('en-US');

export async function loadPool(): Promise<PlayPool> {
  const r = await fetch('/play/dishes.json');
  if (!r.ok) throw new Error(`The dishes didn't load (${r.status}).`);
  return r.json();
}

/** A photo on the ticket. Before the answer its alt text gives nothing away. */
export function photoHtml(dish: PlayDish, revealed: boolean, ask: string) {
  const alt = revealed ? `Photo of ${dish.n}` : ask;
  return `<figure class="photo"><div class="frame"><img src="/globe/img/${esc(dish.img.p)}" alt="${esc(alt)}" width="${dish.img.w}" height="${dish.img.h}"></div>
    ${revealed ? `<figcaption>Photo: <a href="${esc(dish.img.page)}">${esc(dish.img.by || 'Wikimedia Commons')}</a>, ${esc(dish.img.lic || '')}</figcaption>` : ''}</figure>`;
}

/** The dish's first sentence on Wikipedia, quoted and credited, when there is one. */
export const quoteHtml = (dish: PlayDish) =>
  dish.sum && dish.wiki
    ? `<blockquote><p>${esc(dish.sum)}</p><footer>From <a href="${esc(dish.wiki)}">Wikipedia</a>, CC BY-SA 4.0</footer></blockquote>`
    : '';

/** A dish on the check: its name linking to its page, and the cuisine it's from under it. Falls
 * back to the saved name alone when the dish isn't in today's pool. */
export function checkDishHtml(dish: PlayDish | undefined, pool: PlayPool, saved: string) {
  if (!dish) return esc(saved);
  const c = pool.cuisines[dish.c];
  return `<a href="${esc(dish.href)}">${esc(dish.n)}</a>${c ? `<span class="from-line">from <a href="${esc(c.href)}">${esc(c.name)}</a></span>` : ''}`;
}

export const ticketTop = (title: string, mode: Mode, day: number) =>
  `<header class="ticket-top"><h2 id="ticket-title">${esc(title)}</h2><span>${mode === 'daily' ? `No. ${day}` : 'Practice'}</span></header>`;

/** Says something to screen readers through the page's polite live region. */
export function announce(text: string) {
  const live = $('play-live');
  live.textContent = '';
  setTimeout(() => (live.textContent = text), 50);
}

/** The new ticket slides in a touch (only when motion is welcome). */
export function nudge(wrap: HTMLElement) {
  wrap.classList.add('new');
  requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.remove('new')));
}

// --- Saved results ------------------------------------------------------------------------
export interface Saved<R> {
  day?: number;
  last?: number;
  streak?: number;
  results?: R[];
}
export function savedFor<R>(key: string) {
  let saved: Saved<R> = {};
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? '') || {};
  } catch {
    /* nothing saved yet, or private mode */
  }
  return {
    saved,
    /** Today's game is done: keep it and count the streak. */
    finishDay(day: number, results: R[]) {
      if (saved.last === day - 1) saved.streak = (saved.streak ?? 0) + 1;
      else if (saved.last !== day) saved.streak = 1;
      Object.assign(saved, { day, results, last: day });
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        /* private mode: fine */
      }
    },
  };
}

// --- Sharing --------------------------------------------------------------------------------
/** Copies the result; if the browser won't, shows it to copy by hand. */
export async function share(game: Game, text: string, button: HTMLButtonElement) {
  track('Copied Game Result', { game });
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied';
    announce('Result copied.');
  } catch {
    const box = document.createElement('textarea');
    box.readOnly = true;
    box.rows = 4;
    box.value = text;
    box.setAttribute('aria-label', 'Your result, to copy');
    box.style.width = '100%';
    button.replaceWith(box);
    box.focus();
    box.select();
  }
}

export const started = (game: Game, mode: Mode) => track('Started Game', { game, mode });
export const completed = (game: Game, mode: Mode, score: number, max_score: number) => track('Completed Game', { game, mode, score, max_score });
