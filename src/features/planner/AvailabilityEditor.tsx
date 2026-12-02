import { useState } from 'react';
import { CalendarClock, RotateCcw } from 'lucide-react';
import { formatDateKeyVi } from '../../core/planner/date-utils';
import type { DateOverride, StudyScheduleConfig, WeekdayIndex } from '../../types/planner';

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

function WeekdayTimeInputs({
  label,
  rule,
  onChange
}: {
  label: string;
  rule: StudyScheduleConfig['weeklyRules'][WeekdayIndex];
  onChange: (enabled: boolean, minutes: number, start?: string) => void;
}) {
  const hrs = Math.floor(rule.targetMinutes / 60);
  const mins = rule.targetMinutes % 60;
  const hint = rule.enabled && hrs > 0 ? `(${hrs}g${mins > 0 ? `${mins}p` : ''})` : '';
  return (
    <div className="flex items-center gap-2">
      <input
        type="time"
        aria-label={`Giờ bắt đầu ${label}`}
        value={rule.preferredStartTime ?? '20:00'}
        disabled={!rule.enabled}
        onChange={(e) => onChange(rule.enabled, rule.targetMinutes, e.target.value)}
        className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 py-1 text-xs disabled:opacity-40"
      />
      <input
        type="number"
        min={0}
        max={720}
        step={5}
        disabled={!rule.enabled}
        aria-label={`Số phút học ${label}`}
        value={rule.enabled ? rule.targetMinutes : 0}
        onChange={(e) => onChange(true, Number(e.target.value) || 0, rule.preferredStartTime)}
        className="font-mono-num w-16 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 py-1 text-right text-xs font-bold disabled:opacity-40"
      />
      <span className="text-[11px] text-[var(--ux-ink-2)]">phút {hint}</span>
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
              e.target.checked ? Math.max(15, rule.targetMinutes || 60) : 0,
              rule.preferredStartTime
            )
          }
          className="h-4 w-4 accent-[var(--ux-accent)]"
        />
        <span className="w-16">{label}</span>
      </label>
      <WeekdayTimeInputs label={label} rule={rule} onChange={onChange} />
    </div>
  );
}

function OverrideInputs({
  mins,
  note,
  onMins,
  onNote
}: {
  mins: string;
  note: string;
  onMins: (v: string) => void;
  onNote: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        type="number"
        min={0}
        max={720}
        value={mins}
        onChange={(e) => onMins(e.target.value)}
        aria-label="Số phút tùy chọn cho ngày"
        className="font-mono-num w-20 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1.5 text-xs font-bold"
      />
      <input
        type="text"
        value={note}
        onChange={(e) => onNote(e.target.value)}
        placeholder="Ghi chú (bận họp...)"
        className="min-w-[130px] flex-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1.5 text-xs"
      />
    </div>
  );
}

function DateOverrideBox({
  dateKey,
  existingOverride,
  onSave
}: {
  dateKey: string;
  existingOverride?: DateOverride;
  onSave: (override: DateOverride | null) => void;
}) {
  const [mins, setMins] = useState(
    existingOverride ? String(existingOverride.targetMinutes) : '45'
  );
  const [note, setNote] = useState(existingOverride?.note ?? '');
  const apply = (val: number, fallback: string) =>
    onSave({ dateKey, targetMinutes: val, note: note || fallback });
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold">Riêng ngày: {formatDateKeyVi(dateKey)}</span>
        {existingOverride && (
          <button
            type="button"
            onClick={() => onSave(null)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ux-danger)]"
          >
            <RotateCcw className="h-3 w-3" /> Mặc định
          </button>
        )}
      </div>
      <OverrideInputs mins={mins} note={note} onMins={setMins} onNote={setNote} />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => apply(Math.max(0, Number(mins) || 0), '')}
          className="rounded-xl bg-[var(--ux-accent)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent-ink)]"
        >
          Áp dụng phút
        </button>
        <button
          type="button"
          onClick={() => apply(0, 'Ngày nghỉ linh hoạt')}
          className="rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] px-3 py-1.5 text-xs font-semibold"
        >
          Nghỉ ngày này
        </button>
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
