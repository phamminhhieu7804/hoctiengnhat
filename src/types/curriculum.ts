import type { TrackStage } from './planner';

export interface GrammarExample {
  readonly ja: string;
  readonly kana?: string;
  readonly vi: string;
}

export interface GrammarDrillItem {
  readonly promptJa: string;
  readonly promptVi: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly hintVi: string;
}

export interface GrammarPoint {
  readonly id: string;
  readonly pattern: string;
  readonly meaningVi: string;
  readonly explanationVi: string;
  readonly examples: readonly GrammarExample[];
  readonly drill?: GrammarDrillItem;
}

export interface TrapNote {
  readonly id: string;
  readonly lessonId: number;
  readonly category: 'particle' | 'conjugation' | 'exception' | 'pronunciation' | 'culture';
  readonly title: string;
  readonly detailVi: string;
  readonly wrongExample?: string;
  readonly rightExample?: string;
}

export interface DialogueLine {
  readonly speaker: string;
  readonly ja?: string;
  readonly kana?: string;
  readonly vi: string;
}

export interface LessonDialogue {
  readonly titleVi: string;
  readonly contextVi: string;
  readonly lines: readonly DialogueLine[];
}

export interface CultureReferenceItem {
  readonly termJa: string;
  readonly reading?: string;
  readonly meaningVi: string;
}

export interface LessonStepGuide {
  readonly step: 1 | 2 | 3 | 4;
  readonly title: string;
  readonly durationLabel: string;
  readonly instructionVi: string;
}

export interface LessonGuideData {
  readonly lessonId: number;
  readonly stage: TrackStage;
  readonly title: string;
  readonly topic: string;
  readonly themeFocus: string;
  readonly estimatedHoursLabel: string;
  readonly recommendedSessions: string;
  readonly estimatedMinutes: number;
  readonly stepGuides: readonly LessonStepGuide[];
  readonly grammarPoints: readonly GrammarPoint[];
  readonly trapNotes: readonly TrapNote[];
  readonly dialogue: LessonDialogue;
  readonly cultureTopicTitle: string;
  readonly cultureItems: readonly CultureReferenceItem[];
  readonly coreKanjiChars: readonly string[];
}

export interface ReadingGlossaryItem {
  readonly termJa: string;
  readonly kana: string;
  readonly meaningVi: string;
}

export interface ReadingQuestion {
  readonly id: string;
  readonly promptJa: string;
  readonly promptVi: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
}

export interface ReadingPassage {
  readonly id: string;
  readonly lessonId: number;
  readonly kind: 'warm-up' | 'main-reading' | 'plus-alpha';
  readonly titleJa: string;
  readonly titleVi: string;
  readonly paragraphsJa: readonly string[];
  readonly paragraphsKana: readonly string[];
  readonly glossary: readonly ReadingGlossaryItem[];
  readonly summaryVi: string;
  readonly questions: readonly ReadingQuestion[];
}

export interface JlptTrapDrill {
  readonly id: string;
  readonly lessonId: number;
  readonly kind: 'trap' | 'star-sort';
  readonly badge: string;
  readonly promptJa: string;
  readonly promptVi: string;
  readonly segments?: readonly string[];
  readonly starSlotIndex?: number;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
}
