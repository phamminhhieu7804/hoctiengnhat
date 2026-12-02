import { ArrowRight, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { formatDateKeyVi } from '../../core/planner/date-utils';
import type { AllocatedBlock, AllocatedDayPlan } from '../../types/planner';

function BlockBadgeRow({
  assignedMinutes,
  sliceIndex,
  totalSlices
}: {
  assignedMinutes: number;
  sliceIndex?: number;
  totalSlices?: number;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="rounded-md bg-[var(--ux-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">
        {assignedMinutes} phút
      </span>
      {totalSlices && totalSlices > 1 && (
        <span className="rounded-md bg-[var(--ux-accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">
          Phần {sliceIndex}/{totalSlices}
        </span>
      )}
    </div>
  );
}

function DayBlockCard({
  block,
  isDone,
  onToggle,
  onLaunch
}: {
  block: AllocatedBlock;
  isDone: boolean;
  onToggle: () => void;
  onLaunch: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5">
      <button
        type="button"
        onClick={onToggle}
        className="mt-0.5 shrink-0 text-[var(--ux-accent)]"
        aria-label="Đánh dấu hoàn thành"
      >
        {isDone ? (
          <CheckCircle2 className="h-5 w-5 text-[var(--ux-mint)]" />
        ) : (
          <Circle className="h-5 w-5" />
        )}
      </button>
      <div className="min-w-0 flex-1">
        <BlockBadgeRow
          assignedMinutes={block.assignedMinutes}
          sliceIndex={block.sliceIndex}
          totalSlices={block.totalSlices}
        />
        <h4 className={`mt-1 text-sm font-bold ${isDone ? 'line-through opacity-60' : ''}`}>
          {block.title}
        </h4>
        <p className="mt-0.5 text-xs text-[var(--ux-ink-2)]">{block.summary}</p>
      </div>
      <button
        type="button"
        onClick={onLaunch}
        className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[var(--ux-surface)] px-2.5 py-1.5 text-xs font-bold hover:text-[var(--ux-accent)]"
      >
        Học <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function DayPlanHeader({
  dayPlan,
  selectedDateKey
}: {
  dayPlan?: AllocatedDayPlan;
  selectedDateKey: string;
}) {
  const title = dayPlan?.isPlannedRestDay
    ? 'Ngày nghỉ dự kiến (Không mất chuỗi)'
    : `Phân bổ ${dayPlan?.allocatedMinutes ?? 0} / ${dayPlan?.availableMinutes ?? 0} phút`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-xs font-semibold text-[var(--ux-accent)]">
          {formatDateKeyVi(selectedDateKey)}
        </p>
        <h3 className="text-base font-extrabold">{title}</h3>
      </div>
      {dayPlan?.milestoneBadge && (
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-warn)]/15 px-3 py-1 text-xs font-bold text-[var(--ux-warn)]">
          <Sparkles className="h-3.5 w-3.5" />
          {dayPlan.milestoneBadge === 'mock-jlpt-n5' ? 'Thi thử JLPT N5' : 'Cột mốc Chặng 1'}
        </span>
      )}
    </div>
  );
}

export function DayPlanPanel({
  dayPlan,
  selectedDateKey,
  completedSet,
  onToggleUnit,
  onLaunchBlock
}: {
  dayPlan?: AllocatedDayPlan;
  selectedDateKey: string;
  completedSet: Set<string>;
  onToggleUnit: (b: AllocatedBlock, nextDone: boolean) => void;
  onLaunchBlock: (b: AllocatedBlock) => void;
}) {
  const emptyMsg = dayPlan?.isPlannedRestDay
    ? 'Ngày nghỉ dự kiến. Hệ thống tự dồn bài sang các ngày tiếp theo.'
    : 'Chưa có bài phân bổ cho ngày này.';
  return (
    <div className="space-y-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
      <DayPlanHeader dayPlan={dayPlan} selectedDateKey={selectedDateKey} />
      {!dayPlan || dayPlan.blocks.length === 0 ? (
        <p className="rounded-xl bg-[var(--ux-surface-2)] p-4 text-xs text-[var(--ux-ink-2)]">
          {emptyMsg}
        </p>
      ) : (
        <div className="space-y-2.5">
          {dayPlan.blocks.map((b) => (
            <DayBlockCard
              key={b.blockId}
              block={b}
              isDone={completedSet.has(b.unitId)}
              onToggle={() => onToggleUnit(b, !completedSet.has(b.unitId))}
              onLaunch={() => onLaunchBlock(b)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
