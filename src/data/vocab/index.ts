import type { VocabItem } from '../../types/vocab';
import { LESSON_01_VOCAB } from './lesson-01';
import { LESSON_02_VOCAB } from './lesson-02';
import { LESSON_03_VOCAB } from './lesson-03';
import { LESSON_04_VOCAB } from './lesson-04';
import { LESSON_05_VOCAB } from './lesson-05';
import { LESSON_06_VOCAB } from './lesson-06';
import { LESSON_07_VOCAB } from './lesson-07';
import { LESSON_08_VOCAB } from './lesson-08';
import { LESSON_09_VOCAB } from './lesson-09';
import { LESSON_10_VOCAB } from './lesson-10';
import { LESSON_11_VOCAB } from './lesson-11';
import { LESSON_12_VOCAB } from './lesson-12';
import { LESSON_13_VOCAB } from './lesson-13';

export const VOCAB_BY_LESSON: Readonly<Record<number, readonly VocabItem[]>> = {
  1: LESSON_01_VOCAB,
  2: LESSON_02_VOCAB,
  3: LESSON_03_VOCAB,
  4: LESSON_04_VOCAB,
  5: LESSON_05_VOCAB,
  6: LESSON_06_VOCAB,
  7: LESSON_07_VOCAB,
  8: LESSON_08_VOCAB,
  9: LESSON_09_VOCAB,
  10: LESSON_10_VOCAB,
  11: LESSON_11_VOCAB,
  12: LESSON_12_VOCAB,
  13: LESSON_13_VOCAB
};

export const ALL_VOCAB: readonly VocabItem[] = [
  ...LESSON_01_VOCAB,
  ...LESSON_02_VOCAB,
  ...LESSON_03_VOCAB,
  ...LESSON_04_VOCAB,
  ...LESSON_05_VOCAB,
  ...LESSON_06_VOCAB,
  ...LESSON_07_VOCAB,
  ...LESSON_08_VOCAB,
  ...LESSON_09_VOCAB,
  ...LESSON_10_VOCAB,
  ...LESSON_11_VOCAB,
  ...LESSON_12_VOCAB,
  ...LESSON_13_VOCAB
];

/**
 * Returns vocabulary items belonging to a specific lesson (1..13).
 */
export function getVocabByLesson(lessonId: number): readonly VocabItem[] {
  return VOCAB_BY_LESSON[lessonId] ?? [];
}
