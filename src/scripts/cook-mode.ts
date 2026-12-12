// Cook mode on technique and coffee pages: bigger steps, the reading set aside, and the screen
// kept awake where the browser allows it (the Screen Wake Lock API). Steps can be ticked off in
// any mode; nothing is saved. Without JavaScript the button stays hidden. The button is a toggle:
// its name stays "Cook mode" and aria-pressed says whether it's on (guide.css marks the on state
// with a tick as well as the color).
import { track } from '../lib/track';

const button = document.querySelector<HTMLButtonElement>('[data-cook-mode]');
const page = document.querySelector<HTMLElement>('[data-foundation]');
let lock: { release(): Promise<void> } | null = null;

async function keepAwake(on: boolean) {
  try {
    const wl = (navigator as Navigator & { wakeLock?: { request(type: 'screen'): Promise<{ release(): Promise<void> }> } }).wakeLock;
    if (on && wl) lock = await wl.request('screen');
    else if (!on && lock) (await lock.release(), (lock = null));
  } catch {
    // Not allowed here (low battery, an old browser): cook mode still works, the screen may sleep.
  }
}

if (button && page) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    document.documentElement.classList.toggle('cook-mode', on);
    keepAwake(on);
    if (on) {
      document.getElementById('steps-h')?.scrollIntoView({ block: 'start' });
      track('Started Cook Mode', { foundation: page.dataset.foundation, opened_from: page.dataset.kind });
    }
  });
  // The wake lock drops when the tab is hidden; take it back when the cook returns.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && document.documentElement.classList.contains('cook-mode')) keepAwake(true);
  });
}
