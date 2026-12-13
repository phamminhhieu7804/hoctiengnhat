export type GrammarWorkbookKind = 'particle' | 'choice' | 'conjugation' | 'qa' | 'order';

export interface GrammarWorkbookItem {
  readonly id: string;
  readonly lessonId: number;
  readonly kind: GrammarWorkbookKind;
  readonly kindLabel: string;
  readonly promptJa: string;
  readonly promptVi: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
}

export type GrammarWbTuple = readonly [
  lessonId: number,
  kind: GrammarWorkbookKind,
  promptJa: string,
  promptVi: string,
  options: readonly string[],
  correctIndex: number,
  explanationVi: string
];

const KIND_LABELS: Readonly<Record<GrammarWorkbookKind, string>> = {
  particle: 'Điền trợ từ (標準問題集)',
  choice: 'Chọn từ / mẫu đúng',
  conjugation: 'Biến đổi mẫu câu',
  qa: 'Hỏi – Đáp hội thoại',
  order: 'Ghép thành câu đúng'
};

export function expandGrammarWorkbook(rows: readonly GrammarWbTuple[]): GrammarWorkbookItem[] {
  return rows.map(
    ([lessonId, kind, promptJa, promptVi, options, correctIndex, explanationVi], i) => ({
      id: `gwb-l${lessonId}-${i + 1}`,
      lessonId,
      kind,
      kindLabel: KIND_LABELS[kind],
      promptJa,
      promptVi,
      options,
      correctIndex,
      explanationVi
    })
  );
}
