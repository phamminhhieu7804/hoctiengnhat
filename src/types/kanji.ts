export interface KanjiEntry {
  readonly char: string;
  readonly lessonIds: readonly number[];
  readonly hanViet: string;
  readonly onyomi: readonly string[];
  readonly kunyomi: readonly string[];
  readonly meaningVi: string;
  readonly strokeCount: number;
  readonly radical?: string;
  readonly lookalikes?: readonly string[];
  readonly strokeNoteVi?: string;
}

export interface KanjiRadicalGroup {
  readonly id: string;
  readonly radical: string;
  readonly nameJa: string;
  readonly hanViet: string;
  readonly meaningVi: string;
  readonly sampleChars: readonly string[];
  readonly tipVi: string;
}

export interface KanjiLookalikeGroup {
  readonly id: string;
  readonly chars: readonly string[];
  readonly trapSummaryVi: string;
  readonly distinguishTips: readonly string[];
}
