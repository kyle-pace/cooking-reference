// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Cooking Reference is its own site at cookreference.com (since 2026-12-10; it was at
// cooking.kylepace.net from 2026-11-29, turned off without redirects), served from the
// root: pages in src/pages/, public files in public/. Its Worker owns that address as a Custom
// Domain (wrangler.jsonc). It was a lab at kylepace.dev/cooking-reference/ until 2026-11-29;
// those old addresses were dropped without redirects.
// The sitemap lists only pages meant to be found. A page that asks not to be indexed (a cuisine
// the reference has nothing of its own about yet, the 404 page) is left out, so the sitemap and
// the page don't tell Google opposite things. The filter reads each built page, so any page that
// gets `noindex` later is left out too. Built pages are in dist/client/ (the Cloudflare adapter).
const built = new URL('./dist/client/', import.meta.url);
const asksNotToBeIndexed = (page) => {
  const path = new URL(page).pathname.replace(/^\//, '');
  try {
    const html = readFileSync(new URL(`${path}${path === '' || path.endsWith('/') ? 'index.html' : ''}`, built), 'utf8');
    return /<meta name="robots" content="[^"]*noindex/i.test(html);
  } catch {
    return false;
  }
};

const redirects = {
  name: 'moved-ingredients',
  hooks: { 'astro:config:setup': ({ injectRoute }) => injectRoute({ pattern: '/_redirects', entrypoint: './src/lib/redirects.ts', prerender: true }) },
};

export default defineConfig({
  site: 'https://cookreference.com',
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [redirects, sitemap({ filter: (page) => !asksNotToBeIndexed(page) })],
});
