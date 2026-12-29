import { BookCheck } from 'lucide-react';
import { GWB_REVIEW_100_EXAM } from '../../data/exams/gwb-review-100';

/**
 * Compact card linking directly to the 100-point official grammar workbook final review (pp. 61-64).
 */
export function GwbReviewCard({ bestScore, onStart }: { bestScore?: number; onStart: () => void }) {
  const exam = GWB_REVIEW_100_EXAM;
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ux-accent)]/25 bg-[var(--ux-surface)] p-4">
      <div className="min-w-0 flex-1 space-y-1">
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ux-accent)]">
          <BookCheck className="h-3 w-3" aria-hidden="true" /> 標準問題集 • Trang 61–64
        </span>
        <h2 className="text-sm font-extrabold">{exam.title}</h2>
        <p className="text-xs text-[var(--ux-ink-2)]">{exam.subtitle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2.5">
        <span className="tabular-nums text-xs font-bold text-[var(--ux-ink-2)]">
          {bestScore !== undefined
            ? `Cao nhất: ${bestScore}/${exam.maxScore}`
            : `${exam.maxScore} câu • ${exam.timeLimitMinutes} phút`}
        </span>
        <button
          type="button"
          onClick={onStart}
          className="min-h-10 rounded-full bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          Làm đề 100 điểm
        </button>
      </div>
    </section>
  );
}
