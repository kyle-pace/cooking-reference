type Link = { name: string; note: string; href: string };
export function bothWays(pages: { href: string; name: string; summary: string; related: Link[] }[], cap?: number): Map<string, Link[]>;
export function linkedFrom(from: { href: string; name: string; summary: string; related: { href: string }[] }[]): Map<string, Link[]>;
