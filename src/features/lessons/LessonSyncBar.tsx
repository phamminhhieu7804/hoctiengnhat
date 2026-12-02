import { CheckCircle2, Circle } from 'lucide-react';
import { getLessonCompletionSummary, getLessonUnitIds } from '../../core/planner/progress-sync';
import type { LessonProgress } from '../../types/progress';

const STEP_UNIT_MAP: Record<1 | 2 | 3 | 4, { suffixes: readonly string[]; label: string }> = {
  1: { suffixes: ['vocab', 'kanji'], label: 'Xong Bước 1 (Từ vựng & Kanji)' },
  2: { suffixes: ['grammar', 'trap'], label: 'Xong Bước 2 (Ngữ pháp & Bẫy)' },
  3: { suffixes: ['kaiwa', 'ai'], label: 'Xong Bước 3 (Kaiwa & AI)' },
  4: { suffixes: ['exam1', 'exam2'], label: 'Hoàn thành cả Bài' }
};

interface LessonSyncBarProps {
  readonly lessonId: number;
  readonly step: 1 | 2 | 3 | 4;
  readonly progress: LessonProgress | undefined;
  readonly completedUnitIds: readonly string[];
  readonly onToggleUnits: (unitIds: readonly string[], done: boolean, mins: number) => void;
}

export function LessonSyncBar({
  lessonId,
  step,
  progress,
  completedUnitIds,
  onToggleUnits
}: LessonSyncBarProps) {
  const completedSet = new Set(completedUnitIds);
  const summary = getLessonCompletionSummary(lessonId, progress, completedSet);
  const targetIds =
    step === 4
      ? getLessonUnitIds(lessonId)
      : STEP_UNIT_MAP[step].suffixes.map((s) => `u-${lessonId}-${s}`);
  const isTargetDone = step === 4 ? summary.isComplete : summary.stepDone[step];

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
        onClick={() => onToggleUnits(targetIds, !isTargetDone, step === 4 ? 45 : 20)}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
          isTargetDone
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
        }`}
      >
        {isTargetDone ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <Circle className="h-3.5 w-3.5" />
        )}
        {STEP_UNIT_MAP[step].label}
      </button>
    </div>
  );
}
