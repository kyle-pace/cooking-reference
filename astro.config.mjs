// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// This lab lives at kylepace.dev/cooking/. It's its own Worker, mounted on that path by
// the routes in wrangler.jsonc; the hub (kyle-pace/kylepace.dev) serves everything else
// on the domain, including the favicon, robots.txt and the privacy page.
// Everything this site serves sits under /cooking/: pages in src/pages/cooking/,
// public files in public/cooking/, and built assets at /cooking/_astro/. (Astro's
// `base` option isn't used: with the Cloudflare adapter it serves files from the wrong
// folder.)
// Until 2026-11-29 it lived at /cooking-reference/; wrangler.jsonc keeps those routes and
// public/_redirects sends them here with a 301.
export default defineConfig({
  site: 'https://kylepace.dev',
  build: { assets: 'cooking/_astro' },
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
});
