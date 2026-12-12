// The privacy page's switch for counting visits. It uses kp-design's own opt-out, the one
// startAnalytics reads, so switching it off stops Amplitude on this page and every later one.
// Global Privacy Control and Do Not Track already stop it; the switch says so and stays off.
import { isOptedOut, setOptOut } from 'kp-design/analytics';

const box = document.querySelector<HTMLDivElement>('[data-opt]');
const input = document.querySelector<HTMLInputElement>('[data-opt-box]');
const status = document.querySelector<HTMLElement>('[data-opt-status]');
const noJs = document.querySelector<HTMLElement>('[data-opt-nojs]');

function browserSaysNo(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === '1';
}

function show(announce = false) {
  if (!input || !status) return;
  const text = browserSaysNo()
    ? 'Your browser asks sites not to track you, so nothing is counted here whatever this says.'
    : input.checked
      ? 'Your visits are counted.'
      : 'Your visits aren’t counted in this browser.';
  // The status line is a live region: only change it on a click, so it isn't read out on load.
  if (announce || !status.textContent) status.textContent = text;
}

if (box && input && status) {
  if (browserSaysNo()) {
    input.checked = false;
    input.disabled = true;
  } else {
    input.checked = !isOptedOut();
  }
  input.addEventListener('change', () => {
    setOptOut(!input.checked);
    show(true);
  });
  box.hidden = false;
  if (noJs) noJs.hidden = true;
  show();
}
