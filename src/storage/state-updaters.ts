import { computeContiguousUnlockedLesson } from '../core/exam/jlpt-placement-builder';
import { mergeSyncedCompletedUnits } from '../core/planner/progress-sync';
import { updateKanjiSrs, updateVocabSrs } from '../core/srs/srs-scheduler';
import type { AppSettings, LessonProgress, StudyDatabaseState } from '../types/progress';
import type { CardDirection } from '../types/session';
import { createEmptyLessonProgress } from './defaults';

function addUnique<T>(list: readonly T[], item: T): T[] {
  return list.includes(item) ? [...list] : [...list, item];
}

export function withVocabAnswer(
  prev: StudyDatabaseState,
  vocabId: string,
  isCorrect: boolean,
  direction: CardDirection
): StudyDatabaseState {
  return {
    ...prev,
    vocabProgress: {
      ...prev.vocabProgress,
      [vocabId]: updateVocabSrs(prev.vocabProgress[vocabId], vocabId, isCorrect, direction)
    }
  };
}

function withSyncedUnits(next: StudyDatabaseState): StudyDatabaseState {
  return { ...next, completedUnitIds: mergeSyncedCompletedUnits(next) };
}

export function withChunkPassed(
  prev: StudyDatabaseState,
  lessonId: number,
  chunkIndex: number,
  direction: CardDirection
): StudyDatabaseState {
  const cur: LessonProgress = prev.lessonProgress[lessonId] ?? createEmptyLessonProgress(lessonId);
  const updated: LessonProgress =
    direction === 'ja-to-vi'
      ? { ...cur, passedChunksJaToVi: addUnique(cur.passedChunksJaToVi, chunkIndex) }
      : { ...cur, passedChunksViToJa: addUnique(cur.passedChunksViToJa, chunkIndex) };
  return withSyncedUnits({
    ...prev,
    lessonProgress: { ...prev.lessonProgress, [lessonId]: updated }
  });
}

export function withLessonReset(prev: StudyDatabaseState, lessonId: number): StudyDatabaseState {
  return {
    ...prev,
    completedUnitIds: prev.completedUnitIds.filter((id) => id !== `u-${lessonId}-vocab`),
    lessonProgress: { ...prev.lessonProgress, [lessonId]: createEmptyLessonProgress(lessonId) }
  };
}

export function withFullLessonPassed(
  prev: StudyDatabaseState,
  lessonId: number
): StudyDatabaseState {
  const cur = prev.lessonProgress[lessonId] ?? createEmptyLessonProgress(lessonId);
  return withSyncedUnits({
    ...prev,
    lessonProgress: { ...prev.lessonProgress, [lessonId]: { ...cur, passedFullLesson: true } }
  });
}

export function withKanjiAnswer(
  prev: StudyDatabaseState,
  char: string,
  isCorrect: boolean
): StudyDatabaseState {
  return {
    ...prev,
    kanjiProgress: {
      ...prev.kanjiProgress,
      [char]: updateKanjiSrs(prev.kanjiProgress[char], char, isCorrect)
    }
  };
}

export function withLessonKanjiPassed(
  prev: StudyDatabaseState,
  lessonId: number
): StudyDatabaseState {
  const cur = prev.lessonProgress[lessonId] ?? createEmptyLessonProgress(lessonId);
  return withSyncedUnits({
    ...prev,
    lessonProgress: { ...prev.lessonProgress, [lessonId]: { ...cur, passedKanji: true } }
  });
}

export function withSentencePassed(
  prev: StudyDatabaseState,
  lessonId: number,
  sentenceId: string
): StudyDatabaseState {
  const cur = prev.lessonProgress[lessonId] ?? createEmptyLessonProgress(lessonId);
  return {
    ...prev,
    lessonProgress: {
      ...prev.lessonProgress,
      [lessonId]: { ...cur, passedSentenceIds: addUnique(cur.passedSentenceIds, sentenceId) }
    }
  };
}

export function withUpdatedSettings(
  prev: StudyDatabaseState,
  patch: Partial<AppSettings>
): StudyDatabaseState {
  return { ...prev, settings: { ...prev.settings, ...patch } };
}

export function withGrammarLearnedToggled(
  prev: StudyDatabaseState,
  grammarId: string,
  forceDone?: boolean
): StudyDatabaseState {
  const cur = prev.learnedGrammarIds ?? [];
  const exists = cur.includes(grammarId);
  const shouldAdd = forceDone ?? !exists;
  const next = shouldAdd ? addUnique(cur, grammarId) : cur.filter((id) => id !== grammarId);
  return { ...prev, learnedGrammarIds: next };
}

