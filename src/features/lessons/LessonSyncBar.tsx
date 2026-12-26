import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import type { LessonProgress } from '../../types/progress';

interface LessonSyncBarProps {
  readonly lessonId: number;
  readonly progress: LessonProgress | undefined;
  readonly completedUnitIds: readonly string[];
}

/**
 * Slim hairline roadmap sync progress indicator below the 7-button tab strip (completion CTA lives once at the bottom).
 */
export function LessonSyncBar({ lessonId, progress, completedUnitIds }: LessonSyncBarProps) {
  const completedSet = new Set(completedUnitIds);
  const summary = getLessonCompletionSummary(lessonId, progress, completedSet);

  return (
    <div className="flex items-center gap-3 px-0.5">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--ux-surface-3)]">
        <div
          className="h-full rounded-full bg-[var(--ux-mint)] transition-all duration-300"
          style={{ width: `${summary.percent}%` }}
        />
      </div>
      <span className="tabular-nums whitespace-nowrap text-[11px] font-semibold text-[var(--ux-ink-2)]">
        Tiến độ đồng bộ lộ trình: {summary.doneCount}/{summary.totalCount} mục ({summary.percent}%)
      </span>
    </div>
  );
}
