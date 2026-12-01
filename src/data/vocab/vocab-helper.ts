import { normalizeVietnamese } from '../../core/grader/normalize';
import type { VocabItem } from '../../types/vocab';

export interface VocabSeed {
  readonly o: number;
  readonly kana: string;
  readonly kanji: string | null;
  readonly vi: string;
  readonly extraVi?: readonly string[];
  readonly altJa?: readonly string[];
  readonly note?: string;
}

function deriveMeanings(vi: string, extraVi?: readonly string[]): string[] {
  const withoutParens = vi.replace(/\([^)]*\)/g, '');
  const withoutBrackets = withoutParens.replace(/\[[^\]]*\]/g, '');
  const splitParts = [
    ...withoutParens.replace(/\[|\]/g, '').split(/[,/;]/),
    ...withoutBrackets.split(/[,/;]/)
  ];

  const merged = [...splitParts, ...(extraVi ?? [])]
    .map((part) => normalizeVietnamese(part))
    .filter(Boolean);

  return Array.from(new Set(merged));
}

/**
 * Converts compact lesson vocabulary seeds into strictly typed VocabItem entries.
 */
export function buildLessonVocab(lessonId: number, seeds: readonly VocabSeed[]): VocabItem[] {
  return seeds.map((seed) => ({
    id: `l${lessonId}-${seed.o}`,
    lessonId,
    order: seed.o,
    kana: seed.kana,
    kanji: seed.kanji,
    altJapanese: seed.altJa ?? [],
    meaningVi: seed.vi,
    acceptedMeaningsVi: deriveMeanings(seed.vi, seed.extraVi),
    noteVi: seed.note
  }));
}
