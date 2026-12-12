// Dish drop (/play/dish-drop/): five dish photos a day; drop a pin on the globe where each one is
// from, or type a country. Points by distance (src/lib/play.ts). Ported from the prototype in
// kyle-pace/world-cuisines (drop.html, 2026-11-10). The globe is globe.gl, the same copy the
// globe page uses (/globe/app/vendor/), loaded only on this page.
import { ROUNDS, FULL, HINT_CAP, dayNumber, dropScore, dropSquare, pickDishes, rng, countryKey, countryNames, type PlayDish, type PlayPool } from '../lib/play';
import { $, announce, checkDishHtml, completed, esc, fmt, loadPool, nudge, photoHtml, quoteHtml, savedFor, share, started, ticketTop, type Mode } from './play-common';
import { track } from '../lib/track';

const FIRST_DAY = new Date(2026, 11, 6); // No. 1: December 6, 2026, the day it came to the reference (the prototype's November days were never public)
const ASK = 'Photo of the dish to place on the map';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = $('drop-stage');
const isPhone = () => stage.clientWidth <= 720;
const rad = (x: number) => (x * Math.PI) / 180;
const distText = (d: number) => (d < 100 ? 'Right on it' : `${fmt(Math.round(d / 10) * 10)} km (${fmt(Math.round((d * 0.621371) / 10) * 10)} mi)`);

type Result = { n: string; s: number; d: number; hint: boolean };
type Guess = { loc: [number, number]; iso: string | null };

function loadGlobeGl(): Promise<any> {
  return new Promise((resolve, reject) => {
    if ((window as any).Globe) return resolve((window as any).Globe);
    const s = document.createElement('script');
    s.src = '/globe/app/vendor/globe.gl.min.js';
    s.onload = () => resolve((window as any).Globe);
    s.onerror = () => reject(new Error("The globe didn't load."));
    document.head.append(s);
  });
}

async function main() {
  const [pool, countries, Globe] = await Promise.all([
    loadPool(),
    fetch('/globe/app/data/countries.geojson').then((r) => r.json()),
    loadGlobeGl(),
  ]);
  play(pool, countries, Globe);
}

