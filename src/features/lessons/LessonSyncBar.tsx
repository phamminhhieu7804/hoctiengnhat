import { CheckCircle2, Circle } from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import type { LessonProgress } from '../../types/progress';
import type { LessonSectionMeta } from './lesson-sections';

interface LessonSyncBarProps {
  readonly lessonId: number;
  readonly activeSection: LessonSectionMeta;
  readonly progress: LessonProgress | undefined;
  readonly completedUnitIds: readonly string[];
  readonly onToggleSectionDone: () => void;
}

/**
 * Displays roadmap sync progress bar and a quick completion toggle for the active lesson section.
 */
export function LessonSyncBar({
  lessonId,
  activeSection,
  progress,
  completedUnitIds,
  onToggleSectionDone
}: LessonSyncBarProps) {
  const completedSet = new Set(completedUnitIds);
  const summary = getLessonCompletionSummary(lessonId, progress, completedSet);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3.5 py-2.5">
      <div className="min-w-[160px] flex-1 space-y-1">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="text-[var(--ux-ink-2)]">
            Tiến độ đồng bộ lộ trình: {summary.doneCount}/{summary.totalCount} mục
          </span>
          <span className="text-[var(--ux-accent)]">{summary.percent}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--ux-surface-3)]">
          <div
            className="h-full rounded-full bg-[var(--ux-mint)] transition-all"
            style={{ width: `${summary.percent}%` }}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={onToggleSectionDone}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
          activeSection.done
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
        }`}
      >
        {activeSection.done ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <Circle className="h-3.5 w-3.5" />
        )}
        {activeSection.done
          ? `Đã xong: ${activeSection.shortLabel}`
          : `Xong phần ${activeSection.stepNum} (${activeSection.shortLabel})`}
      </button>
    </div>
  );
}
