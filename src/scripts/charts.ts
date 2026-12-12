// The two small tools on /charts/conversions/: a temperature converter (type in either box) and a pan
// switcher (the recipe's pan and yours, and how much to scale by). Both stay hidden without
// JavaScript; the tables around them say the same thing.
import { track } from '../lib/track';

const round = (x: number) => Math.round(x * 10) / 10;

const temp = document.querySelector<HTMLFormElement>('[data-temp]');
if (temp) {
  temp.hidden = false;
  temp.addEventListener('submit', (e) => e.preventDefault());
  const fIn = temp.querySelector<HTMLInputElement>('[data-unit="f"]')!;
  const cIn = temp.querySelector<HTMLInputElement>('[data-unit="c"]')!;
  let timer = 0;
  temp.addEventListener('input', (e) => {
    const from = e.target as HTMLInputElement;
    const v = from.valueAsNumber;
    const other = from === fIn ? cIn : fIn;
    other.value = Number.isFinite(v) ? String(round(from === fIn ? ((v - 32) * 5) / 9 : (v * 9) / 5 + 32)) : '';
    window.clearTimeout(timer);
    // Once typing stops: which way people convert, never the number.
    if (Number.isFinite(v)) timer = window.setTimeout(() => track('Converted Temperature', { from_unit: from.dataset.unit }), 1500);
  });
}

const pans = document.querySelector<HTMLFormElement>('[data-pans]');
if (pans) {
  pans.hidden = false;
  pans.addEventListener('submit', (e) => e.preventDefault());
  const from = pans.querySelector<HTMLSelectElement>('[name="from"]')!;
  const to = pans.querySelector<HTMLSelectElement>('[name="to"]')!;
  const out = pans.querySelector<HTMLElement>('[data-pans-answer]')!;
  const show = () => {
    const k = Number(to.value) / Number(from.value);
    const pct = Math.round(k * 100);
    out.textContent =
      Math.abs(k - 1) < 0.1
        ? 'About the same size: use the recipe as it is, and start checking a little early.'
        : k > 1
          ? `Your pan is ${pct}% of the recipe’s. Make ${round(k)} times the recipe to fill it to the same depth.`
          : `Your pan is ${pct}% of the recipe’s. Make ${round(k)} times the recipe, or it will sit deeper and may overflow.`;
  };
  show();
  pans.addEventListener('change', () => {
    show();
    const id = (s: HTMLSelectElement) => s.selectedOptions[0]?.dataset.pan;
    track('Changed Pan Size', { from_pan: id(from), to_pan: id(to) });
  });
}
