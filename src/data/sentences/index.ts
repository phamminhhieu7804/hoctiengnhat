import type { TranslationSentence } from '../../types/sentence';
import { LESSON_01_SENTENCES } from './lesson-01';
import { LESSON_02_SENTENCES } from './lesson-02';
import { LESSON_03_SENTENCES } from './lesson-03';
import { LESSON_04_SENTENCES } from './lesson-04';
import { LESSON_05_SENTENCES } from './lesson-05';
import { LESSON_06_SENTENCES } from './lesson-06';
import { LESSON_07_SENTENCES } from './lesson-07';
import { LESSON_08_SENTENCES } from './lesson-08';
import { LESSON_09_SENTENCES } from './lesson-09';
import { LESSON_10_SENTENCES } from './lesson-10';
import { LESSON_11_SENTENCES } from './lesson-11';
import { LESSON_12_SENTENCES } from './lesson-12';
import { LESSON_13_SENTENCES } from './lesson-13';
import { LESSON_14_SENTENCES } from './lesson-14';
import { LESSON_15_SENTENCES } from './lesson-15';
import { LESSON_16_SENTENCES } from './lesson-16';
import { LESSON_17_SENTENCES } from './lesson-17';
import { LESSON_18_SENTENCES } from './lesson-18';
import { LESSON_19_SENTENCES } from './lesson-19';
import { LESSON_20_SENTENCES } from './lesson-20';
import { LESSON_21_SENTENCES } from './lesson-21';
import { LESSON_22_SENTENCES } from './lesson-22';
import { LESSON_23_SENTENCES } from './lesson-23';
import { LESSON_24_SENTENCES } from './lesson-24';
import { LESSON_25_SENTENCES } from './lesson-25';

export const SENTENCES_BY_LESSON: Readonly<Record<number, readonly TranslationSentence[]>> = {
  1: LESSON_01_SENTENCES,
  2: LESSON_02_SENTENCES,
  3: LESSON_03_SENTENCES,
  4: LESSON_04_SENTENCES,
  5: LESSON_05_SENTENCES,
  6: LESSON_06_SENTENCES,
  7: LESSON_07_SENTENCES,
  8: LESSON_08_SENTENCES,
  9: LESSON_09_SENTENCES,
  10: LESSON_10_SENTENCES,
  11: LESSON_11_SENTENCES,
  12: LESSON_12_SENTENCES,
  13: LESSON_13_SENTENCES,
  14: LESSON_14_SENTENCES,
  15: LESSON_15_SENTENCES,
  16: LESSON_16_SENTENCES,
  17: LESSON_17_SENTENCES,
  18: LESSON_18_SENTENCES,
  19: LESSON_19_SENTENCES,
  20: LESSON_20_SENTENCES,
  21: LESSON_21_SENTENCES,
  22: LESSON_22_SENTENCES,
  23: LESSON_23_SENTENCES,
  24: LESSON_24_SENTENCES,
  25: LESSON_25_SENTENCES
};

export const ALL_SENTENCES: readonly TranslationSentence[] = [
  ...LESSON_01_SENTENCES,
  ...LESSON_02_SENTENCES,
  ...LESSON_03_SENTENCES,
  ...LESSON_04_SENTENCES,
  ...LESSON_05_SENTENCES,
  ...LESSON_06_SENTENCES,
  ...LESSON_07_SENTENCES,
  ...LESSON_08_SENTENCES,
  ...LESSON_09_SENTENCES,
  ...LESSON_10_SENTENCES,
  ...LESSON_11_SENTENCES,
  ...LESSON_12_SENTENCES,
  ...LESSON_13_SENTENCES,
  ...LESSON_14_SENTENCES,
  ...LESSON_15_SENTENCES,
  ...LESSON_16_SENTENCES,
  ...LESSON_17_SENTENCES,
  ...LESSON_18_SENTENCES,
  ...LESSON_19_SENTENCES,
  ...LESSON_20_SENTENCES,
  ...LESSON_21_SENTENCES,
  ...LESSON_22_SENTENCES,
  ...LESSON_23_SENTENCES,
  ...LESSON_24_SENTENCES,
  ...LESSON_25_SENTENCES
];

/**
 * Returns the 15 grammar translation exercises for a given lesson (1..25).
 */
export function getSentencesByLesson(lessonId: number): readonly TranslationSentence[] {
  return SENTENCES_BY_LESSON[lessonId] ?? [];
}
