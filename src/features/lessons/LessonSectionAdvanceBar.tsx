import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { LessonSectionMeta } from './lesson-sections';

interface LessonSectionAdvanceBarProps {
  readonly current: LessonSectionMeta;
  readonly next: LessonSectionMeta | undefined;
  readonly onCompleteAndNext: () => void;
  readonly onNextOnly: () => void;
}

function AdvanceActionButtons({
  current,
  next,
  onCompleteAndNext,
  onNextOnly
}: {
  current: LessonSectionMeta;
  next: LessonSectionMeta;
  onCompleteAndNext: () => void;
  onNextOnly: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {!current.done && (
        <button
          type="button"
          onClick={onNextOnly}
          className="min-h-10 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold text-[var(--ux-ink-2)]"
        >
          Xem tiếp
        </button>
      )}
      <button
        type="button"
        onClick={onCompleteAndNext}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--ux-accent)] px-3.5 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        {current.done
          ? `Học tiếp: ${next.shortLabel}`
          : `Xong ${current.shortLabel} → Học tiếp: ${next.shortLabel}`}
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/**
 * Footer CTA shown at the bottom of each lesson section so learners can finish the part and move to the next one.
 */
export function LessonSectionAdvanceBar(p: LessonSectionAdvanceBarProps) {
  if (!p.next) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--ux-accent)]/30 bg-[var(--ux-surface)] p-3.5">
      <div className="space-y-0.5">
        <p className="flex items-center gap-1.5 text-xs font-extrabold">
          {p.current.done ? (
            <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" />
          ) : (
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[var(--ux-accent-soft)] text-[10px] text-[var(--ux-accent)]">
              {p.current.stepNum}
            </span>
          )}
          {p.current.done
            ? `Đã hoàn thành ${p.current.shortLabel}`
            : `Học xong phần ${p.current.shortLabel}?`}
        </p>
        <p className="text-[11px] text-[var(--ux-ink-2)]">
          Phần tiếp theo: {p.next.stepNum}. {p.next.title}
        </p>
      </div>
      <AdvanceActionButtons
        current={p.current}
        next={p.next}
        onCompleteAndNext={p.onCompleteAndNext}
        onNextOnly={p.onNextOnly}
      />
    </div>
  );
}
