// Types for the parts of recipe-picks-lib.mjs the site reads at build time (src/data/recipe-picks.ts).
export function fold(s: string): string;
export function matcher(words: string[]): (folded: string) => boolean;
export function notMatcher(not: string[] | undefined): (folded: string) => boolean;
