// What the home page's search box ranks: every entry in the reference, with the same fields the
// MCP server searches, so the box and the assistant find the same thing. Fetched once, on the
// first keystroke (src/scripts/home-search.ts). Urls are relative to keep it small.
import type { APIRoute } from 'astro';
import { ENTRIES, SITE } from '../mcp/reference';
import { charts, chartHref } from '../data/charts';

// The kitchen charts on /charts/, one entry each, so "roasting times" or "cups to grams" lands on
// the right table. Only the home box has them; the MCP server doesn't answer with charts yet.
const CHARTS = charts.map((c) => ({
  kind: 'chart',
  slug: c.id,
  name: c.name,
  summary: c.lead,
  group: 'Charts',
  url: chartHref(c.id),
  also: [...c.also, 'Chart', 'Charts'],
  // A little below the guides, so "how do I braise short ribs" still opens Braising first.
  weight: -5,
  // Group names only: every cut's name would pull "how do I braise short ribs" off the guide.
  text: c.groups.map((g) => g.name ?? '').join(' '),
}));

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
      })).concat(CHARTS),
    ),
    { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' } },
  );
