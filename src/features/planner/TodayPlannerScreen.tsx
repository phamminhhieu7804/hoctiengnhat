import { useState } from 'react';
import { CalendarCheck2, SlidersHorizontal } from 'lucide-react';
import { PlannerCalendar } from '../../components/PlannerCalendar';
import { formatDateKeyVi } from '../../core/planner/date-utils';
import type {
  DateOverride,
  SchedulePlanResult,
  StudyScheduleConfig,
  WeekdayIndex
} from '../../types/planner';
import type { DailyActivityLog, StreakSummary } from '../../types/streak';
import { AvailabilityEditor } from './AvailabilityEditor';
import { DayPlanPanel } from './DayPlanPanel';
import { StudySessionTimer } from './StudySessionTimer';
import { WeeklyPlanPanel } from './WeeklyPlanPanel';

interface TodayPlannerScreenProps {
  readonly plan: SchedulePlanResult;
  readonly streak: StreakSummary;
  readonly todayDateKey: string;
  readonly config: StudyScheduleConfig;
  readonly completedUnitIds: readonly string[];
  readonly dailyLogs: Readonly<Record<string, DailyActivityLog>>;
  readonly loggedMinutesToday: number;
  readonly onUpdateWeeklyRule: (
    w: WeekdayIndex,
    enabled: boolean,
    mins: number,
    start?: string
  ) => void;
  readonly onSetDateOverride: (override: DateOverride | null, dateKey: string) => void;
  readonly onUpdateScheduleConfig: (patch: Partial<StudyScheduleConfig>) => void;
  readonly onToggleUnitCompleted: (
    unitId: string,
    done: boolean,
    mins: number,
    dateKey: string,
    target: number
  ) => void;
  readonly onLogMinutes: (mins: number) => void;
  readonly onOpenLesson: (lessonId: number) => void;
  readonly onOpenExam: (examId: string) => void;
  readonly onOpenSrs: () => void;
}

function TodayHeroCard({
  todayDateKey,
  logged,
  todayAvail,
  onLogMinutes
}: {
  todayDateKey: string;
  logged: number;
  todayAvail: number;
  onLogMinutes: (mins: number) => void;
}) {
  const pct = todayAvail > 0 ? Math.min(100, Math.round((logged / todayAvail) * 100)) : 0;
  return (
    <div className="apple-hero-dark space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">
            Hôm nay · {formatDateKeyVi(todayDateKey)}
          </p>
          <p className="tabular-nums mt-0.5 text-2xl font-extrabold leading-tight">
            {logged}{' '}
            <span className="text-sm font-semibold text-white/60">/ {todayAvail} phút</span>
          </p>
        </div>
        <span className="tabular-nums rounded-full bg-white/12 px-2.5 py-1 text-xs font-bold text-white">
          {pct}% mục tiêu
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-[#34c759] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <StudySessionTimer onCommitMinutes={onLogMinutes} embedded />
    </div>
  );
}

function compactDateLabel(dateKey: string): string {
  return formatDateKeyVi(dateKey).replace(/^[^,]+,\s*/, '');
}

function MilestoneStrip({ plan }: { plan: SchedulePlanResult }) {
  const cards = [
    {
      label: 'Xong Chặng 1',
      val: plan.stage1FinishDate ? compactDateLabel(plan.stage1FinishDate) : 'Đang tính',
      accent: false
    },
    {
      label: 'Hoàn thành N5',
      val: plan.projectedFinishDate ? compactDateLabel(plan.projectedFinishDate) : 'Chưa đủ ngày',
      accent: true
    },
    {
      label: 'Còn lại',
      val: `${Math.round(plan.totalRemainingMinutes / 60)} giờ`,
      accent: false
    }
  ];
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {cards.map((c) => (
        <div key={c.label} className="apple-card p-3">
          <p className="truncate text-[10px] font-semibold text-[var(--ux-ink-2)]">{c.label}</p>
          <p
            className={`tabular-nums mt-0.5 truncate text-xs font-extrabold sm:text-sm ${
              c.accent ? 'text-[var(--ux-accent)]' : ''
            }`}
          >
            {c.val}
          </p>
        </div>
      ))}
    </div>
  );
}

