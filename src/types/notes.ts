export type NoteAnchorType = 'lesson' | 'grammar' | 'vocab' | 'kanji' | 'question' | 'general';

export type NoteHighlightColor = 'neutral' | 'amber' | 'mint' | 'rose' | 'violet';

export interface StudyNote {
  readonly id: string;
  readonly anchorType: NoteAnchorType;
  readonly anchorId: string;
  readonly lessonId: number | null;
  readonly title: string;
  readonly content: string;
  readonly highlightColor: NoteHighlightColor;
  readonly tags: readonly string[];
  readonly isPinned: boolean;
  readonly createdAt: number;
  readonly updatedAt: number;
}

export interface NoteDraftInput {
  readonly anchorType: NoteAnchorType;
  readonly anchorId: string;
  readonly lessonId: number | null;
  readonly title: string;
  readonly content: string;
  readonly highlightColor: NoteHighlightColor;
  readonly tags: readonly string[];
}
