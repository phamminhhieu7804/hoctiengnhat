import type { JlptTrapDrill } from '../../types/curriculum';
import { TRAP_DRILLS_S1 } from './trap-drills-s1';
import { TRAP_DRILLS_S2 } from './trap-drills-s2';

export const ALL_TRAP_DRILLS: readonly JlptTrapDrill[] = [...TRAP_DRILLS_S1, ...TRAP_DRILLS_S2];

/**
 * Returns JLPT trap and star-ordering drills for a specific Minna lesson (1..25).
 */
export function getTrapDrillsByLesson(lessonId: number): JlptTrapDrill[] {
  return ALL_TRAP_DRILLS.filter((d) => d.lessonId === lessonId);
}
