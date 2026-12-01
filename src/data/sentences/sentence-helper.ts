import type { TranslationSentence } from '../../types/sentence';

export interface SentenceSeed {
  readonly o: number;
  readonly tag: string;
  readonly vi: string;
  readonly hint: string;
  readonly ja: string;
  readonly kana: string;
  readonly alt?: readonly string[];
  readonly exp: string;
}

/**
 * Converts compact sentence seeds into strictly typed TranslationSentence objects.
 */
export function buildLessonSentences(
  lessonId: number,
  seeds: readonly SentenceSeed[]
): TranslationSentence[] {
  return seeds.map((s) => ({
    id: `s${lessonId}-${s.o}`,
    lessonId,
    order: s.o,
    grammarTag: s.tag,
    promptVi: s.vi,
    hintVi: s.hint,
    canonicalJa: s.ja,
    canonicalKana: s.kana,
    acceptedJa: s.alt ?? [],
    explanationVi: s.exp
  }));
}
