import { useState } from 'react';
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { addDaysToKey, formatShortDateVi, getWeekDateKeys } from '../../core/planner/date-utils';
import { getAvailableMinutesForDate } from '../../core/planner/schedule-engine';
import type {
  AllocatedBlock,
  AllocatedDayPlan,
  SchedulePlanResult,
  StudyScheduleConfig
} from '../../types/planner';
import type { DailyActivityLog } from '../../types/streak';

interface WeeklyPlanPanelProps {
  readonly selectedDateKey: string;
  readonly todayDateKey: string;
  readonly plan: SchedulePlanResult;
  readonly config: StudyScheduleConfig;
  readonly dailyLogs: Readonly<Record<string, DailyActivityLog>>;
  readonly completedSet: ReadonlySet<string>;
  readonly onSelectDate: (dateKey: string) => void;
}

function formatBlockChip(b: AllocatedBlock): string {
  const part = b.totalSlices && b.totalSlices > 1 ? ` (${b.sliceIndex}/${b.totalSlices})` : '';
  return `${b.title}${part} • ${b.assignedMinutes}p`;
}

function DayStatusBadges({
  dateKey,
  todayKey,
  tomorrowKey
}: {
  dateKey: string;
  todayKey: string;
  tomorrowKey: string;
}) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {dateKey === todayKey && (
        <span className="rounded-md bg-[var(--ux-accent)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ux-accent-ink)]">
          Hôm nay
        </span>
      )}
      {dateKey === tomorrowKey && (
        <span className="rounded-md bg-[var(--ux-mint)]/15 px-1.5 py-0.5 text-[10px] font-bold text-[var(--ux-mint)]">
          Hôm sau
        </span>
      )}
    </span>
  );
}

interface WeekDayContentProps {
  dateKey: string;
  todayKey: string;
  dayPlan?: AllocatedDayPlan;
  dayLog?: DailyActivityLog;
  availMins: number;
  completedSet: ReadonlySet<string>;
}

function getPastDayMessage(availMins: number, dayLog?: DailyActivityLog): string {
  const mins = dayLog?.studiedMinutes ?? 0;
  if (mins > 0) {
    return `Đã học ${mins}/${availMins || dayLog?.targetMinutes || 0} phút (${dayLog?.completedUnitIds.length ?? 0} mục)`;
  }
  return availMins === 0 ? 'Ngày nghỉ dự kiến' : 'Ngày đã qua';
}

function WeekDayContent(props: WeekDayContentProps) {
  const { dateKey, todayKey, dayPlan, dayLog, availMins, completedSet } = props;
  if (dateKey < todayKey) {
    return (
      <p className="text-[11px] text-[var(--ux-ink-3)]">{getPastDayMessage(availMins, dayLog)}</p>
    );
  }
  if (!dayPlan || dayPlan.isPlannedRestDay) {
    return <p className="text-[11px] text-[var(--ux-ink-3)]">Nghỉ dự kiến (không mất chuỗi)</p>;
  }
  if (dayPlan.blocks.length === 0) {
    return <p className="text-[11px] text-[var(--ux-mint)]">Hoàn thành hết lộ trình N5</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {dayPlan.blocks.map((b) => {
        const done = completedSet.has(b.unitId);
        return (
          <span
            key={b.blockId}
            className={`rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${
              done
                ? 'border-[var(--ux-mint)]/35 bg-[var(--ux-mint)]/10 text-[var(--ux-mint)] line-through'
                : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink)]'
            }`}
          >
            {formatBlockChip(b)}
          </span>
        );
      })}
    </div>
  );
}

interface WeekDayRowProps extends WeekDayContentProps {
  tomorrowKey: string;
  isSelected: boolean;
  onSelect: () => void;
}

