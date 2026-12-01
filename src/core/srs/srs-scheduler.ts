import type { KanjiProgress, VocabProgress } from '../../types/progress';
import type { CardDirection } from '../../types/session';

export const SRS_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Returns an initial VocabProgress record for a never-studied word.
 */
export function createEmptyVocabProgress(vocabId: string): VocabProgress {
  return {
    vocabId,
    srsLevel: 0,
    intervalDays: 0,
    nextReviewAt: 0,
    mistakeCount: 0,
    correctCount: 0,
    passedJaToVi: false,
    passedViToJa: false
  };
}

/**
 * Updates a word's SRS state using fixed spaced-repetition intervals (1, 3, 7, 14, 30 days).
 * Any wrong answer resets srsLevel back to 0 so the learner reviews it immediately.
 */
export function updateVocabSrs(
  prev: VocabProgress | undefined,
  vocabId: string,
  isCorrect: boolean,
  direction: CardDirection,
  now: number = Date.now()
): VocabProgress {
  const base = prev ?? createEmptyVocabProgress(vocabId);
  if (!isCorrect) {
    return {
      ...base,
      srsLevel: 0,
      intervalDays: 0,
      nextReviewAt: now,
      mistakeCount: base.mistakeCount + 1
    };
  }

  const nextLevel = Math.min(base.srsLevel + 1, SRS_INTERVAL_DAYS.length - 1);
  const intervalDays = SRS_INTERVAL_DAYS[nextLevel];
  return {
    ...base,
    srsLevel: nextLevel,
    intervalDays,
    nextReviewAt: now + intervalDays * DAY_MS,
    correctCount: base.correctCount + 1,
    passedJaToVi: base.passedJaToVi || direction === 'ja-to-vi',
    passedViToJa: base.passedViToJa || direction === 'vi-to-ja'
  };
}

/**
 * Updates a Kanji entry's SRS progress record.
 */
export function updateKanjiSrs(
  prev: KanjiProgress | undefined,
  char: string,
  isCorrect: boolean,
  now: number = Date.now()
): KanjiProgress {
  const base: KanjiProgress = prev ?? {
    char,
    srsLevel: 0,
    nextReviewAt: 0,
    mistakeCount: 0,
    passed: false
  };

  if (!isCorrect) {
    return {
      ...base,
      srsLevel: 0,
      nextReviewAt: now,
      mistakeCount: base.mistakeCount + 1
    };
  }

  const nextLevel = Math.min(base.srsLevel + 1, SRS_INTERVAL_DAYS.length - 1);
  return {
    ...base,
    srsLevel: nextLevel,
    nextReviewAt: now + SRS_INTERVAL_DAYS[nextLevel] * DAY_MS,
    passed: true
  };
}

/**
 * Checks whether a tracked vocabulary item is currently due for spaced-repetition review.
 */
export function isVocabDueForReview(progress: VocabProgress | undefined, now: number): boolean {
  if (!progress || progress.correctCount === 0) return false;
  return progress.nextReviewAt <= now;
}
