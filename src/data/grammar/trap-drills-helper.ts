import type { JlptTrapDrill } from '../../types/curriculum';

export type TrapTuple = readonly [
  id: string,
  lessonId: number,
  badge: string,
  promptJa: string,
  promptVi: string,
  options: readonly [string, string, string, string],
  correctIndex: number,
  explanationVi: string
];

export type StarTuple = readonly [
  id: string,
  lessonId: number,
  promptJa: string,
  promptVi: string,
  orderedSegments: readonly [string, string, string, string],
  starSlotIndex: 0 | 1 | 2 | 3,
  explanationVi: string
];

/**
 * Expands compact trap drill tuples into JlptTrapDrill items.
 */
export function buildTrapList(rows: readonly TrapTuple[]): JlptTrapDrill[] {
  return rows.map(
    ([id, lessonId, badge, promptJa, promptVi, options, correctIndex, explanationVi]) => ({
      id,
      lessonId,
      kind: 'trap',
      badge,
      promptJa,
      promptVi,
      options,
      correctIndex,
      explanationVi
    })
  );
}

/**
 * Expands ordered 4-segment JLPT ★ star sentences and derives shuffled options deterministically.
 */
export function buildStarList(rows: readonly StarTuple[]): JlptTrapDrill[] {
  return rows.map(
    ([id, lessonId, promptJa, promptVi, orderedSegments, starSlotIndex, explanationVi]) => {
      const perms: readonly [number, number, number, number][] = [
        [2, 0, 3, 1],
        [1, 3, 0, 2],
        [3, 1, 2, 0]
      ];
      const p = perms[lessonId % perms.length];
      const shuffled = p.map((idx) => orderedSegments[idx]);
      const targetText = orderedSegments[starSlotIndex];
      const correctIndex = shuffled.indexOf(targetText);
      return {
        id,
        lessonId,
        kind: 'star-sort',
        badge: `Sắp xếp câu JLPT ★ • Bài ${lessonId}`,
        promptJa,
        promptVi,
        segments: orderedSegments,
        starSlotIndex,
        options: shuffled,
        correctIndex,
        explanationVi: `${explanationVi} • Câu đúng: ${orderedSegments.join(' ')}`
      };
    }
  );
}
