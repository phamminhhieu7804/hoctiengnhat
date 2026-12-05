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

function MetricRow({
  logged,
  todayAvail,
  plan
}: {
  logged: number;
  todayAvail: number;
  plan: SchedulePlanResult;
}) {
  const cards = [
    { label: 'Hôm nay đã học', val: `${logged} / ${todayAvail} phút`, accent: true },
    {
      label: 'Xong Chặng 1',
      val: plan.stage1FinishDate ? formatDateKeyVi(plan.stage1FinishDate) : 'Đang tính',
      accent: false
    },
    {
      label: 'Hoàn thành N5',
      val: plan.projectedFinishDate ? formatDateKeyVi(plan.projectedFinishDate) : 'Chưa đủ ngày',
      accent: true
    },
    { label: 'Còn lại', val: `${Math.round(plan.totalRemainingMinutes / 60)} giờ`, accent: false }
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5"
        >
          <p className="text-[11px] font-semibold text-[var(--ux-ink-2)]">{c.label}</p>
          <p
            className={`mt-1 text-base font-extrabold ${c.accent ? 'text-[var(--ux-accent)]' : ''}`}
          >
            {c.val}
          </p>
        </div>
      ))}
    </div>
  );
}

interface PlannerRightProps {
  props: TodayPlannerScreenProps;
  selectedDateKey: string;
  onSelectDate: (dateKey: string) => void;
}

function PlannerRightColumn({ props, selectedDateKey, onSelectDate }: PlannerRightProps) {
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
  const launchBlock = (b: { kind: string; examId?: string; lessonId: number }) => {
    if (b.kind === 'srs') props.onOpenSrs();
    else if (b.examId) props.onOpenExam(b.examId);
    else props.onOpenLesson(b.lessonId <= 25 ? b.lessonId : 1);
  };
  return (
    <div className="space-y-4">
      <WeeklyPlanPanel
        selectedDateKey={selectedDateKey}
        todayDateKey={props.todayDateKey}
        plan={props.plan}
        config={props.config}
        dailyLogs={props.dailyLogs}
        completedSet={completedSet}
        onSelectDate={onSelectDate}
      />
      <DayPlanPanel
        dayPlan={selectedPlan}
        selectedDateKey={selectedDateKey}
        completedSet={completedSet}
        onToggleUnit={toggleUnit}
        onLaunchBlock={launchBlock}
      />
      <div className="flex items-center gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-4 py-3 text-xs text-[var(--ux-ink-2)]">
        <CalendarCheck2 className="h-4 w-4 shrink-0 text-[var(--ux-mint)]" />
        <span>
          Đang bật {activeDays} ngày/tuần. Nhấn từng ô ngày trên lịch để xem hoặc chỉnh phút riêng.
        </span>
      </div>
    </div>
  );
}

export function TodayPlannerScreen(props: TodayPlannerScreenProps) {
  const [selectedDateKey, setSelectedDateKey] = useState(props.todayDateKey);
  const [showEditor, setShowEditor] = useState(false);
  return (
    <div className="space-y-5">
      <MetricRow
        logged={props.loggedMinutesToday}
        todayAvail={props.plan.days[props.todayDateKey]?.availableMinutes ?? 0}
        plan={props.plan}
      />
      <StudySessionTimer onCommitMinutes={props.onLogMinutes} />
      <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
        <div className="space-y-4">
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
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-4 py-2.5 text-xs font-bold hover:border-[var(--ux-accent)]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[var(--ux-accent)]" />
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
        <PlannerRightColumn
          props={props}
          selectedDateKey={selectedDateKey}
          onSelectDate={setSelectedDateKey}
        />
      </div>
    </div>
  );
}
