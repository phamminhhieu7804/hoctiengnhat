import type { KanjiEntry } from '../../types/kanji';

export type KanjiTuple = readonly [
  char: string,
  lessonIds: readonly number[],
  hanViet: string,
  onyomi: readonly string[],
  kunyomi: readonly string[],
  meaningVi: string,
  strokeCount: number
];

/**
 * Expands compact Kanji tuples into strictly typed KanjiEntry objects.
 */
export function buildKanjiList(tuples: readonly KanjiTuple[]): KanjiEntry[] {
  return tuples.map(([char, lessonIds, hanViet, onyomi, kunyomi, meaningVi, strokeCount]) => ({
    char,
    lessonIds,
    hanViet,
    onyomi,
    kunyomi,
    meaningVi,
    strokeCount
  }));
}