export function withGrammarCheckpointPassed(
  prev: StudyDatabaseState,
  checkpointId: string,
  grammarIds: readonly string[] = []
): StudyDatabaseState {
  let nextLearned = prev.learnedGrammarIds ?? [];
  for (const gid of grammarIds) {
    nextLearned = addUnique(nextLearned, gid);
  }
  return {
    ...prev,
    learnedGrammarIds: nextLearned,
    passedGrammarCheckpointIds: addUnique(prev.passedGrammarCheckpointIds ?? [], checkpointId)
  };
}

export function withVerbLessonMastered(
  prev: StudyDatabaseState,
  lessonId: number
): StudyDatabaseState {
  return {
    ...prev,
    masteredVerbLessons: addUnique(prev.masteredVerbLessons ?? [], lessonId)
  };
}

export function withReadingCompleted(
  prev: StudyDatabaseState,
  readingId: string
): StudyDatabaseState {
  return {
    ...prev,
    completedReadingIds: addUnique(prev.completedReadingIds ?? [], readingId)
  };
}

export function withTrapDrillPassed(prev: StudyDatabaseState, drillId: string): StudyDatabaseState {
  return {
    ...prev,
    passedTrapDrillIds: addUnique(prev.passedTrapDrillIds ?? [], drillId)
  };
}

export function withLessonTestPassed(
  prev: StudyDatabaseState,
  lessonId: number
): StudyDatabaseState {
  const cur = prev.lessonProgress[lessonId] ?? createEmptyLessonProgress(lessonId);
  const nextPassed = addUnique(prev.passedLessonTestIds ?? [], lessonId);
  const nextProgress = {
    ...prev.lessonProgress,
    [lessonId]: { ...cur, passedFullLesson: true }
  };
  const contiguous = computeContiguousUnlockedLesson(nextPassed, nextProgress);
  return withSyncedUnits({
    ...prev,
    passedLessonTestIds: nextPassed,
    unlockedUpToLesson: Math.max(prev.unlockedUpToLesson ?? 1, contiguous),
    lessonProgress: nextProgress
  });
}

export function withPlacementLessonPassed(
  prev: StudyDatabaseState,
  sourceLessonId: number,
  goalTargetLesson?: number
): StudyDatabaseState {
  const lid = Math.max(1, Math.min(25, sourceLessonId));
  const cur = prev.lessonProgress[lid] ?? createEmptyLessonProgress(lid);
  const nextPassed = addUnique(prev.passedLessonTestIds ?? [], lid);
  const nextProgress = {
    ...prev.lessonProgress,
    [lid]: { ...cur, passedFullLesson: true, passedKanji: true }
  };
  const contiguous = computeContiguousUnlockedLesson(nextPassed, nextProgress);
  const nextUnlocked = Math.max(prev.unlockedUpToLesson ?? 1, contiguous);
  const goalReached = Boolean(goalTargetLesson && nextUnlocked >= goalTargetLesson);
  return withSyncedUnits({
    ...prev,
    passedLessonTestIds: nextPassed,
    lessonProgress: nextProgress,
    unlockedUpToLesson: nextUnlocked,
    activeStartLesson: goalReached ? goalTargetLesson : prev.activeStartLesson
  });
}

export function withActiveStartLesson(
  prev: StudyDatabaseState,
  targetLessonId: number
): StudyDatabaseState {
  const clamped = Math.max(1, Math.min(25, targetLessonId));
  return withSyncedUnits({
    ...prev,
    activeStartLesson: clamped
  });
}

export function withPlacementUnlocked(
  prev: StudyDatabaseState,
  targetLessonId: number
): StudyDatabaseState {
  const target = Math.max(1, Math.min(25, targetLessonId));
  let passedTests = prev.passedLessonTestIds ?? [];
  const nextProgress = { ...prev.lessonProgress };
  for (let id = 1; id < target; id++) {
    passedTests = addUnique(passedTests, id);
    const cur = nextProgress[id] ?? createEmptyLessonProgress(id);
    nextProgress[id] = { ...cur, passedFullLesson: true };
  }
  return withSyncedUnits({
    ...prev,
    passedLessonTestIds: passedTests,
    lessonProgress: nextProgress,
    unlockedUpToLesson: Math.max(prev.unlockedUpToLesson ?? 1, target),
    activeStartLesson: target
  });
}
