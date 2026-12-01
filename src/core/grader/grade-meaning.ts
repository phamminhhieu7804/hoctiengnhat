import type { GradeResult } from '../../types/session';
import type { VocabItem } from '../../types/vocab';
import { normalizeVietnamese } from './normalize';

function expandCandidates(vocab: VocabItem): string[] {
  const candidates = new Set<string>();
  const rawSources = [vocab.meaningVi, ...vocab.acceptedMeaningsVi];

  for (const raw of rawSources) {
    const cleaned = normalizeVietnamese(raw);
    if (cleaned) candidates.add(cleaned);

    const parts = raw
      .replace(/\([^)]*\)/g, '')
      .replace(/\[[^\]]*\]/g, '')
      .split(/[,/;]/)
      .map((part) => normalizeVietnamese(part))
      .filter(Boolean);

    for (const part of parts) {
      candidates.add(part);
    }
  }
  return Array.from(candidates);
}

/**
 * Grades a Vietnamese meaning entered by the learner against a Minna vocabulary item.
 */
export function gradeVietnameseMeaning(input: string, vocab: VocabItem): GradeResult {
  const normalizedInput = normalizeVietnamese(input);
  if (!normalizedInput) {
    return { isCorrect: false, matchType: 'mismatch', normalizedInput };
  }

  const primary = normalizeVietnamese(vocab.meaningVi);
  if (normalizedInput === primary) {
    return {
      isCorrect: true,
      matchType: 'exact',
      normalizedInput,
      matchedTarget: vocab.meaningVi
    };
  }

  const candidates = expandCandidates(vocab);
  const matched = candidates.find((candidate) => candidate === normalizedInput);
  if (matched) {
    return {
      isCorrect: true,
      matchType: 'synonym',
      normalizedInput,
      matchedTarget: matched
    };
  }

  return { isCorrect: false, matchType: 'mismatch', normalizedInput };
}
