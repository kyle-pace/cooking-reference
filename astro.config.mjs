// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// Cooking reference is its own site at cooking.kylepace.net (since 2026-11-29), served from the
// root: pages in src/pages/, public files in public/. Its Worker owns that address as a Custom
// Domain (wrangler.jsonc). Before that it was a lab at kylepace.dev/cooking-reference/ and,
// briefly, kylepace.dev/cooking/; the Worker keeps those routes and public/_redirects sends
// every old address to the same page here with a 301.
export default defineConfig({
  site: 'https://cooking.kylepace.net',
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [sitemap()],
});
