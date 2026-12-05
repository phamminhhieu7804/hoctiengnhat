import type { ReadingPassage } from '../../types/curriculum';

export type GlossaryTuple = readonly [termJa: string, kana: string, meaningVi: string];
export type ReadingQTuple = readonly [
  id: string,
  promptJa: string,
  promptVi: string,
  options: readonly string[],
  correctIndex: number,
  explanationVi: string
];

export interface ReadingSeed {
  readonly lessonId: number;
  readonly kind: ReadingPassage['kind'];
  readonly titleJa: string;
  readonly titleVi: string;
  readonly ja: readonly string[];
  readonly kana: readonly string[];
  readonly glossary: readonly GlossaryTuple[];
  readonly summaryVi: string;
  readonly q: readonly ReadingQTuple[];
}

/**
 * Expands compact lesson reading seeds into strictly typed ReadingPassage records.
 */
export function buildReadingPassages(seeds: readonly ReadingSeed[]): ReadingPassage[] {
  return seeds.map((s) => ({
    id: `read-l${String(s.lessonId).padStart(2, '0')}`,
    lessonId: s.lessonId,
    kind: s.kind,
    titleJa: s.titleJa,
    titleVi: s.titleVi,
    paragraphsJa: s.ja,
    paragraphsKana: s.kana,
    glossary: s.glossary.map(([termJa, kana, meaningVi]) => ({ termJa, kana, meaningVi })),
    summaryVi: s.summaryVi,
    questions: s.q.map(([id, promptJa, promptVi, options, correctIndex, explanationVi]) => ({
      id,
      promptJa,
      promptVi,
      options,
      correctIndex,
      explanationVi
    }))
  }));
}
