import { useEffect, useState } from 'react';

export interface ProctorState {
  readonly started: boolean;
  readonly violations: number;
  readonly warning: string | null;
  readonly aborted: boolean;
  readonly remainingSeconds: number;
  readonly startExam: () => void;
  readonly dismissWarning: () => void;
}

function isBlockedShortcut(e: KeyboardEvent): boolean {
  const k = e.key.toLowerCase();
  if (e.key === 'PrintScreen' || e.key === 'F12') return true;
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['s', 'i', 'j', 'c'].includes(k)) return true;
  if ((e.ctrlKey || e.metaKey) && ['c', 'u', 's', 'p'].includes(k)) return true;
  return false;
}

function requestSafeFullscreen() {
  try {
    void document.documentElement.requestFullscreen?.();
  } catch {
    // Fullscreen unavailable in headless environments
  }
}

function attachProctorListeners(triggerViolation: (msg: string) => void): () => void {
  const onVis = () =>
    document.hidden && triggerViolation('CẤM rời tab / thu nhỏ màn hình trong giờ thi!');
  const onBlur = () =>
    triggerViolation('CẤM chuyển sang cửa sổ khác hoặc mở công cụ chụp màn hình!');
  const onKey = (e: KeyboardEvent) => {
    if (!isBlockedShortcut(e)) return;
    e.preventDefault();
    triggerViolation('CẤM chụp màn hình, sao chép hoặc mở DevTools khi đang thi thật!');
  };
  const onCtx = (e: Event) => {
    e.preventDefault();
    triggerViolation('CẤM chuột phải / sao chép đề trong môi trường thi thật!');
  };
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('blur', onBlur);
  window.addEventListener('keydown', onKey);
  window.addEventListener('keyup', onKey);
  document.addEventListener('contextmenu', onCtx);
  document.addEventListener('copy', onCtx);
  return () => {
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('keyup', onKey);
    document.removeEventListener('contextmenu', onCtx);
    document.removeEventListener('copy', onCtx);
  };
}

export function useExamProctor(
  enabled: boolean,
  submitted: boolean,
  timeLimitMinutes: number
): ProctorState {
  const [st, setSt] = useState({
    started: !enabled,
    violations: 0,
    warning: null as string | null,
    aborted: false
  });
  const [remainingSeconds, setRemainingSeconds] = useState(timeLimitMinutes * 60);

  const triggerViolation = (msg: string) => {
    setSt((p) => {
      if (!p.started || p.aborted) return p;
      const nextCount = p.violations + 1;
      return { ...p, violations: nextCount, warning: msg, aborted: nextCount >= 3 };
    });
  };

  useEffect(() => {
    if (!enabled || !st.started || submitted || st.aborted) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((sec) => (sec > 0 ? sec - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [enabled, st.started, submitted, st.aborted]);

  useEffect(() => {
    if (!enabled || !st.started || submitted || st.aborted) return;
    return attachProctorListeners(triggerViolation);
  }, [enabled, st.started, submitted, st.aborted]);

  const startExam = () => {
    requestSafeFullscreen();
    setSt({ started: true, violations: 0, warning: null, aborted: false });
  };
  const dismissWarning = () => {
    requestSafeFullscreen();
    setSt((p) => ({ ...p, warning: null }));
  };
  return { ...st, remainingSeconds, startExam, dismissWarning };
}
