import type { AppSettings, LessonProgress, StudyDatabaseState } from '../types/progress';

export const DEFAULT_SETTINGS: AppSettings = {
  defaultShowKanji: true,
  shuffleEnabled: true,
  autoPlayAudio: false,
  romajiImeEnabled: true,
  strictnessMode: 'group',
  theme: 'light'
};

/**
 * Returns an initial empty StudyDatabaseState.
 */
export function createInitialDatabaseState(): StudyDatabaseState {
  return {
    vocabProgress: {},
    kanjiProgress: {},
    lessonProgress: {},
    settings: DEFAULT_SETTINGS
  };
}

/**
 * Returns a default LessonProgress record for a given lesson.
 */
export function createEmptyLessonProgress(lessonId: number): LessonProgress {
  return {
    lessonId,
    passedChunksJaToVi: [],
    passedChunksViToJa: [],
    passedFullLesson: false,
    passedKanji: false,
    passedSentenceIds: []
  };
}
