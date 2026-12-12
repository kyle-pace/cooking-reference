// Wikipedia intros by article title (src/data/intros.json, written by npm run intros). Build-time
// only: the pages are prerendered, so the file never reaches a browser.
import intros from './intros.json';

const byTitle = intros as Record<string, string>;
export const introFor = (title: string): string | undefined => byTitle[title];

export { cleanDesc } from '../lib/clean-desc.mjs';
