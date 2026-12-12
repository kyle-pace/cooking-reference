// Related links that go both ways. A guide lists the pages it relates to by hand, and most of
// those links were one-way (Deglazing was linked from five guides and linked to none). This adds
// the reverse: after a page's own links come the pages that link to it, each once, up to a cap.
// Used by the guide pages, the MCP answers and foundations.json (src/data/foundations.ts), and
// by the guide pages' "Gear for this" (the reverse of each piece of gear's related links).

/**
 * Every page's links in both directions.
 * @param {{ href: string, name: string, summary: string, related: { name: string, note: string, href: string }[] }[]} pages
 * @param {number} [cap] the most links one page shows
 * @returns {Map<string, { name: string, note: string, href: string }[]>} keyed by page href
 */
export function bothWays(pages, cap = 8) {
  const back = new Map();
  for (const p of pages)
    for (const r of p.related) {
      if (r.href === p.href) continue;
      if (!back.has(r.href)) back.set(r.href, []);
      back.get(r.href).push({ name: p.name, note: p.summary, href: p.href });
    }
  const out = new Map();
  for (const p of pages) {
    const seen = new Set([p.href]);
    const list = [];
    for (const x of [...p.related, ...(back.get(p.href) ?? [])]) {
      if (seen.has(x.href) || list.length >= cap) continue;
      seen.add(x.href);
      list.push(x);
    }
    out.set(p.href, list);
  }
  return out;
}

/**
 * The reverse of other pages' related links: for each linked href, the pages that link to it.
 * @param {{ href: string, name: string, summary: string, related: { href: string }[] }[]} from
 * @returns {Map<string, { name: string, note: string, href: string }[]>}
 */
export function linkedFrom(from) {
  const out = new Map();
  for (const p of from)
    for (const r of p.related) {
      if (!out.has(r.href)) out.set(r.href, []);
      if (!out.get(r.href).some((x) => x.href === p.href)) out.get(r.href).push({ name: p.name, note: p.summary, href: p.href });
    }
  return out;
}
