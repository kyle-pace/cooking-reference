// The topic filter on Learn from: pick a topic and only the creators who teach it stay. One
// button is pressed at a time, like a set of radio buttons, but each is a plain button so it
// reads clearly with a screen reader. Clicks out to a creator are counted by links.ts.
import { track } from '../lib/track';
import './links';

const filter = document.querySelector<HTMLElement>('[data-topic-filter]');
if (filter) {
  const buttons = [...filter.querySelectorAll<HTMLButtonElement>('button[data-topic]')];
  const rows = [...document.querySelectorAll<HTMLElement>('.creators > li')];
  const count = filter.querySelector<HTMLElement>('[data-topic-count]')!;
  filter.hidden = false;

  function show(topic: string) {
    let shown = 0;
    for (const row of rows) {
      const hit = !topic || row.dataset.topics!.split(' ').includes(topic);
      row.hidden = !hit;
      if (hit) shown++;
    }
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.topic === topic));
    count.textContent = topic ? `${shown} of ${rows.length}` : '';
  }

  for (const b of buttons) {
    b.addEventListener('click', () => {
      show(b.dataset.topic!);
      if (b.dataset.topic) track('Changed Learn Topic', { topic: b.dataset.topic });
    });
  }
}
