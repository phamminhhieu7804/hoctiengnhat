export interface TranslationSentence {
  readonly id: string;
  readonly lessonId: number;
  readonly order: number;
  readonly grammarTag: string;
  readonly promptVi: string;
  readonly hintVi: string;
  readonly canonicalJa: string;
  readonly canonicalKana: string;
  readonly acceptedJa: readonly string[];
  readonly explanationVi: string;
}
