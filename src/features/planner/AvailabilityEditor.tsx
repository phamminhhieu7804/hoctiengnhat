import { useState } from 'react';
import { CalendarClock } from 'lucide-react';
import type { DateOverride, StudyScheduleConfig, WeekdayIndex } from '../../types/planner';
import { DateOverrideBox, UnitSelect, type TimeUnit } from './DateOverrideBox';

interface AvailabilityEditorProps {
  readonly config: StudyScheduleConfig;
  readonly selectedDateKey: string;
  readonly onUpdateWeeklyRule: (
    weekday: WeekdayIndex,
    enabled: boolean,
    targetMinutes: number,
    preferredStartTime?: string
  ) => void;
  readonly onSetDateOverride: (override: DateOverride | null, dateKey: string) => void;
  readonly onToggleIntroLesson: (include: boolean) => void;
}

const WEEKDAY_LIST: ReadonlyArray<{ readonly day: WeekdayIndex; readonly label: string }> = [
  { day: 1, label: 'Thứ 2' },
  { day: 2, label: 'Thứ 3' },
  { day: 3, label: 'Thứ 4' },
  { day: 4, label: 'Thứ 5' },
  { day: 5, label: 'Thứ 6' },
  { day: 6, label: 'Thứ 7' },
  { day: 0, label: 'Chủ Nhật' }
];

function formatDurationHint(targetMinutes: number, unit: TimeUnit, enabled: boolean): string {
  if (!enabled) return '';
  if (unit === 'hours') return `(${targetMinutes}p)`;
  const hrs = Math.floor(targetMinutes / 60);
  const mins = targetMinutes % 60;
  return hrs > 0 ? `(${hrs}g${mins > 0 ? `${mins}p` : ''})` : '';
}

function parseInputToMinutes(raw: string, unit: TimeUnit): number {
  const num = Number(raw);
  const next = raw.trim() === '' || Number.isNaN(num) ? 0 : unit === 'hours' ? num * 60 : num;
  return Math.max(0, Math.min(720, Math.round(next)));
}

function DurationWithUnitInput({
  label,
  targetMinutes,
  disabled,
  onChangeMinutes
}: {
  label: string;
  targetMinutes: number;
  disabled: boolean;
  onChangeMinutes: (mins: number) => void;
}) {
  const [unit, setUnit] = useState<TimeUnit>('minutes');
  const [rawText, setRawText] = useState<string | null>(null);
  const converted = unit === 'hours' ? Number((targetMinutes / 60).toFixed(2)) : targetMinutes;
  const shownValue = disabled ? '0' : (rawText ?? String(converted));

  return (
    <div className="flex items-center gap-1.5">
      <input
        type="number"
        min={0}
        max={unit === 'hours' ? 12 : 720}
        step={unit === 'hours' ? 0.5 : 5}
        disabled={disabled}
        aria-label={`Thời lượng học ${label}`}
        value={shownValue}
        onChange={(e) => {
          setRawText(e.target.value);
          onChangeMinutes(parseInputToMinutes(e.target.value, unit));
        }}
        onBlur={() => setRawText(null)}
        className="font-mono-num w-16 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 py-1 text-right text-xs font-bold disabled:opacity-40"
      />
      <UnitSelect
        ariaLabel={`Đơn vị thời gian ${label}`}
        disabled={disabled}
        unit={unit}
        onChange={(u) => {
          setUnit(u);
          setRawText(null);
        }}
        className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-1.5 py-1 text-xs font-semibold disabled:opacity-40"
      />
      <span className="min-w-[40px] text-[11px] text-[var(--ux-ink-2)]">
        {formatDurationHint(targetMinutes, unit, !disabled)}
      </span>
    </div>
  );
}

function WeekdayRuleRow({
  label,
  rule,
  onChange
}: {
  label: string;
  rule: StudyScheduleConfig['weeklyRules'][WeekdayIndex];
  onChange: (enabled: boolean, minutes: number, start?: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2">
      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
        <input
          type="checkbox"
          checked={rule.enabled}
          onChange={(e) =>
            onChange(
              e.target.checked,
              e.target.checked ? rule.targetMinutes || 60 : rule.targetMinutes,
              rule.preferredStartTime
            )
          }
          className="h-4 w-4 accent-[var(--ux-accent)]"
        />
        <span className="w-16">{label}</span>
      </label>
      <div className="flex items-center gap-2">
        <input
          type="time"
          aria-label={`Giờ bắt đầu ${label}`}
          value={rule.preferredStartTime ?? '20:00'}
          disabled={!rule.enabled}
          onChange={(e) => onChange(rule.enabled, rule.targetMinutes, e.target.value)}
          className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 py-1 text-xs disabled:opacity-40"
        />
        <DurationWithUnitInput
          label={label}
          targetMinutes={rule.targetMinutes}
          disabled={!rule.enabled}
          onChangeMinutes={(mins) => onChange(rule.enabled, mins, rule.preferredStartTime)}
        />
      </div>
    </div>
  );
}

export function AvailabilityEditor({
  config,
  selectedDateKey,
  onUpdateWeeklyRule,
  onSetDateOverride,
  onToggleIntroLesson
}: AvailabilityEditorProps) {
  return (
    <div className="space-y-4 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarClock className="h-4 w-4 text-[var(--ux-accent)]" />
          <h3 className="text-sm font-bold">Thiết lập thời gian rảnh tự do</h3>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--ux-ink-2)]">
          <input
            type="checkbox"
            checked={config.includeIntroLesson}
            onChange={(e) => onToggleIntroLesson(e.target.checked)}
            className="h-4 w-4 accent-[var(--ux-accent)]"
          />{' '}
          Gồm Bài 0
        </label>
      </div>
      <div className="grid gap-2">
        {WEEKDAY_LIST.map((w) => (
          <WeekdayRuleRow
            key={w.day}
            label={w.label}
            rule={config.weeklyRules[w.day]}
            onChange={(en, mins, start) => onUpdateWeeklyRule(w.day, en, mins, start)}
          />
        ))}
      </div>
      <DateOverrideBox
        key={selectedDateKey}
        dateKey={selectedDateKey}
        existingOverride={config.dateOverrides[selectedDateKey]}
        onSave={(ov) => onSetDateOverride(ov, selectedDateKey)}
      />
    </div>
  );
}
