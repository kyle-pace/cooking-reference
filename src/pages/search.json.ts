// What the home page's search box ranks: every entry in the reference, with the same fields the
// MCP server searches, so the box and the assistant find the same thing. Fetched once, on the
// first keystroke (src/scripts/home-search.ts). Urls are relative to keep it small.
import type { APIRoute } from 'astro';
import { ENTRIES, SITE } from '../mcp/reference';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      ENTRIES.map((e) => ({
        kind: e.kind,
        slug: e.slug,
        name: e.name,
        summary: e.summary,
        group: e.group,
        url: e.url.replace(SITE, ''),
        also: e.also,
        text: e.text,
      })),
    ),
    { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' } },
  );
