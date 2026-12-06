// A to Z groups for the long indexes (ingredients, dishes): by the name's first letter with its
// accent dropped ("Ćevapi" under C); a name that starts with anything else goes under "#".
export function letterOf(name: string): string {
  const c = name.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
}
export function byLetter<T>(items: T[], name: (t: T) => string): { letter: string; items: T[] }[] {
  const map = new Map<string, T[]>();
  for (const t of items) {
    const l = letterOf(name(t));
    if (!map.has(l)) map.set(l, []);
    map.get(l)!.push(t);
  }
  return [...map.entries()]
    .sort(([a], [b]) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b)))
    .map(([letter, items]) => ({ letter, items: items.sort((a, b) => name(a).localeCompare(name(b), 'en')) }));
}
