import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatDateKeyVi } from '../../core/planner/date-utils';
import type { DateOverride } from '../../types/planner';

export type TimeUnit = 'minutes' | 'hours';

export function UnitSelect({
  ariaLabel,
  disabled,
  unit,
  onChange,
  className
}: {
  ariaLabel: string;
  disabled?: boolean;
  unit: TimeUnit;
  onChange: (next: TimeUnit) => void;
  className: string;
}) {
  return (
    <select
      aria-label={ariaLabel}
      disabled={disabled}
      value={unit}
      onChange={(e) => onChange(e.target.value as TimeUnit)}
      className={className}
    >
      <option value="minutes">phút</option>
      <option value="hours">giờ</option>
    </select>
  );
}

function DateOverrideInputsRow({
  unit,
  val,
  note,
  onUnit,
  onVal,
  onNote
}: {
  unit: TimeUnit;
  val: string;
  note: string;
  onUnit: (u: TimeUnit) => void;
  onVal: (v: string) => void;
  onNote: (n: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        type="number"
        min={0}
        max={unit === 'hours' ? 12 : 720}
        step={unit === 'hours' ? 0.5 : 5}
        value={val}
        onChange={(e) => onVal(e.target.value)}
        aria-label="Thời lượng tùy chọn cho ngày"
        className="font-mono-num w-20 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1.5 text-xs font-bold"
      />
      <UnitSelect
        ariaLabel="Đơn vị thời gian ngày tùy chọn"
        unit={unit}
        onChange={onUnit}
        className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 py-1.5 text-xs font-semibold"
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

function DateOverrideHeader({
  dateKey,
  hasOverride,
  onReset
}: {
  dateKey: string;
  hasOverride: boolean;
  onReset: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-bold">Riêng ngày: {formatDateKeyVi(dateKey)}</span>
      {hasOverride && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ux-danger)]"
        >
          <RotateCcw className="h-3 w-3" /> Mặc định
        </button>
      )}
    </div>
  );
}

export function DateOverrideBox({
  dateKey,
  existingOverride,
  onSave
}: {
  dateKey: string;
  existingOverride?: DateOverride;
  onSave: (override: DateOverride | null) => void;
}) {
  const [unit, setUnit] = useState<TimeUnit>('minutes');
  const [val, setVal] = useState(existingOverride ? String(existingOverride.targetMinutes) : '45');
  const [note, setNote] = useState(existingOverride?.note ?? '');
  const toMinutes = () => Math.max(0, Math.round((Number(val) || 0) * (unit === 'hours' ? 60 : 1)));

  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5 space-y-2.5">
      <DateOverrideHeader
        dateKey={dateKey}
        hasOverride={Boolean(existingOverride)}
        onReset={() => onSave(null)}
      />
      <DateOverrideInputsRow
        unit={unit}
        val={val}
        note={note}
        onUnit={setUnit}
        onVal={setVal}
        onNote={setNote}
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onSave({ dateKey, targetMinutes: toMinutes(), note })}
          className="rounded-xl bg-[var(--ux-accent)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent-ink)]"
        >
          Áp dụng {unit === 'hours' ? 'giờ' : 'phút'}
        </button>
        <button
          type="button"
          onClick={() => onSave({ dateKey, targetMinutes: 0, note: note || 'Ngày nghỉ linh hoạt' })}
          className="rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] px-3 py-1.5 text-xs font-semibold"
        >
          Nghỉ ngày này
        </button>
      </div>
    </div>
  );
}
