import { KANJI_BQ_U1_3 } from './kanji-bq-u1-3';
import { KANJI_BQ_U4_6 } from './kanji-bq-u4-6';
import { KANJI_BQ_U7_10 } from './kanji-bq-u7-10';
import { KANJI_BQ_U11_13 } from './kanji-bq-u11-13';
import { KANJI_BQ_U14_16 } from './kanji-bq-u14-16';
import { KANJI_BQ_U17_20 } from './kanji-bq-u17-20';
import { KANJI_WB_L01_08, type KanjiWorkbookTuple } from './kanji-wb-l01-08';
import { KANJI_WB_L09_16 } from './kanji-wb-l09-16';
import { KANJI_WB_L17_25 } from './kanji-wb-l17-25';
import { LESSON_TO_KANJI_UNIT, N5_CORE_KANJI_BY_LESSON } from './n5-core-kanji';

export interface KanjiBookQuizItem {
  readonly id: string;
  readonly unitId: number;
  readonly lessonIds?: readonly number[];
  readonly sourceBook?: 'kanji-hoc' | 'bt-chuhan';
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
    sourceBook: 'kanji-hoc',
    section,
    promptJa,
    readingHint,
    answer,
    distractors,
    noteVi
  }));
}

function expandWorkbookQuizzes(rows: readonly KanjiWorkbookTuple[]): KanjiBookQuizItem[] {
  return rows.map(
    ([lessonIds, section, promptJa, answer, distractors, noteVi, readingHint], i) => ({
      id: `kjwb-l${lessonIds[0] ?? 1}-${i + 1}`,
      unitId: LESSON_TO_KANJI_UNIT[lessonIds[0] ?? 1] ?? 1,
      lessonIds,
      sourceBook: 'bt-chuhan',
      section,
      promptJa,
      readingHint,
      answer,
      distractors,
      noteVi
    })
  );
}

export const ALL_KANJI_BOOK_QUIZZES: readonly KanjiBookQuizItem[] = expandBookQuizzes([
  ...KANJI_BQ_U1_3,
  ...KANJI_BQ_U4_6,
  ...KANJI_BQ_U7_10,
  ...KANJI_BQ_U11_13,
  ...KANJI_BQ_U14_16,
  ...KANJI_BQ_U17_20
]);

export const ALL_KANJI_WORKBOOK_QUIZZES: readonly KanjiBookQuizItem[] = expandWorkbookQuizzes([
  ...KANJI_WB_L01_08,
  ...KANJI_WB_L09_16,
  ...KANJI_WB_L17_25
]);

export function getBookQuizByUnit(unitId: number): KanjiBookQuizItem[] {
  return ALL_KANJI_BOOK_QUIZZES.filter((q) => q.unitId === unitId);
}

/** Returns authentic Kanji exercises for a Minna lesson (1..25) combining Bài Tập Chữ Hán + Sách Kanji bài học. */
export function getBookQuizByLesson(lessonId: number): KanjiBookQuizItem[] {
  const wbItems = ALL_KANJI_WORKBOOK_QUIZZES.filter((q) => q.lessonIds?.includes(lessonId));
  const lessonChars = new Set(N5_CORE_KANJI_BY_LESSON[lessonId] ?? []);
  const unitItems = ALL_KANJI_BOOK_QUIZZES.filter(
    (q) =>
      q.unitId === LESSON_TO_KANJI_UNIT[lessonId] &&
      [...q.promptJa, ...q.answer].some((ch) => lessonChars.has(ch))
  );
  return [...wbItems, ...unitItems];
}
