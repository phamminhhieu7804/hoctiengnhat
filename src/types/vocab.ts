export type StudyDirection = 'ja-to-vi' | 'vi-to-ja' | 'mixed';

export interface VocabItem {
  readonly id: string;
  readonly lessonId: number;
  readonly order: number;
  readonly kana: string;
  readonly kanji: string | null;
  readonly altJapanese: readonly string[];
  readonly meaningVi: string;
  readonly acceptedMeaningsVi: readonly string[];
  readonly noteVi?: string;
}

export interface LessonMeta {
  readonly id: number;
  readonly title: string;
  readonly topic: string;
  readonly vocabCount: number;
  readonly grammarSummary: readonly string[];
}