function PlannerRightColumn(p: {
  props: TodayPlannerScreenProps;
  selectedDateKey: string;
  onSelectDate: (dateKey: string) => void;
}) {
  const { props, selectedDateKey, onSelectDate } = p;
  const selectedPlan = props.plan.days[selectedDateKey];
  const completedSet = new Set(props.completedUnitIds);
  const activeDays = Object.values(props.config.weeklyRules).filter((r) => r.enabled).length;
  const toggleUnit = (b: { unitId: string; assignedMinutes: number }, done: boolean) =>
    props.onToggleUnitCompleted(
      b.unitId,
      done,
      b.assignedMinutes,
      selectedDateKey,
      selectedPlan?.availableMinutes ?? 60
    );
  const launchBlock = (b: { kind: string; examId?: string; lessonId: number }) =>
    b.kind === 'srs'
      ? props.onOpenSrs()
      : b.examId
        ? props.onOpenExam(b.examId)
        : props.onOpenLesson(b.lessonId <= 25 ? b.lessonId : 1);
  return (
    <div className="space-y-4">
      <DayPlanPanel
        dayPlan={selectedPlan}
        selectedDateKey={selectedDateKey}
        completedSet={completedSet}
        onToggleUnit={toggleUnit}
        onLaunchBlock={launchBlock}
      />
      <WeeklyPlanPanel
        selectedDateKey={selectedDateKey}
        todayDateKey={props.todayDateKey}
        plan={props.plan}
        config={props.config}
        dailyLogs={props.dailyLogs}
        completedSet={completedSet}
        onSelectDate={onSelectDate}
      />
      <div className="apple-card flex items-center gap-2 px-4 py-3 text-xs text-[var(--ux-ink-2)]">
        <CalendarCheck2 className="h-4 w-4 shrink-0 text-[var(--ux-mint)]" aria-hidden="true" />
        <span>
          Đang bật {activeDays} ngày/tuần. Nhấn từng ô ngày trên lịch để chỉnh phút riêng.
        </span>
      </div>
    </div>
  );
}

/**
 * Daily planner hub surfacing today's hero timer, active study blocks, collapsible weekly view, and #431 calendar.
 */
export function TodayPlannerScreen(props: TodayPlannerScreenProps) {
  const [selectedDateKey, setSelectedDateKey] = useState(props.todayDateKey);
  const [showEditor, setShowEditor] = useState(false);
  return (
    <div className="space-y-4">
      <TodayHeroCard
        todayDateKey={props.todayDateKey}
        logged={props.loggedMinutesToday}
        todayAvail={props.plan.days[props.todayDateKey]?.availableMinutes ?? 0}
        onLogMinutes={props.onLogMinutes}
      />
      <MilestoneStrip plan={props.plan} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-start">
        <PlannerRightColumn
          props={props}
          selectedDateKey={selectedDateKey}
          onSelectDate={setSelectedDateKey}
        />
        <div className="space-y-3">
          <PlannerCalendar
            selectedDateKey={selectedDateKey}
            todayDateKey={props.todayDateKey}
            onSelectDate={setSelectedDateKey}
            dayPlans={props.plan.days}
            streakStatuses={props.streak.dayStatuses}
          />
          <button
            type="button"
            onClick={() => setShowEditor((v) => !v)}
            className="apple-card flex min-h-11 w-full items-center justify-center gap-2 px-4 text-xs font-bold hover:text-[var(--ux-accent)]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[var(--ux-accent)]" aria-hidden="true" />
            {showEditor ? 'Ẩn cấu hình ngày rảnh' : 'Chỉnh ngày rảnh & số phút học'}
          </button>
          {showEditor && (
            <AvailabilityEditor
              config={props.config}
              selectedDateKey={selectedDateKey}
              onUpdateWeeklyRule={props.onUpdateWeeklyRule}
              onSetDateOverride={props.onSetDateOverride}
              onToggleIntroLesson={(inc) =>
                props.onUpdateScheduleConfig({ includeIntroLesson: inc })
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
