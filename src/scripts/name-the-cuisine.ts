// Name the cuisine (/play/name-the-cuisine/): five dish photos a day, four cuisines to choose
// from for each (src/lib/play.ts picks them). Dish drop's quieter sibling: no globe, so it is
// light, and it works the same with a keyboard, a screen reader or a thumb.
import { ROUNDS, choicesFor, dayNumber, pickDishes, rng, type PlayDish, type PlayPool } from '../lib/play';
import { $, announce, checkDishHtml, completed, esc, loadPool, nudge, photoHtml, quoteHtml, savedFor, share, started, ticketTop, type Mode } from './play-common';

const FIRST_DAY = new Date(2026, 11, 6); // No. 1: December 6, 2026
const ASK = 'Photo of the dish whose cuisine you’re naming';

type Result = { n: string; right: boolean };

function play(all: PlayPool) {
  // Only dishes whose cuisine has a page here: the answer should lead somewhere
  const pool: PlayPool = { ...all, dishes: all.dishes.filter((d) => all.cuisines[d.c]?.href.startsWith('/cuisines/')) };
  pool.cuisines = Object.fromEntries(Object.entries(all.cuisines).filter(([, c]) => c.href.startsWith('/cuisines/')));
  const dayNo = dayNumber(FIRST_DAY);
  const { saved, finishDay } = savedFor<Result>('namethecuisine:v1');
  const wrap = $('name-ticket-wrap');
  const t = $('name-ticket');
  const state = { mode: 'daily' as Mode, dishes: [] as PlayDish[], choices: [] as string[][], i: 0, results: [] as Result[], picked: '' };

  function start(mode: Mode) {
    const rand = rng(mode === 'daily' ? dayNo * 104729 : Math.floor(Math.random() * 2 ** 31));
    state.mode = mode;
    state.dishes = pickDishes(pool.dishes, rand);
    state.choices = state.dishes.map((d) => choicesFor(d, pool, rand));
    state.i = 0;
    state.results = [];
    if (mode === 'daily' && saved.day === dayNo && saved.results?.length === ROUNDS) {
      state.results = saved.results;
      return finish(false);
    }
    started('name_the_cuisine', mode);
    round();
  }

  function round() {
    state.picked = '';
    draw();
    nudge(wrap);
  }

  function pick(slug: string) {
    const dish = state.dishes[state.i];
    state.picked = slug;
    const right = slug === dish.c;
    state.results.push({ n: dish.n, right });
    draw();
    const name = pool.cuisines[dish.c].name;
    announce(right ? `Right: ${dish.n}, from ${name}.` : `Not quite. It’s ${dish.n}, from ${name}.`);
    t.focus({ preventScroll: true });
  }

  function next() {
    state.i++;
    if (state.i < ROUNDS) round();
    else finish(true);
  }

  function finish(fresh: boolean) {
    const score = state.results.filter((r) => r.right).length;
    if (fresh) {
      if (state.mode === 'daily') finishDay(dayNo, state.results);
      completed('name_the_cuisine', state.mode, score, ROUNDS);
    }
    state.i = ROUNDS;
    draw();
    announce(`All five done. ${score} of ${ROUNDS} right.`);
    if (fresh) t.focus({ preventScroll: true });
  }

  const mark = (r: Result) => (r.right ? '✅' : '❌');

  function draw() {
    if (state.i >= ROUNDS) return drawCheck();
    const dish = state.dishes[state.i];
    const answered = !!state.picked;
    const cuisine = pool.cuisines[dish.c];
    const choice = (slug: string) => {
      const c = pool.cuisines[slug];
      const isRight = answered && slug === dish.c;
      const isWrongPick = answered && slug === state.picked && !isRight;
      const word = isRight ? (slug === state.picked ? 'Your pick: right' : 'Right answer') : isWrongPick ? 'Your pick' : '';
      return `<li><button type="button" data-cuisine="${esc(slug)}" class="${isRight ? 'right' : isWrongPick ? 'wrong' : ''}"${answered ? ' disabled' : ''}>
        <span>${esc(c.name)}</span>${word ? `<span class="mark-word">${word}</span>` : ''}</button></li>`;
    };
    t.innerHTML =
      ticketTop(`Order ${state.i + 1} of ${ROUNDS}`, state.mode, dayNo) +
      `<div class="layout">${photoHtml(dish, answered, ASK)}<div>
        ${answered ? `<h3>${esc(dish.n)}</h3><p class="from">from <a href="${esc(cuisine.href)}">${esc(cuisine.name)}</a></p>` : `<p class="ask" id="name-ask">Which cuisine is this from?</p>`}
        <ul class="choices" aria-label="Four cuisines">${state.choices[state.i].map(choice).join('')}</ul>
        ${
          answered
            ? `${quoteHtml(dish)}<p><a href="${esc(dish.href)}">More about ${esc(dish.n)}</a></p>
               <button type="button" class="play-btn name-next" id="name-next">${state.i + 1 < ROUNDS ? 'Next dish' : 'See my check'}</button>`
            : ''
        }
      </div></div>`;
    t.querySelectorAll<HTMLButtonElement>('[data-cuisine]').forEach((b) => b.addEventListener('click', () => pick(b.dataset.cuisine!)));
    $('name-next')?.addEventListener('click', next);
  }

  function drawCheck() {
    const score = state.results.filter((r) => r.right).length;
    const streak = state.mode === 'daily' && (saved.streak ?? 0) > 1 ? `<p class="note">${saved.streak} days in a row.</p>` : '';
    t.innerHTML =
      ticketTop('Your check', state.mode, dayNo) +
      `${score === ROUNDS ? `<span class="stamp">CHEF'S KISS</span>` : score >= 3 ? `<span class="stamp">WELL TRAVELED</span>` : ''}
      <ul class="rows">
        ${state.results.map((r, i) => `<li><span class="k"><span aria-hidden="true">${mark(r)}</span> ${checkDishHtml(state.dishes[i], pool, r.n)}</span><span class="v">${r.right ? 'Right' : 'Missed'}</span></li>`).join('')}
        <li class="total"><span class="k">Total</span><span class="v">${score} / ${ROUNDS}</span></li>
      </ul>
      ${streak}
      <div class="actions">
        ${state.mode === 'daily' ? `<button type="button" class="linkish" id="name-share">Copy my result</button>` : ''}
        <button type="button" class="linkish" id="name-practice">${state.mode === 'daily' ? 'Play a practice round' : 'Another practice round'}</button>
      </div>
      ${state.mode === 'daily' ? `<p class="note">Five new dishes tomorrow. Or place them on the globe in <a href="/play/dish-drop/">Dish drop</a>.</p>` : ''}`;
    $('name-share')?.addEventListener('click', (e) =>
      share(
        'name_the_cuisine',
        `Name the cuisine No. ${dayNo}: ${score} / ${ROUNDS}\n${state.results.map(mark).join('')}\nhttps://cookreference.com/play/name-the-cuisine/`,
        e.currentTarget as HTMLButtonElement,
      ),
    );
    $('name-practice').addEventListener('click', () => start('practice'));
  }

  $('name-loading').remove();
  wrap.hidden = false;
  start('daily');
}

loadPool()
  .then(play)
  .catch((err) => {
    console.error(err);
    const l = document.getElementById('name-loading');
    if (l) l.textContent = 'The game couldn’t load. Try reloading the page.';
  });
