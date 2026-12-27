import { useState } from 'react';
import { Lock, Play, ShieldCheck, Target } from 'lucide-react';
import { PlacementChecklistPanel } from '../../components/PlacementChecklistPanel';
import { LESSONS } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';

interface TargetLessonSelectorCardProps {
  readonly activeStartLesson: number;
  readonly unlockedUpToLesson: number;
  readonly passedLessonTestIds: readonly number[];
  readonly lessonProgress: Readonly<Record<number, LessonProgress>>;
  readonly onSelectStartLesson: (lessonId: number) => void;
  readonly onStartPlacementForLesson: (
    sourceLessonId: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
  readonly onStartCumulativePlacement?: (
    fromLesson: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
}

function TargetSelectRow({
  target,
  effectiveUnlocked,
  canApplyDirectly,
  onChangeTarget,
  onApply
}: {
  target: number;
  effectiveUnlocked: number;
  canApplyDirectly: boolean;
  onChangeTarget: (next: number) => void;
  onApply: () => void;
}) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2.5">
      <select
        aria-label="Chọn bài muốn học"
        value={target}
        onChange={(e) => onChangeTarget(Number(e.target.value))}
        className="min-h-10 w-full min-w-0 max-w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold sm:flex-1"
      >
        {LESSONS.map((l) => (
          <option key={l.id} value={l.id}>
            {l.title}: {l.topic} {l.id <= effectiveUnlocked ? '✓' : '🔒'}
          </option>
        ))}
      </select>
      {canApplyDirectly && (
        <button
          type="button"
          onClick={onApply}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          <Play className="h-3.5 w-3.5" /> Áp dụng Bài {target} vào Hôm nay & Lịch tuần
        </button>
      )}
    </div>
  );
}

function TargetHeaderRow({
  activeStartLesson,
  effectiveUnlocked,
  canApplyDirectly,
  target
}: {
  activeStartLesson: number;
  effectiveUnlocked: number;
  canApplyDirectly: boolean;
  target: number;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-1">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">
          <Target className="h-3.5 w-3.5" /> Chọn bài muốn bắt đầu học
        </span>
        <h3 className="text-sm font-extrabold">
          Đồng bộ ngay sang trang Hôm nay, Lịch tuần & Tiến độ
        </h3>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Đang học từ <b>Bài {activeStartLesson}</b> (đã mở khóa tới <b>Bài {effectiveUnlocked}</b>
          ). Muốn nhảy tới bài cao hơn, bạn test đầy đủ từng bài nhỏ phía dưới (mỗi bài phủ 100% Từ
          vựng + Chữ Hán + Ngữ pháp, đạt ≥ 85%).
        </p>
      </div>
      <span className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-surface-2)] px-2.5 py-1 text-xs font-bold text-[var(--ux-ink-2)]">
        {canApplyDirectly ? (
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--ux-mint)]" />
        ) : (
          <Lock className="h-3.5 w-3.5 text-[var(--ux-amber)]" />
        )}
        {canApplyDirectly ? 'Đã mở khóa' : `Test từng bài (1→${target - 1})`}
      </span>
    </div>
  );
}

export function TargetLessonSelectorCard({
  activeStartLesson,
  unlockedUpToLesson,
  passedLessonTestIds,
  lessonProgress,
  onSelectStartLesson,
  onStartPlacementForLesson,
  onStartCumulativePlacement
}: TargetLessonSelectorCardProps) {
  const [target, setTarget] = useState(activeStartLesson);
  const effectiveUnlocked = Math.max(1, unlockedUpToLesson, activeStartLesson);
  const canApplyDirectly = target <= effectiveUnlocked;

  return (
    <div className="rounded-2xl border border-[var(--ux-accent)]/35 bg-[var(--ux-surface)] p-4">
      <TargetHeaderRow
        activeStartLesson={activeStartLesson}
        effectiveUnlocked={effectiveUnlocked}
        canApplyDirectly={canApplyDirectly}
        target={target}
      />
      <TargetSelectRow
        target={target}
        effectiveUnlocked={effectiveUnlocked}
        canApplyDirectly={canApplyDirectly}
        onChangeTarget={setTarget}
        onApply={() => onSelectStartLesson(target)}
      />
      {!canApplyDirectly && (
        <PlacementChecklistPanel
          targetLesson={target}
          passedLessonTestIds={passedLessonTestIds}
          lessonProgress={lessonProgress}
          onLaunchLessonTest={onStartPlacementForLesson}
          onLaunchCumulativeTest={onStartCumulativePlacement}
        />
      )}
    </div>
  );
}
