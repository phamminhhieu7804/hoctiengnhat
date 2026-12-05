import { useState } from 'react';
import { Lock, Play, ShieldCheck, Target } from 'lucide-react';
import { LESSONS } from '../../data/lessons';

interface TargetLessonSelectorCardProps {
  readonly activeStartLesson: number;
  readonly unlockedUpToLesson: number;
  readonly onSelectStartLesson: (lessonId: number) => void;
  readonly onStartPlacementForLesson: (lessonId: number) => void;
}

function TargetSelectRow({
  target,
  effectiveUnlocked,
  canApplyDirectly,
  onChangeTarget,
  onAction
}: {
  target: number;
  effectiveUnlocked: number;
  canApplyDirectly: boolean;
  onChangeTarget: (next: number) => void;
  onAction: () => void;
}) {
  const btnLabel = canApplyDirectly
    ? `Áp dụng Bài ${target} vào Hôm nay & Lịch tuần`
    : `Làm Test JLPT Mở Khóa Bài ${target} (Bài 1–${target - 1})`;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2.5">
      <select
        aria-label="Chọn bài muốn học"
        value={target}
        onChange={(e) => onChangeTarget(Number(e.target.value))}
        className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-bold"
      >
        {LESSONS.map((l) => (
          <option key={l.id} value={l.id}>
            {l.title}: {l.topic} {l.id <= effectiveUnlocked ? '✓' : '🔒'}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={onAction}
        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold ${
          canApplyDirectly
            ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
            : 'bg-[var(--ux-amber)] text-slate-950'
        }`}
      >
        <Play className="h-3.5 w-3.5" />
        {btnLabel}
      </button>
    </div>
  );
}

export function TargetLessonSelectorCard({
  activeStartLesson,
  unlockedUpToLesson,
  onSelectStartLesson,
  onStartPlacementForLesson
}: TargetLessonSelectorCardProps) {
  const [target, setTarget] = useState(activeStartLesson);
  const effectiveUnlocked = Math.max(1, unlockedUpToLesson, activeStartLesson);
  const canApplyDirectly = target <= effectiveUnlocked;
  const onAction = () =>
    canApplyDirectly ? onSelectStartLesson(target) : onStartPlacementForLesson(target);

  return (
    <div className="rounded-2xl border border-[var(--ux-accent)]/35 bg-[var(--ux-surface)] p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">
            <Target className="h-3.5 w-3.5" /> Chọn bài muốn bắt đầu học
          </span>
          <h3 className="text-sm font-extrabold">
            Đồng bộ ngay sang trang Hôm nay, Lịch tuần & Tiến độ
          </h3>
          <p className="text-xs text-[var(--ux-ink-2)]">
            Đang học từ <b>Bài {activeStartLesson}</b> (đã mở khóa tới{' '}
            <b>Bài {effectiveUnlocked}</b>). Muốn nhảy cóc phải qua test JLPT 100% Từ vựng + Kanji +
            Ngữ pháp các bài trước (≥ 85%).
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-surface-2)] px-2.5 py-1 text-xs font-bold text-[var(--ux-ink-2)]">
          {canApplyDirectly ? (
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--ux-mint)]" />
          ) : (
            <Lock className="h-3.5 w-3.5 text-[var(--ux-amber)]" />
          )}
          {canApplyDirectly ? 'Đã mở khóa' : 'Cần test JLPT'}
        </span>
      </div>
      <TargetSelectRow
        target={target}
        effectiveUnlocked={effectiveUnlocked}
        canApplyDirectly={canApplyDirectly}
        onChangeTarget={setTarget}
        onAction={onAction}
      />
    </div>
  );
}
