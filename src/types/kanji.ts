export interface KanjiEntry {
  readonly char: string;
  readonly lessonIds: readonly number[];
  readonly hanViet: string;
  readonly onyomi: readonly string[];
  readonly kunyomi: readonly string[];
  readonly meaningVi: string;
  readonly strokeCount: number;
}
