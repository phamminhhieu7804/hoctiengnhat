export type AppTab = 'today' | 'roadmap' | 'exams' | 'practice' | 'notes' | 'insights';

export interface ActiveNoteTarget {
  readonly anchorType: 'lesson' | 'grammar' | 'vocab' | 'kanji' | 'question' | 'general';
  readonly anchorId: string;
  readonly lessonId: number | null;
  readonly defaultTitle?: string;
}
