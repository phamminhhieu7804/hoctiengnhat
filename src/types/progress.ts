import type { AiConfig } from './ai';
import type { ExamAttempt, MistakeRecord } from './exam';
import type { StudyNote } from './notes';
import type { StudyScheduleConfig } from './planner';
import type { DailyActivityLog } from './streak';

export interface VocabProgress {
  readonly vocabId: string;
  readonly srsLevel: number;
  readonly intervalDays: number;
  readonly nextReviewAt: number;
  readonly mistakeCount: number;
  readonly correctCount: number;
  readonly passedJaToVi: boolean;
  readonly passedViToJa: boolean;
}

export interface KanjiProgress {
  readonly char: string;
  readonly srsLevel: number;
  readonly nextReviewAt: number;
  readonly mistakeCount: number;
  readonly passed: boolean;
}

export interface LessonProgress {
  readonly lessonId: number;
  readonly passedChunksJaToVi: readonly number[];
  readonly passedChunksViToJa: readonly number[];
  readonly passedFullLesson: boolean;
  readonly passedKanji: boolean;
  readonly passedSentenceIds: readonly string[];
  readonly exam1BestScore?: number;
  readonly exam2BestScore?: number;
}

export type StrictnessMode = 'group' | 'lesson';

export interface AppSettings {
  readonly defaultShowKanji: boolean;
  readonly defaultShowFurigana: boolean;
  readonly shuffleEnabled: boolean;
  readonly autoPlayAudio: boolean;
  readonly romajiImeEnabled: boolean;
  readonly strictnessMode: StrictnessMode;
  readonly theme: 'light' | 'dark';
}

export interface StudyDatabaseState {
  readonly vocabProgress: Record<string, VocabProgress>;
  readonly kanjiProgress: Record<string, KanjiProgress>;
  readonly lessonProgress: Record<number, LessonProgress>;
  readonly settings: AppSettings;
  readonly scheduleConfig: StudyScheduleConfig;
  readonly completedUnitIds: readonly string[];
  readonly learnedGrammarIds: readonly string[];
  readonly passedGrammarCheckpointIds: readonly string[];
  readonly dailyLogs: Record<string, DailyActivityLog>;
  readonly bonusFreezeTokens: number;
  readonly notes: readonly StudyNote[];
  readonly examAttempts: readonly ExamAttempt[];
  readonly mistakeLogs: readonly MistakeRecord[];
  readonly aiConfig: AiConfig;
  readonly masteredVerbLessons?: readonly number[];
  readonly completedReadingIds?: readonly string[];
  readonly passedTrapDrillIds?: readonly string[];
  readonly passedLessonTestIds?: readonly number[];
  readonly activeStartLesson?: number;
  readonly unlockedUpToLesson?: number;
}
