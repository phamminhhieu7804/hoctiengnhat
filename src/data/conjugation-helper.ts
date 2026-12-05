import type { VerbConjugationItem } from './conjugation';

/**
 * Expands compact pipe-delimited verb rows (`id|lesson|group|masu|te|nai|dict|ta|meaning|kanji|exc|note`)
 * so Prettier keeps one concise line per verb entry under strict file line limits.
 */
export function parseVerbRows(rows: readonly string[]): VerbConjugationItem[] {
  return rows.map((row) => {
    const [id, lessonStr, grpStr, masu, te, nai, dict, ta, meaningVi, kanji, exc, noteVi] =
      row.split('|');
    return {
      id,
      lessonId: Number(lessonStr),
      group: Number(grpStr) as 1 | 2 | 3,
      masu,
      te,
      nai,
      dict,
      ta,
      meaningVi,
      kanji: kanji || undefined,
      isException: exc === '1' ? true : undefined,
      noteVi: noteVi || undefined
    };
  });
}
