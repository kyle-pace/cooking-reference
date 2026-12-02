// Courses I recommend: structured, paid or graded courses Kyle has taken or picked, shown at
// /learn/courses/. Only Kyle adds a course here, because each one is his recommendation: a
// shortlist from research is never published until he picks from it.
//
// Facts (format, what it covers, how you pay) are checked on the provider's own page and written
// in our own words. Prices change with sales, so the page says how you pay, not how much.

export interface Course {
  id: string;
  name: string;
  /** Who runs or teaches it. */
  by: string;
  /** The provider's own page for the course. */
  url: string;
  /** Online or in person, self-paced or live, and how you pay. One or two sentences. */
  format: string;
  /** What it teaches, one or two sentences, in our words. */
  teaches: string;
  /** Why it's worth it, in our words. */
  why: string;
  /** Kyle has taken it himself. */
  taken?: boolean;
  /** In Seattle, in person. */
  local?: boolean;
  /** The day the facts were last checked on the provider's page (YYYY-MM-DD). */
  checked: string;
}

export const courses: Course[] = [
  {
    id: 'rouxbe',
    name: 'Rouxbe',
    by: 'Rouxbe Online Culinary School',
    url: 'https://rouxbe.com/site/homecooking/',
    format:
      'Online video lessons you work through at your own pace. Buy a course once and keep it for life, or pay monthly for a membership.',
    teaches:
      'The basics in order, from your first knife cuts through stocks and soups, dressings, sauces and pan sauces, bread and pasta, and roasting and braising.',
    why: 'A real curriculum rather than a pile of videos: you cook each lesson in your own kitchen and send in your work for an instructor to grade.',
    taken: true,
    checked: '2026-12-02',
  },
];
