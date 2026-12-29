import { gradeJapaneseVocab } from '../grader/grade-japanese';
import type { GradeResult } from '../../types/session';
import type { VocabItem } from '../../types/vocab';

/**
 * Returns a fresh ordered or Fisher-Yates shuffled queue for vocabulary listening practice.
 */
export function buildListeningQueue(items: readonly VocabItem[], shuffle: boolean): VocabItem[] {
  const copy = [...items];
  if (!shuffle) return copy;
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Grades a learner's dictation attempt against Kana, Kanji, alt forms, and optional Romaji.
 */
export function checkListeningAnswer(
  rawInput: string,
  vocab: VocabItem,
  romajiEnabled: boolean
): GradeResult {
  return gradeJapaneseVocab(rawInput, vocab, romajiEnabled);
}

/**
 * Checks whether the current input already matches the target word for instant positive feedback.
 */
export function isInstantListeningMatch(
  rawInput: string,
  vocab: VocabItem,
  romajiEnabled: boolean
): boolean {
  if (!rawInput.trim()) return false;
  return gradeJapaneseVocab(rawInput, vocab, romajiEnabled).isCorrect;
}
