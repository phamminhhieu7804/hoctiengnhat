import type { ReadingPassage } from '../../types/curriculum';
import { READING_L01_L07 } from './reading-s1';
import { READING_L08_L13 } from './reading-s2';
import { READING_L14_L19 } from './reading-s3';
import { READING_L20_L25 } from './reading-s4';

export const ALL_READINGS: readonly ReadingPassage[] = [
  ...READING_L01_L07,
  ...READING_L08_L13,
  ...READING_L14_L19,
  ...READING_L20_L25
];

/**
 * Returns the authentic Minna reading passage aligned with the given lesson (1..25).
 */
export function getReadingByLesson(lessonId: number): ReadingPassage | undefined {
  return ALL_READINGS.find((r) => r.lessonId === lessonId);
}
