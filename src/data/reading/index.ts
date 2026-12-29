import type { ReadingPassage } from '../../types/curriculum';
import { PLUS_ALPHA_S1 } from './plus-alpha-s1';
import { PLUS_ALPHA_S2 } from './plus-alpha-s2';
import { READING_L01_L05 } from './reading-s1';
import { READING_L06_L10 } from './reading-s2';
import { READING_L11_L15 } from './reading-s3';
import { READING_L16_L20 } from './reading-s4';
import { READING_L21_L25 } from './reading-s5';

export const ALL_READINGS: readonly ReadingPassage[] = [
  ...READING_L01_L05,
  ...READING_L06_L10,
  ...READING_L11_L15,
  ...READING_L16_L20,
  ...READING_L21_L25
];

export const PLUS_ALPHA_READINGS: readonly ReadingPassage[] = [
  ...PLUS_ALPHA_S1,
  ...PLUS_ALPHA_S2
];

/**
 * Returns the authentic Minna reading passage aligned with the given lesson (1..25).
 */
export function getReadingByLesson(lessonId: number): ReadingPassage | undefined {
  return ALL_READINGS.find((r) => r.lessonId === lessonId);
}

/**
 * Returns the optional Plus Alpha (プラスアルファ) extension reading for Lessons 11,12,14,15,18,20,21,22,24,25.
 */
export function getPlusAlphaByLesson(lessonId: number): ReadingPassage | undefined {
  return PLUS_ALPHA_READINGS.find((r) => r.lessonId === lessonId);
}
