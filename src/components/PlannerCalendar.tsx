import { useMemo, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { addDaysToKey, parseDateKey, toDateKey } from '../core/planner/date-utils';
import type { AllocatedDayPlan } from '../types/planner';
import type { DayStreakStatus } from '../types/streak';

interface PlannerCalendarProps {
  readonly selectedDateKey: string;
  readonly todayDateKey: string;
  readonly onSelectDate: (dateKey: string) => void;
  readonly dayPlans: Readonly<Record<string, AllocatedDayPlan>>;
  readonly streakStatuses: Readonly<Record<string, DayStreakStatus>>;
}

interface CalendarCell {
  readonly dateKey: string;
  readonly dayNumber: number;
  readonly isCurrentMonth: boolean;
}

const WEEKDAY_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const;

function buildMonthGrid(year: number, monthZeroBased: number): CalendarCell[] {
  const firstDay = new Date(year, monthZeroBased, 1);
  const gridStart = addDaysToKey(toDateKey(firstDay), -((firstDay.getDay() + 6) % 7));
  return Array.from({ length: 42 }, (_, i) => {
    const key = addDaysToKey(gridStart, i);
    const dt = parseDateKey(key);
    return {
      dateKey: key,
      dayNumber: dt.getDate(),
      isCurrentMonth: dt.getMonth() === monthZeroBased && dt.getFullYear() === year
    };
  });
}

function CalendarHeader({
  viewYear,
  viewMonth,
  onToday,
  onShift
}: {
  viewYear: number;
  viewMonth: number;
  onToday: () => void;
  onShift: (delta: number) => void;
}) {
  return (
    <div className="u431-hd">
      <div className="u431-title">{`Tháng ${viewMonth + 1} / ${viewYear}`}</div>
      <div className="u431-nav">
        <button type="button" className="u431-today-btn" onClick={onToday}>
          Hôm nay
        </button>
        <button
          type="button"
          className="u431-btn"
          aria-label="Tháng trước"
          onClick={() => onShift(-1)}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="u431-btn"
          aria-label="Tháng sau"
          onClick={() => onShift(1)}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function DayCellButton({
  cell,
  plan,
  streakStatus,
  isSelected,
  isToday,
  onSelect
}: {
  cell: CalendarCell;
  plan?: AllocatedDayPlan;
  streakStatus?: DayStreakStatus;
  isSelected: boolean;
  isToday: boolean;
  onSelect: (key: string) => void;
}) {
  return (
    <button
      type="button"
      role="gridcell"
      aria-selected={isSelected}
      aria-label={`${cell.dateKey}${plan ? `, ${plan.availableMinutes} phút` : ''}`}
      data-out={!cell.isCurrentMonth}
      data-today={isToday}
      data-selected={isSelected}
      className="u431-d"
      onClick={() => onSelect(cell.dateKey)}
    >
      <span className="u431-num">{cell.dayNumber}</span>
      <span className="u431-meta">
        {streakStatus === 'completed' ? (
          <i className="u431-dot u431-dot-done" />
        ) : plan?.milestoneBadge ? (
          <i className="u431-dot u431-dot-milestone" />
        ) : plan && !plan.isPlannedRestDay ? (
          <span className="u431-min">{plan.availableMinutes}p</span>
        ) : plan?.isPlannedRestDay ? (
          <i className="u431-dot u431-dot-rest" />
        ) : null}
      </span>
    </button>
  );
}

function handleGridNavigation(
  e: KeyboardEvent<HTMLDivElement>,
  selectedKey: string,
  onJump: (k: string) => void,
  onShift: (d: number) => void
) {
  const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
  if (map[e.key] !== undefined) {
    e.preventDefault();
    onJump(addDaysToKey(selectedKey, map[e.key]));
  } else if (e.key === 'PageUp') {
    e.preventDefault();
    onShift(-1);
  } else if (e.key === 'PageDown') {
    e.preventDefault();
    onShift(1);
  }
}

function useCalendarMonth(selectedDateKey: string, onSelectDate: (k: string) => void) {
  const init = parseDateKey(selectedDateKey);
  const [view, setView] = useState({ year: init.getFullYear(), month: init.getMonth(), dir: '' });
  const cells = useMemo(() => buildMonthGrid(view.year, view.month), [view.year, view.month]);
  const shiftMonth = (d: number) => {
    const n = new Date(view.year, view.month + d, 1);
    setView({ year: n.getFullYear(), month: n.getMonth(), dir: d > 0 ? 'inR' : 'inL' });
  };
  const jumpToDate = (key: string) => {
    const dt = parseDateKey(key);
    if (dt.getFullYear() !== view.year || dt.getMonth() !== view.month) {
      const fwd = dt.getFullYear() * 12 + dt.getMonth() > view.year * 12 + view.month;
      setView({ year: dt.getFullYear(), month: dt.getMonth(), dir: fwd ? 'inR' : 'inL' });
    }
    onSelectDate(key);
  };
  return { view, cells, shiftMonth, jumpToDate };
}

export function PlannerCalendar(props: PlannerCalendarProps) {
  const { view, cells, shiftMonth, jumpToDate } = useCalendarMonth(
    props.selectedDateKey,
    props.onSelectDate
  );
  return (
    <section className="ux u431-card" aria-label="Lịch phân bổ học tập">
      <CalendarHeader
        viewYear={view.year}
        viewMonth={view.month}
        onToday={() => jumpToDate(props.todayDateKey)}
        onShift={shiftMonth}
      />
      <div className="u431-wd" aria-hidden="true">
        {WEEKDAY_HEADERS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div
        className="u431-vp"
        role="grid"
        tabIndex={0}
        onKeyDown={(e) => handleGridNavigation(e, props.selectedDateKey, jumpToDate, shiftMonth)}
      >
        <div
          key={`${view.year}-${view.month}`}
          className={`u431-gr ${view.dir ? `u431-${view.dir}` : ''}`}
        >
          {cells.map((c) => (
            <DayCellButton
              key={c.dateKey}
              cell={c}
              plan={props.dayPlans[c.dateKey]}
              streakStatus={props.streakStatuses[c.dateKey]}
              isSelected={c.dateKey === props.selectedDateKey}
              isToday={c.dateKey === props.todayDateKey}
              onSelect={jumpToDate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
