import { KANJI_BQ_U1_3 } from './kanji-bq-u1-3';
import { KANJI_BQ_U4_6 } from './kanji-bq-u4-6';
import { KANJI_BQ_U7_10 } from './kanji-bq-u7-10';
import { KANJI_BQ_U11_13 } from './kanji-bq-u11-13';
import { KANJI_BQ_U14_16 } from './kanji-bq-u14-16';
import { KANJI_BQ_U17_20 } from './kanji-bq-u17-20';

export interface KanjiBookQuizItem {
  readonly id: string;
  readonly unitId: number;
  readonly section: 'reading' | 'writing';
  readonly promptJa: string;
  readonly readingHint?: string;
  readonly answer: string;
  readonly distractors: readonly string[];
  readonly noteVi: string;
}

export type BookQuizTuple = readonly [
  unitId: number,
  section: 'reading' | 'writing',
  promptJa: string,
  answer: string,
  distractors: readonly string[],
  noteVi: string,
  readingHint?: string
];

export function expandBookQuizzes(rows: readonly BookQuizTuple[]): KanjiBookQuizItem[] {
  return rows.map(([unitId, section, promptJa, answer, distractors, noteVi, readingHint], i) => ({
    id: `kjbook-u${unitId}-${i + 1}`,
    unitId,
    section,
    promptJa,
    readingHint,
    answer,
    distractors,
    noteVi
  }));
}

export const ALL_KANJI_BOOK_QUIZZES: readonly KanjiBookQuizItem[] = expandBookQuizzes([
  ...KANJI_BQ_U1_3,
  ...KANJI_BQ_U4_6,
  ...KANJI_BQ_U7_10,
  ...KANJI_BQ_U11_13,
  ...KANJI_BQ_U14_16,
  ...KANJI_BQ_U17_20
]);

export function getBookQuizByUnit(unitId: number): KanjiBookQuizItem[] {
  return ALL_KANJI_BOOK_QUIZZES.filter((q) => q.unitId === unitId);
}