function play(pool: PlayPool, countries: any, Globe: any) {
  const places = pool.places;
  const dayNo = dayNumber(FIRST_DAY);
  const isoOf = (p: any): string => [p.ISO_A3_EH, p.ADM0_A3].find((c: string) => places[c]) || p.ADM0_A3;
  const land = countries.features.filter((f: any) => f.properties.ADM0_A3 !== 'ATA');
  const byName = countryNames(places);
  $('drop-countries').innerHTML = Object.values(places)
    .map((p) => p.n)
    .sort()
    .map((n) => `<option value="${esc(n)}">`)
    .join('');
  const { saved, finishDay } = savedFor<Result>('dishdrop:v1');

  // --- The globe ------------------------------------------------------------------------
  let hover: any = null;
  const state = { mode: 'daily' as Mode, dishes: [] as PlayDish[], i: 0, results: [] as Result[], guess: null as Guess | null, hinted: false, phase: 'guess' as 'guess' | 'reveal' | 'done' };
  const world = Globe({ animateIn: !reduceMotion })($('drop-globe'))
    .backgroundColor('#0b0d10')
    .showAtmosphere(true)
    .atmosphereColor('#5f7a66')
    .atmosphereAltitude(0.12)
    .polygonsData(land)
    .polygonAltitude((f: any) => (f === hover ? 0.012 : 0.006))
    .polygonCapColor((f: any) => (f === hover ? '#4a544b' : '#353b36'))
    .polygonSideColor(() => 'rgba(11,13,16,0.9)')
    .polygonStrokeColor(() => '#0b0d10')
    .polygonsTransitionDuration(reduceMotion ? 0 : 200)
    .polygonLabel((f: any) => (state.phase !== 'guess' || matchMedia('(hover: none)').matches ? '' : `<div class="drop-tip">${esc(f.properties.NAME)}</div>`))
    .onPolygonHover((f: any) => {
      hover = state.phase === 'guess' ? f : null;
      world.polygonAltitude(world.polygonAltitude()).polygonCapColor(world.polygonCapColor());
    })
    .onPolygonClick((f: any, _e: unknown, at: any) => at && setGuess([at.lat, at.lng], isoOf(f.properties)))
    .onGlobeClick((at: any) => setGuess([at.lat, at.lng], null))
    .htmlElementsData([])
    .htmlLat((m: any) => m.loc[0])
    .htmlLng((m: any) => m.loc[1])
    .htmlAltitude(0.01)
    .htmlElement((m: any) => Object.assign(document.createElement('div'), { className: 'flag ' + m.cls, textContent: m.label }))
    .arcsData([])
    .arcColor(() => '#9fc5a7')
    .arcStroke(0.7)
    .arcAltitudeAutoScale(0.35)
    .arcDashLength(0.5)
    .arcDashGap(0.12)
    .arcDashAnimateTime(reduceMotion ? 0 : 1800);
  world.globeMaterial().color.set('#141816');
  world.globeMaterial().shininess = 2;
  world.controls().enableDamping = true;
  // No zooming, so a mouse wheel over the globe still scrolls the page (the game flies the globe in and out itself)
  world.controls().enableZoom = false;
  const alt = () => (isPhone() ? 2.6 : 2.0);
  const fly = (pov: object, ms = 900) => world.pointOfView(pov, reduceMotion ? 0 : ms);
  const resize = () => {
    world.width(stage.clientWidth).height(stage.clientHeight);
    stage.style.setProperty('--stage-h', stage.clientHeight + 'px');
  };
  new ResizeObserver(resize).observe(stage);
  resize();
  // The ticket covers the top left (the top on phones), so aim the globe away from it
  const aim = ([lat, lng]: [number, number], altitude: number) =>
    fly({ lat: lat + (isPhone() ? altitude * 9 : 0), lng: lng - (isPhone() ? 0 : altitude * 6), altitude });
  $('drop-loading').remove();
  $('drop-ticket-wrap').hidden = false;

  // --- The game -------------------------------------------------------------------------
  function start(mode: Mode) {
    state.mode = mode;
    state.dishes = pickDishes(pool.dishes, rng(mode === 'daily' ? dayNo * 7919 : Math.floor(Math.random() * 2 ** 31)));
    state.i = 0;
    state.results = [];
    if (mode === 'daily' && saved.day === dayNo && saved.results?.length === ROUNDS) {
      state.results = saved.results;
      return finish(false);
    }
    started('dish_drop', mode);
    round();
  }

  function round() {
    Object.assign(state, { guess: null, hinted: false, phase: 'guess' });
    world.htmlElementsData([]).arcsData([]);
    fly({ lat: 20, lng: ((state.i * 97 + dayNo * 41) % 360) - 180, altitude: alt() }, 1200);
    drawTicket();
    drawControls();
    status('Drag to turn the globe. Click or tap to drop your pin, or type a country.');
    nudge($('drop-ticket-wrap'));
  }

  function setGuess(loc: [number, number], iso: string | null, typed = false) {
    if (state.phase !== 'guess') return;
    state.guess = { loc, iso };
    world.htmlElementsData([{ loc, cls: 'you', label: 'Your pin' }]);
    const where = iso && places[iso] ? places[iso].n : 'the ocean';
    $<HTMLButtonElement>('drop-lock').disabled = false;
    if (!typed) $<HTMLInputElement>('drop-country').value = iso && places[iso] ? places[iso].n : '';
    status(`Pin in ${where}. Move it or lock it in.`);
    announce(`Pin dropped in ${where}.`);
  }

  function lockIn() {
    const dish = state.dishes[state.i];
    const guess = state.guess!;
    const { d, s } = dropScore(dish, guess, state.hinted);
    state.results.push({ n: dish.n, s, d: Math.round(d), hint: state.hinted });
    state.phase = 'reveal';
    hover = null;
    world.polygonCapColor(world.polygonCapColor());
    const cuisine = pool.cuisines[dish.c];
    world.htmlElementsData([
      { loc: guess.loc, cls: 'you', label: 'Your pin' },
      { loc: dish.loc, cls: 'here', label: cuisine.name.replace(/ cuisine$/, '') },
    ]);
    world.arcsData(d < 100 ? [] : [{ startLat: guess.loc[0], startLng: guess.loc[1], endLat: dish.loc[0], endLng: dish.loc[1] }]);
    // Frame both pins
    const toXYZ = ([lat, lng]: [number, number]) => [Math.cos(rad(lat)) * Math.cos(rad(lng)), Math.cos(rad(lat)) * Math.sin(rad(lng)), Math.sin(rad(lat))];
    const [x1, y1, z1] = toXYZ(guess.loc);
    const [x2, y2, z2] = toXYZ(dish.loc);
    const r = Math.hypot(x1 + x2, y1 + y2, z1 + z2);
    const mid: [number, number] = r < 1e-6 ? dish.loc : [(Math.asin((z1 + z2) / r) * 180) / Math.PI, (Math.atan2(y1 + y2, x1 + x2) * 180) / Math.PI];
    aim(mid, Math.min(2.6, Math.max(0.9, d / 3500 + 0.7)));
    drawTicket({ d, s });
    drawControls();
    status('');
    announce(`It's ${dish.n}, from ${cuisine.name}. ${distText(d)} away. ${fmt(s)} points.`);
    $('drop-ticket').focus({ preventScroll: true });
  }

  function next() {
    state.i++;
    if (state.i < ROUNDS) round();
    else finish(true);
  }

  function finish(fresh: boolean) {
    state.phase = 'done';
    world.htmlElementsData([]).arcsData([]);
    const total = state.results.reduce((a, r) => a + r.s, 0);
    if (fresh) {
      if (state.mode === 'daily') finishDay(dayNo, state.results);
      completed('dish_drop', state.mode, total, FULL * ROUNDS);
    }
    drawTicket();
    drawControls();
    status('');
    announce(`All five done. ${fmt(total)} of ${fmt(FULL * ROUNDS)} points.`);
    if (fresh) $('drop-ticket').focus({ preventScroll: true });
  }

  // --- Drawing ----------------------------------------------------------------------------
  function drawTicket(res?: { d: number; s: number }) {
    const t = $('drop-ticket');
    const dish = state.dishes[state.i];
    if (state.phase === 'guess') {
      t.innerHTML =
        ticketTop(`Order ${state.i + 1} of ${ROUNDS}`, state.mode, dayNo) +
        `<div class="layout">${photoHtml(dish, false, ASK)}<div>
        <p class="ask">Where is this from?</p>
        ${
          state.hinted
            ? `<p><b>${esc(dish.n)}</b></p><p class="note">Worth up to ${fmt(HINT_CAP)} now.</p>`
            : `<button type="button" class="linkish" id="drop-hint">Show its name</button><p class="note">Halves the most you can score.</p>`
        }
      </div></div>`;
      $('drop-hint')?.addEventListener('click', () => {
        state.hinted = true;
        track('Opened Hint', { game: 'dish_drop' });
        drawTicket();
        announce(`It's ${dish.n}.`);
        $('drop-ticket').focus({ preventScroll: true });
      });
    } else if (state.phase === 'reveal' && res) {
      const cuisine = pool.cuisines[dish.c];
      t.innerHTML =
        ticketTop(`Order ${state.i + 1} of ${ROUNDS}`, state.mode, dayNo) +
        `<div class="layout">${photoHtml(dish, true, ASK)}<div>
        <h3>${esc(dish.n)}</h3>
        <p class="from">from <a href="${esc(cuisine.href)}">${esc(cuisine.name)}</a></p></div></div>
        <ul class="rows">
          <li><span class="k">Your pin</span><span class="v">${esc(distText(res.d))}</span></li>
          <li><span class="k">Points${state.hinted ? ' (name shown)' : ''}</span><span class="v">${fmt(res.s)}</span></li>
        </ul>
        <p><a href="${esc(dish.href)}">More about ${esc(dish.n)}</a></p>
        ${quoteHtml(dish)}`;
    } else {
      const total = state.results.reduce((a, r) => a + r.s, 0);
      const streak = state.mode === 'daily' && (saved.streak ?? 0) > 1 ? `<p class="note">${saved.streak} days in a row.</p>` : '';
      t.innerHTML =
        ticketTop('Your check', state.mode, dayNo) +
        `${total >= 20000 ? `<span class="stamp">CHEF'S KISS</span>` : total >= 12500 ? `<span class="stamp">WELL TRAVELED</span>` : ''}
        <ul class="rows">
          ${state.results.map((r, i) => `<li><span class="k"><span aria-hidden="true">${dropSquare(r.s)}</span> ${checkDishHtml(state.dishes[i], pool, r.n)}</span><span class="v">${fmt(r.s)}</span></li>`).join('')}
          <li class="total"><span class="k">Total</span><span class="v">${fmt(total)} / ${fmt(FULL * ROUNDS)}</span></li>
        </ul>
        ${streak}
        <div class="actions">
          ${state.mode === 'daily' ? `<button type="button" class="linkish" id="drop-share">Copy my result</button>` : ''}
          <button type="button" class="linkish" id="drop-practice">${state.mode === 'daily' ? 'Play a practice round' : 'Another practice round'}</button>
        </div>
        ${state.mode === 'daily' ? `<p class="note">Five new dishes tomorrow.</p>` : ''}`;
      $('drop-share')?.addEventListener('click', (e) =>
        share(
          'dish_drop',
          `Dish drop No. ${dayNo}: ${fmt(total)} / ${fmt(FULL * ROUNDS)}\n${state.results.map((r) => dropSquare(r.s)).join('')}\nhttps://cookreference.com/play/dish-drop/`,
          e.currentTarget as HTMLButtonElement,
        ),
      );
      $('drop-practice').addEventListener('click', () => start('practice'));
    }
    t.scrollTop = 0;
  }

  function drawControls() {
    const c = $<HTMLFormElement>('drop-controls');
    if (state.phase === 'guess') {
      c.innerHTML = `<label class="sr" for="drop-country">Type a country</label>
        <input id="drop-country" list="drop-countries" placeholder="Or type a country" enterkeyhint="go">
        <button class="play-btn" id="drop-lock" type="submit" disabled>Lock in</button>`;
      const input = $<HTMLInputElement>('drop-country');
      const fromInput = () => {
        const iso = byName.get(countryKey(input.value));
        if (iso) {
          setGuess(places[iso].loc, iso, true);
          aim(places[iso].loc, 1.6);
        }
        return iso;
      };
      input.addEventListener('change', fromInput);
      // Lock in works as soon as there's something typed, so a name we don't know gets an answer.
      input.addEventListener('input', () => {
        $<HTMLButtonElement>('drop-lock').disabled = !state.guess && !input.value.trim();
      });
      c.onsubmit = (e) => {
        e.preventDefault();
        const typed = countryKey(input.value);
        const already = state.guess?.iso && byName.get(typed) === state.guess.iso;
        if (typed && !already && !fromInput()) {
          status('Pick a country from the list, or drop a pin on the globe.');
          announce('No country by that name. Pick one from the list.');
          return;
        }
        if (state.guess) lockIn();
      };
    } else if (state.phase === 'reveal') {
      c.innerHTML = `<button class="play-btn" id="drop-next" type="submit">${state.i + 1 < ROUNDS ? 'Next dish' : 'See my check'}</button>`;
      c.onsubmit = (e) => {
        e.preventDefault();
        next();
      };
    } else {
      c.innerHTML = '';
      c.onsubmit = null;
    }
  }

  const status = (s: string) => ($('drop-status').textContent = s);

  start('daily');
}

main().catch((err) => {
  console.error(err);
  const l = document.getElementById('drop-loading');
  if (l) l.innerHTML = 'Dish drop couldn’t load. Try reloading the page, or play <a href="/play/name-the-cuisine/">Name the cuisine</a>.';
});
