import { getTodayDateKey } from '../core/planner/date-utils';
import type { AiConfig } from '../types/ai';
import type { StudyScheduleConfig } from '../types/planner';
import type { AppSettings, LessonProgress, StudyDatabaseState } from '../types/progress';

export const DEFAULT_SETTINGS: AppSettings = {
  defaultShowKanji: true,
  defaultShowFurigana: true,
  shuffleEnabled: true,
  autoPlayAudio: false,
  romajiImeEnabled: true,
  strictnessMode: 'group',
  theme: 'light'
};

export function createDefaultScheduleConfig(
  todayKey: string = getTodayDateKey()
): StudyScheduleConfig {
  return {
    startDate: todayKey,
    includeIntroLesson: true,
    weeklyRules: {
      0: { enabled: true, targetMinutes: 90, preferredStartTime: '09:00' },
      1: { enabled: true, targetMinutes: 60, preferredStartTime: '20:00' },
      2: { enabled: true, targetMinutes: 60, preferredStartTime: '20:00' },
      3: { enabled: true, targetMinutes: 60, preferredStartTime: '20:00' },
      4: { enabled: true, targetMinutes: 60, preferredStartTime: '20:00' },
      5: { enabled: true, targetMinutes: 60, preferredStartTime: '20:00' },
      6: { enabled: false, targetMinutes: 0, preferredStartTime: '09:00' }
    },
    dateOverrides: {},
    srsBudgetRatio: 0.18,
    minStreakRatio: 0.5,
    strictUnlockThreshold: 0.8
  };
}

export const DEFAULT_AI_CONFIG: AiConfig = {
  mode: 'offline-tutor',
  endpointUrl: 'http://localhost:11434/v1/chat/completions',
  modelName: 'qwen2.5:7b'
};

/**
 * Returns an initial empty StudyDatabaseState.
 */
export function createInitialDatabaseState(): StudyDatabaseState {
  return {
    vocabProgress: {},
    kanjiProgress: {},
    lessonProgress: {},
    settings: DEFAULT_SETTINGS,
    scheduleConfig: createDefaultScheduleConfig(),
    completedUnitIds: [],
    learnedGrammarIds: [],
    passedGrammarCheckpointIds: [],
    dailyLogs: {},
    bonusFreezeTokens: 1,
    notes: [],
    examAttempts: [],
    mistakeLogs: [],
    aiConfig: DEFAULT_AI_CONFIG,
    masteredVerbLessons: [],
    completedReadingIds: [],
    passedTrapDrillIds: [],
    passedLessonTestIds: [],
    activeStartLesson: 1,
    unlockedUpToLesson: 1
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