function WeekDayRow(props: WeekDayRowProps) {
  const { dateKey, todayKey, tomorrowKey, isSelected, dayPlan, availMins, onSelect } = props;
  const budgetText =
    availMins === 0
      ? 'Nghỉ'
      : dayPlan
        ? `${dayPlan.allocatedMinutes}/${dayPlan.availableMinutes}p`
        : `${availMins}p`;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full flex-col gap-1.5 rounded-xl border p-2.5 text-left transition ${
        isSelected
          ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)]/50'
          : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)]/70 hover:border-[var(--ux-line-2)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-[var(--ux-ink)]">
            {formatShortDateVi(dateKey)}
          </span>
          <DayStatusBadges dateKey={dateKey} todayKey={todayKey} tomorrowKey={tomorrowKey} />
        </div>
        <span className="rounded-md bg-[var(--ux-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">
          {budgetText}
        </span>
      </div>
      <WeekDayContent {...props} />
    </button>
  );
}

interface WeeklyHeaderProps {
  rangeLabel: string;
  inCurrentWeek: boolean;
  mondayKey: string;
  todayDateKey: string;
  onSelectDate: (k: string) => void;
}

function WeeklyHeader(props: WeeklyHeaderProps) {
  const { rangeLabel, inCurrentWeek, mondayKey, todayDateKey, onSelectDate } = props;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ux-accent)]">
          <CalendarDays className="h-3.5 w-3.5" /> Lịch học tuần (Thứ 2 → Chủ nhật)
        </p>
        <h3 className="text-sm font-extrabold">{rangeLabel}</h3>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Tuần trước"
          onClick={() => onSelectDate(addDaysToKey(mondayKey, -7))}
          className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-1.5 hover:border-[var(--ux-accent)]"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        {!inCurrentWeek && (
          <button
            type="button"
            onClick={() => onSelectDate(todayDateKey)}
            className="rounded-lg bg-[var(--ux-accent-soft)] px-2 py-1 text-[11px] font-bold text-[var(--ux-accent)]"
          >
            Tuần này
          </button>
        )}
        <button
          type="button"
          aria-label="Tuần sau"
          onClick={() => onSelectDate(addDaysToKey(mondayKey, 7))}
          className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-1.5 hover:border-[var(--ux-accent)]"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function PastDaysToggle({
  pastCount,
  showPast,
  onToggle
}: {
  pastCount: number;
  showPast: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-surface-2)] px-3 py-1 text-[11px] font-semibold text-[var(--ux-ink-2)] hover:text-[var(--ux-accent)]"
    >
      {showPast ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      {showPast ? `Ẩn ${pastCount} ngày đã qua` : `Hiện ${pastCount} ngày đã qua`}
    </button>
  );
}

export function WeeklyPlanPanel(props: WeeklyPlanPanelProps) {
  const { selectedDateKey, todayDateKey, plan, config, dailyLogs, completedSet, onSelectDate } =
    props;
  const [showPast, setShowPast] = useState(false);
  const weekKeys = getWeekDateKeys(selectedDateKey);
  const tomorrowKey = addDaysToKey(todayDateKey, 1);
  const inCur = weekKeys.includes(todayDateKey);
  const pastCount = weekKeys.filter((k) => k < todayDateKey).length;
  const visibleKeys = showPast || !inCur ? weekKeys : weekKeys.filter((k) => k >= todayDateKey);
  return (
    <div className="apple-card space-y-2.5 p-4">
      <WeeklyHeader
        rangeLabel={`${formatShortDateVi(weekKeys[0])} → ${formatShortDateVi(weekKeys[6])}`}
        inCurrentWeek={inCur}
        mondayKey={weekKeys[0]}
        todayDateKey={todayDateKey}
        onSelectDate={onSelectDate}
      />
      {inCur && pastCount > 0 && (
        <PastDaysToggle
          pastCount={pastCount}
          showPast={showPast}
          onToggle={() => setShowPast((v) => !v)}
        />
      )}
      <div className="space-y-1.5">
        {visibleKeys.map((key) => (
          <WeekDayRow
            key={key}
            dateKey={key}
            todayKey={todayDateKey}
            tomorrowKey={tomorrowKey}
            isSelected={key === selectedDateKey}
            dayPlan={plan.days[key]}
            dayLog={dailyLogs[key]}
            availMins={getAvailableMinutesForDate(config, key)}
            completedSet={completedSet}
            onSelect={() => onSelectDate(key)}
          />
        ))}
      </div>
    </div>
  );
}
