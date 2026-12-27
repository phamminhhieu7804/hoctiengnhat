import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, Timer } from 'lucide-react';

function ManualMinutesInput({
  onCommit,
  embedded
}: {
  onCommit: (mins: number) => void;
  embedded?: boolean;
}) {
  const [val, setVal] = useState('20');
  const inpCls = embedded
    ? 'bg-white/12 text-white border-white/20 placeholder:text-white/50'
    : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink)] border-[var(--ux-line)]';
  const btnCls = embedded
    ? 'bg-white/14 text-white hover:bg-white/22'
    : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]';
  return (
    <div className="flex items-center gap-1.5">
      <input
        type="number"
        min={1}
        max={360}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        aria-label="Nhập số phút đã tự học"
        className={`font-mono-num min-h-9 w-14 rounded-full border px-2.5 text-center text-xs font-bold outline-none ${inpCls}`}
      />
      <button
        type="button"
        onClick={() => onCommit(Math.max(1, Number(val) || 0))}
        className={`min-h-9 rounded-full px-3 text-xs font-bold transition ${btnCls}`}
      >
        + Ghi phút
      </button>
    </div>
  );
}

function TimerControls({
  seconds,
  running,
  embedded,
  onToggle,
  onSave,
  onCommitManual
}: {
  seconds: number;
  running: boolean;
  embedded?: boolean;
  onToggle: () => void;
  onSave: () => void;
  onCommitManual: (m: number) => void;
}) {
  const savedMins = Math.max(1, Math.round(seconds / 60));
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--ux-accent)] px-3.5 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        {running ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {running ? 'Tạm dừng' : 'Bắt đầu'}
      </button>
      {seconds >= 30 && (
        <button
          type="button"
          onClick={onSave}
          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#34c759] px-3 text-xs font-bold text-[#0b0c12]"
        >
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Lưu {savedMins}p
        </button>
      )}
      <ManualMinutesInput onCommit={onCommitManual} embedded={embedded} />
    </div>
  );
}

/**
 * Stopwatch and quick manual-minute logger; renders sleek dark-surface controls when embedded inside the hero card.
 */
export function StudySessionTimer({
  onCommitMinutes,
  embedded = false
}: {
  readonly onCommitMinutes: (minutes: number) => void;
  readonly embedded?: boolean;
}) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const saveTimer = () => {
    onCommitMinutes(Math.max(1, Math.round(seconds / 60)));
    setRunning(false);
    setSeconds(0);
  };
  const wrapCls = embedded
    ? 'flex flex-wrap items-center justify-between gap-2.5 border-t border-white/12 pt-3'
    : 'apple-card flex flex-wrap items-center justify-between gap-3 p-3.5';
  const iconTone = embedded ? 'text-white/75' : 'text-[var(--ux-accent)]';
  return (
    <div className={wrapCls}>
      <div className="flex items-center gap-2">
        <Timer className={`h-4 w-4 ${iconTone}`} aria-hidden="true" />
        <span className={`text-xs font-semibold ${embedded ? 'text-white/75' : ''}`}>
          Đồng hồ phiên học
        </span>
        <span className="font-mono-num text-sm font-extrabold">{`${mm}:${ss}`}</span>
      </div>
      <TimerControls
        seconds={seconds}
        running={running}
        embedded={embedded}
        onToggle={() => setRunning((r) => !r)}
        onSave={saveTimer}
        onCommitManual={onCommitMinutes}
      />
    </div>
  );
}
