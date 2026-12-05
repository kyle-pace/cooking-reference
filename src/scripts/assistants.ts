// The Add to Claude and Copy address buttons in the About page's "Ask your AI assistant" section.
// The events say whether people find the MCP server and try to connect it, the same two events
// Recipe Aha's page sends. `added_from` names the page. Never anything typed.
import { track } from '../lib/track';

const from = 'about';

document.querySelectorAll<HTMLAnchorElement>('a[data-add-to-claude]').forEach((a) =>
  a.addEventListener('click', () => track('Opened Add to Claude', { added_from: from })),
);

// Copies the address and says so in the status beside the button, which screen readers announce.
document.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((button) =>
  button.addEventListener('click', async () => {
    const status = button.parentElement!.querySelector<HTMLElement>('[data-copy-status]')!;
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
      status.textContent = 'Copied';
      track('Copied MCP Address', { added_from: from });
    } catch {
      status.textContent = 'Couldn’t copy here. Select the address and copy it yourself.';
    }
    window.setTimeout(() => (status.textContent = ''), 4000);
  }),
);
