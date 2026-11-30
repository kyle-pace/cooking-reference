// Small helpers for foundations.json.
/** A ratio said in words: "3 parts Flour to 1 part Water". */
export function formatPer(parts: { name: string; per: number }[]): string {
  return parts.map((p) => `${p.per} ${p.per === 1 ? 'part' : 'parts'} ${p.name.toLowerCase()}`).join(' to ');
}
