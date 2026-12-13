import type { KanjiEntry } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';
import { ALL_VOCAB } from '../vocab';
import { KANJI_GROUP_1 } from './kanji-g1';
import { KANJI_GROUP_2 } from './kanji-g2';
import { KANJI_GROUP_3 } from './kanji-g3';
import { KANJI_GROUP_4 } from './kanji-g4';
import { KANJI_GROUP_5 } from './kanji-g5';
import { KANJI_GROUP_6 } from './kanji-g6';
import { KANJI_GROUP_7 } from './kanji-g7';
import { KANJI_GROUP_8 } from './kanji-g8';
import { KANJI_GROUP_9 } from './kanji-g9';
import {
  KANJI_CORE_BOOK_SAMPLES,
  KANJI_GROUP_10,
  KANJI_LOOKALIKE_TRAPS,
  KANJI_RADICAL_NOTES
} from './kanji-g10';
import {
  ALL_KANJI_BOOK_QUIZZES,
  ALL_KANJI_WORKBOOK_QUIZZES,
  getBookQuizByLesson,
  getBookQuizByUnit,
  type KanjiBookQuizItem
} from './kanji-book-quizzes';
import {
  KANJI_BOOK_UNITS,
  LESSON_TO_KANJI_UNIT,
  N5_CORE_KANJI_BY_LESSON,
  N5_CORE_KANJI_CHARS,
  N5_CORE_KANJI_SET
} from './n5-core-kanji';

export {
  ALL_KANJI_BOOK_QUIZZES,
  ALL_KANJI_WORKBOOK_QUIZZES,
  KANJI_BOOK_UNITS,
  KANJI_LOOKALIKE_TRAPS,
  KANJI_RADICAL_NOTES,
  LESSON_TO_KANJI_UNIT,
  N5_CORE_KANJI_BY_LESSON,
  N5_CORE_KANJI_CHARS,
  N5_CORE_KANJI_SET,
  getBookQuizByLesson,
  getBookQuizByUnit,
  type KanjiBookQuizItem
};

export const KANJI_DICTIONARY: readonly KanjiEntry[] = [
  ...KANJI_GROUP_1,
  ...KANJI_GROUP_2,
  ...KANJI_GROUP_3,
  ...KANJI_GROUP_4,
  ...KANJI_GROUP_5,
  ...KANJI_GROUP_6,
  ...KANJI_GROUP_7,
  ...KANJI_GROUP_8,
  ...KANJI_GROUP_9,
  ...KANJI_GROUP_10
];

export const KANJI_MAP: ReadonlyMap<string, KanjiEntry> = new Map(
  KANJI_DICTIONARY.map((entry) => [entry.char, entry])
);

/**
 * Exact 220 core N5 Kanji from "Sách Kanji bài học - Tập 1" (Minna no Nihongo I).
 */
export const N5_CORE_KANJI: readonly KanjiEntry[] = N5_CORE_KANJI_CHARS.map((ch) =>
  KANJI_MAP.get(ch)
).filter((e): e is KanjiEntry => Boolean(e));

export function isN5CoreKanji(char: string): boolean {
  return N5_CORE_KANJI_SET.has(char);
}

/**
 * Returns the Kanji entries introduced in a specific Kanji-book Unit (1..20).
 */
export function getKanjiByBookUnit(unitId: number): KanjiEntry[] {
  const unit = KANJI_BOOK_UNITS.find((u) => u.unitId === unitId);
  if (!unit) return [];
  return unit.chars.map((ch) => KANJI_MAP.get(ch)).filter((e): e is KanjiEntry => Boolean(e));
}

/**
 * Returns the core N5 Kanji characters introduced in a specific lesson (1..25).
 */
export function getN5KanjiByLesson(lessonId: number): KanjiEntry[] {
  const chars = N5_CORE_KANJI_BY_LESSON[lessonId] ?? [];
  return chars.map((ch) => KANJI_MAP.get(ch)).filter((e): e is KanjiEntry => Boolean(e));
}

/**
 * Returns all Kanji entries introduced or used in a specific lesson (1..25).
 */
export function getKanjiByLesson(lessonId: number): KanjiEntry[] {
  return KANJI_DICTIONARY.filter((entry) => entry.lessonIds.includes(lessonId));
}

/**
 * Finds Minna and Kanji-book vocabulary items containing the specified Kanji character.
 */
export function getSampleVocabForKanji(char: string, maxItems = 6): VocabItem[] {
  const pool = [...ALL_VOCAB, ...KANJI_CORE_BOOK_SAMPLES];
  return pool
    .filter(
      (item) =>
        (item.kanji?.includes(char) ?? false) || item.altJapanese.some((alt) => alt.includes(char))
    )
    .slice(0, maxItems);
}
