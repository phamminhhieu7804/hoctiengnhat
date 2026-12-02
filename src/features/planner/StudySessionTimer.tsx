import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, Timer } from 'lucide-react';

function ManualMinutesInput({ onCommit }: { onCommit: (mins: number) => void }) {
  const [val, setVal] = useState('20');
  return (
    <div className="flex items-center gap-1 border-l border-[var(--ux-line)] pl-2">
      <input
        type="number"
        min={1}
        max={360}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        aria-label="Nhập số phút đã tự học"
        className="font-mono-num w-14 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2 py-1 text-xs font-bold"
      />
      <button
        type="button"
        onClick={() => onCommit(Math.max(1, Number(val) || 0))}
        className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--ux-accent)]"
      >
        + Ghi phút
      </button>
    </div>
  );
}

function TimerControls({
  seconds,
  running,
  onToggle,
  onSave,
  onCommitManual
}: {
  seconds: number;
  running: boolean;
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
        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-accent)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {running ? 'Tạm dừng' : 'Bắt đầu'}
      </button>
      {seconds >= 30 && (
        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-mint)] px-3 py-1.5 text-xs font-bold text-white"
        >
          <CheckCircle2 className="h-3.5 w-3.5" /> Lưu {savedMins}p
        </button>
      )}
      <ManualMinutesInput onCommit={onCommitManual} />
    </div>
  );
}

export function StudySessionTimer({
  onCommitMinutes
}: {
  readonly onCommitMinutes: (minutes: number) => void;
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

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]">
          <Timer className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold">Đồng hồ phiên học</p>
          <p className="font-mono-num text-lg font-extrabold leading-none">
            {mm}:{ss}
          </p>
        </div>
      </div>
      <TimerControls
        seconds={seconds}
        running={running}
        onToggle={() => setRunning((r) => !r)}
        onSave={saveTimer}
        onCommitManual={onCommitMinutes}
      />
    </div>
  );
}
