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
    <div className="flex flex-wrap items-center gap-1.5">
      {!current.done && (
        <button
          type="button"
          onClick={onNextOnly}
          className="min-h-9 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 text-[11px] font-bold text-[var(--ux-ink-2)]"
        >
          Xem tiếp
        </button>
      )}
      <button
        type="button"
        onClick={onCompleteAndNext}
        className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[var(--ux-accent)] px-3 text-[11px] font-extrabold text-[var(--ux-accent-ink)]"
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">
          {current.done
            ? `Học tiếp: ${next.shortLabel}`
            : `Xong ${current.shortLabel} → Học tiếp: ${next.shortLabel}`}
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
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
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--ux-accent)]/25 bg-[var(--ux-surface)] px-3 py-2.5">
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-[11px] font-extrabold">
          {p.current.done ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--ux-mint)]" />
          ) : (
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--ux-accent-soft)] text-[10px] text-[var(--ux-accent)]">
              {p.current.stepNum}
            </span>
          )}
          <span className="truncate">
            {p.current.done
              ? `Đã xong ${p.current.shortLabel}`
              : `Xong ${p.current.shortLabel}? Tiếp: ${p.next.stepNum}. ${p.next.shortLabel}`}
          </span>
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
