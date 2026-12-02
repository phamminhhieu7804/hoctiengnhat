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
import { LESSON_14_VOCAB } from './lesson-14';
import { LESSON_15_VOCAB } from './lesson-15';
import { LESSON_16_VOCAB } from './lesson-16';
import { LESSON_17_VOCAB } from './lesson-17';
import { LESSON_18_VOCAB } from './lesson-18';
import { LESSON_19_VOCAB } from './lesson-19';
import { LESSON_20_VOCAB } from './lesson-20';
import { LESSON_21_VOCAB } from './lesson-21';
import { LESSON_22_VOCAB } from './lesson-22';
import { LESSON_23_VOCAB } from './lesson-23';
import { LESSON_24_VOCAB } from './lesson-24';
import { LESSON_25_VOCAB } from './lesson-25';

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
  13: LESSON_13_VOCAB,
  14: LESSON_14_VOCAB,
  15: LESSON_15_VOCAB,
  16: LESSON_16_VOCAB,
  17: LESSON_17_VOCAB,
  18: LESSON_18_VOCAB,
  19: LESSON_19_VOCAB,
  20: LESSON_20_VOCAB,
  21: LESSON_21_VOCAB,
  22: LESSON_22_VOCAB,
  23: LESSON_23_VOCAB,
  24: LESSON_24_VOCAB,
  25: LESSON_25_VOCAB
};

export const ALL_VOCAB: readonly VocabItem[] = Object.keys(VOCAB_BY_LESSON)
  .map(Number)
  .sort((a, b) => a - b)
  .flatMap((id) => VOCAB_BY_LESSON[id]);

/**
 * Returns vocabulary items belonging to a specific lesson (1..25).
 */
export function getVocabByLesson(lessonId: number): readonly VocabItem[] {
  return VOCAB_BY_LESSON[lessonId] ?? [];
}
