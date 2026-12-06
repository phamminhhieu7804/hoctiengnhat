import { AlertTriangle, RotateCcw } from 'lucide-react';
import { formatJaWithKana } from '../../core/grader/format-term';
import { ALL_VOCAB } from '../../data/vocab';
import type { VocabProgress } from '../../types/progress';

interface MistakeNotebookProps {
  readonly vocabProgress: Record<string, VocabProgress>;
  readonly onReviewMistakes: () => void;
}

/**
 * Lists words with past mistakes so the learner can target weak vocabulary.
 */
export function MistakeNotebook({ vocabProgress, onReviewMistakes }: MistakeNotebookProps) {
  const weakItems = ALL_VOCAB.filter((v) => (vocabProgress[v.id]?.mistakeCount ?? 0) > 0)
    .sort(
      (a, b) => (vocabProgress[b.id]?.mistakeCount ?? 0) - (vocabProgress[a.id]?.mistakeCount ?? 0)
    )
    .slice(0, 8);

  return (
    <section className="space-y-3 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <AlertTriangle className="h-4 w-4 text-[var(--color-danger)]" />
          <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Từ hay sai</h3>
        </div>
        {weakItems.length > 0 && (
          <button
            type="button"
            onClick={onReviewMistakes}
            className="inline-flex min-h-9 items-center gap-1 rounded-xl bg-[var(--color-danger)] px-3 text-xs font-bold text-[var(--color-text-on-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Ôn ngay
          </button>
        )}
      </div>

      {weakItems.length === 0 ? (
        <p className="text-xs text-[var(--color-text-secondary)]">
          Chưa có từ sai nào. Hãy duy trì độ chính xác 100%!
        </p>
      ) : (
        <ul className="space-y-1.5">
          {weakItems.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between rounded-xl bg-[var(--color-bg-subtle)] px-3 py-2 text-xs"
            >
              <span className="font-jp font-bold text-[var(--color-text-primary)]">
                {formatJaWithKana(item.kanji, item.kana)}
              </span>
              <span className="font-mono-num font-bold text-[var(--color-danger)]">
                Sai {vocabProgress[item.id]?.mistakeCount}×
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
