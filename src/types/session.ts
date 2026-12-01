import type { StudyDirection, VocabItem } from './vocab';

export type SessionMode = 'chunk' | 'full-lesson' | 'srs-review' | 'mistakes';
export type CardDirection = 'ja-to-vi' | 'vi-to-ja';
export type SessionStatus = 'prompting' | 'revealed-correct' | 'revealed-wrong' | 'completed';

export interface GradeResult {
  readonly isCorrect: boolean;
  readonly matchType: 'exact' | 'synonym' | 'mismatch';
  readonly normalizedInput: string;
  readonly matchedTarget?: string;
}

export interface SessionCard {
  readonly vocab: VocabItem;
  readonly direction: CardDirection;
}

export interface StudySessionState {
  readonly lessonId: number | null;
  readonly chunkIndex: number | null;
  readonly mode: SessionMode;
  readonly directionSetting: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly originalItems: readonly VocabItem[];
  readonly queue: readonly SessionCard[];
  readonly currentIndex: number;
  readonly status: SessionStatus;
  readonly userInput: string;
  readonly lastGrade: GradeResult | null;
  readonly resetCount: number;
  readonly wrongVocabIds: readonly string[];
}
