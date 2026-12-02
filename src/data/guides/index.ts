import type { LessonGuideData, TrapNote } from '../../types/curriculum';
import { GUIDES_01_02 } from './guides-01-02';
import { GUIDES_03 } from './guides-03';
import { GUIDES_04_06 } from './guides-04-06';
import { GUIDES_07_09 } from './guides-07-09';
import { GUIDES_10_12 } from './guides-10-12';
import { GUIDES_13_15 } from './guides-13-15';
import { GUIDES_16_18 } from './guides-16-18';
import { GUIDES_19_21 } from './guides-19-21';
import { GUIDES_22_23 } from './guides-22-23';
import { GUIDES_24_25 } from './guides-24-25';

export const ALL_LESSON_GUIDES: readonly LessonGuideData[] = [
  ...GUIDES_01_02,
  ...GUIDES_03,
  ...GUIDES_04_06,
  ...GUIDES_07_09,
  ...GUIDES_10_12,
  ...GUIDES_13_15,
  ...GUIDES_16_18,
  ...GUIDES_19_21,
  ...GUIDES_22_23,
  ...GUIDES_24_25
];

export const LESSON_GUIDE_MAP: ReadonlyMap<number, LessonGuideData> = new Map(
  ALL_LESSON_GUIDES.map((g) => [g.lessonId, g])
);

export const ALL_TRAP_NOTES: readonly TrapNote[] = ALL_LESSON_GUIDES.flatMap(
  (guide) => guide.trapNotes
);

export function getLessonGuide(lessonId: number): LessonGuideData | undefined {
  return LESSON_GUIDE_MAP.get(lessonId);
}
