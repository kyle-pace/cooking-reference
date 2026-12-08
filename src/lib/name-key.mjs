// One key for the names of one ingredient, so the lists show it once: "Apples" and "Apple",
// "Anchovies as food" and "Anchovy", "Corn starch" and "Cornstarch", "Amba (condiment)" and
// "Amba" all give the same key. Shared by the build script that merges the globe's ingredients
// (scripts/explorer-pages-lib.mjs) and the pages that list them (src/data/ingredients.ts).

/** A name as a cook reads it: no Wikipedia bracket, no "as food", no underscores. */
export function cookName(name) {
  return String(name)
    .replace(/_/g, ' ')
    .replace(/\s*\(.*?\)/g, '')
    .replace(/\s+as food$/i, '')
    .trim();
}

/** The last word singular: "anchovies" "anchovy", "tomatoes" "tomato", "peaches" "peach", "leeks" "leek". */
function singular(word) {
  if (/eaves$/.test(word)) return word.slice(0, -3) + 'f';
  if (/ies$/.test(word)) return word.slice(0, -3) + 'y';
  if (/(?:oes|ches|shes|sses|xes)$/.test(word)) return word.slice(0, -2);
  if (/[^su]s$/.test(word)) return word.slice(0, -1);
  return word;
}

export function nameKey(name) {
  const words = cookName(name)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  if (!words.length) return '';
  words[words.length - 1] = singular(words[words.length - 1]);
  return words.join('');
}
