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
}

export type StrictnessMode = 'group' | 'lesson';

export interface AppSettings {
  readonly defaultShowKanji: boolean;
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
}
