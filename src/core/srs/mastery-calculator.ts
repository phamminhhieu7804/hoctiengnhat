import type { LessonProgress, VocabProgress } from '../../types/progress';
import type { VocabItem } from '../../types/vocab';
import { buildVocabChunks } from '../session/chunk-builder';

export interface LessonMasterySummary {
  readonly lessonId: number;
  readonly percent: number;
  readonly masteredVocabCount: number;
  readonly totalChunks: number;
  readonly passedChunkCount: number;
  readonly passedSentencesCount: number;
}

/**
 * Computes overall mastery percentage (0–100) for a lesson across chunks, full review, Kanji, and sentences.
 */
export function calculateLessonMastery(
  lessonId: number,
  lessonVocab: readonly VocabItem[],
  vocabProgress: Record<string, VocabProgress>,
  lessonProgress: LessonProgress | undefined,
  totalSentences: number
): LessonMasterySummary {
  const chunks = buildVocabChunks(lessonVocab);
  const passedJa = new Set(lessonProgress?.passedChunksJaToVi ?? []);
  const passedVi = new Set(lessonProgress?.passedChunksViToJa ?? []);
  const passedChunkCount = chunks.filter((c) => passedJa.has(c.chunkIndex)).length;
  const passedReverseCount = chunks.filter((c) => passedVi.has(c.chunkIndex)).length;

  const masteredVocabCount = lessonVocab.filter(
    (v) => (vocabProgress[v.id]?.srsLevel ?? 0) >= 2
  ).length;

  const chunkWeight = chunks.length > 0 ? (passedChunkCount / chunks.length) * 30 : 0;
  const reverseWeight = chunks.length > 0 ? (passedReverseCount / chunks.length) * 20 : 0;
  const fullWeight = lessonProgress?.passedFullLesson ? 20 : 0;
  const kanjiWeight = lessonProgress?.passedKanji ? 15 : 0;
  const sentCount = lessonProgress?.passedSentenceIds.length ?? 0;
  const sentWeight = totalSentences > 0 ? Math.min(1, sentCount / totalSentences) * 15 : 0;

  return {
    lessonId,
    percent: Math.round(chunkWeight + reverseWeight + fullWeight + kanjiWeight + sentWeight),
    masteredVocabCount,
    totalChunks: chunks.length,
    passedChunkCount,
    passedSentencesCount: sentCount
  };
}
