import { AlertTriangle, Clock, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';

export function ProctorBriefingCard({
  title,
  minutes,
  questionCount,
  onStart,
  onCancel
}: {
  readonly title: string;
  readonly minutes: number;
  readonly questionCount: number;
  readonly onStart: () => void;
  readonly onCancel: () => void;
}) {
  return (
    <div className="rounded-2xl border-2 border-[var(--ux-danger)]/50 bg-[var(--ux-surface)] p-6 space-y-4">
      <div className="flex items-center gap-2 text-[var(--ux-danger)]">
        <ShieldAlert className="h-6 w-6 shrink-0" />
        <h2 className="text-base font-extrabold">Quy chế Môi Trường Thi Thật Nghiêm Ngặt</h2>
      </div>
      <p className="text-sm font-bold">{title}</p>
      <ul className="list-disc space-y-1.5 pl-5 text-xs text-[var(--ux-ink-2)]">
        <li>
          Thời gian chuẩn: {minutes} phút cho {questionCount} câu (Không có phần Nghe).
        </li>
        <li>Màn hình sẽ khóa chế độ Toàn màn hình & chặn chọn văn bản / chuột phải / Copy.</li>
        <li>CẤM chụp màn hình (PrintScreen), CẤM thoát tab hoặc mở cửa sổ khác.</li>
        <li>Vi phạm quá 3 lần bài thi sẽ bị TỰ ĐỘNG HỦY kết quả ngay lập tức.</li>
      </ul>
      <div className="flex flex-wrap gap-2 pt-2">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-danger)] px-5 py-2.5 text-xs font-extrabold text-white"
        >
          <Lock className="h-3.5 w-3.5" /> Cam kết & Bắt đầu Thi Thật
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[var(--ux-line)] px-4 py-2.5 text-xs font-bold"
        >
          Quay lại
        </button>
      </div>
    </div>
  );
}

export function ProctorStatusBar({
  remainingSeconds,
  violations
}: {
  readonly remainingSeconds: number;
  readonly violations: number;
}) {
  const mm = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const ss = String(remainingSeconds % 60).padStart(2, '0');
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--ux-danger)]/35 bg-[var(--ux-danger)]/10 px-3.5 py-2 text-xs">
      <span className="inline-flex items-center gap-1.5 font-extrabold text-[var(--ux-danger)]">
        <ShieldCheck className="h-4 w-4" /> Thi Thật đang bật • Cấm thoát tab & Cấm chụp màn hình
      </span>
      <div className="flex items-center gap-3 font-bold">
        <span>Vi phạm: {violations}/3</span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface)] px-2 py-0.5 font-extrabold text-[var(--ux-ink)]">
          <Clock className="h-3.5 w-3.5" /> {mm}:{ss}
        </span>
      </div>
    </div>
  );
}

function ProctorAlertAction(p: { aborted: boolean; onResume: () => void; onQuit: () => void }) {
  return p.aborted ? (
    <button
      type="button"
      onClick={p.onQuit}
      className="w-full rounded-full bg-[var(--ux-danger)] py-2.5 text-xs font-extrabold text-white"
    >
      Thoát & Làm lại bài khác
    </button>
  ) : (
    <button
      type="button"
      onClick={p.onResume}
      className="w-full rounded-full bg-[var(--ux-accent)] py-2.5 text-xs font-extrabold text-[var(--ux-accent-ink)]"
    >
      Tôi đã hiểu & Tiếp tục làm bài
    </button>
  );
}

export function ProctorAlertModal({
  warning,
  violations,
  aborted,
  onResume,
  onQuit
}: {
  readonly warning: string | null;
  readonly violations: number;
  readonly aborted: boolean;
  readonly onResume: () => void;
  readonly onQuit: () => void;
}) {
  if (!warning && !aborted) return null;
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 pb-safe backdrop-blur-md"
    >
      <div className="max-w-md rounded-[28px] border-2 border-[var(--ux-danger)] bg-[var(--ux-surface)] p-6 text-center shadow-2xl space-y-3">
        <AlertTriangle className="mx-auto h-10 w-10 text-[var(--ux-danger)]" />
        <h3 className="text-base font-extrabold text-[var(--ux-danger)]">
          {aborted ? 'BÀI THI ĐÃ BỊ HỦY DO VI PHẠM!' : `CẢNH BÁO VI PHẠM (${violations}/3)`}
        </h3>
        <p className="text-xs font-bold text-[var(--ux-ink)]">
          {warning ?? 'Bạn đã thoát khỏi màn hình thi hoặc bấm phím chụp ảnh quá 3 lần.'}
        </p>
        <p className="text-[11px] text-[var(--ux-ink-2)]">
          Cấm thoát tab, cấm mở ứng dụng ngoài và cấm chụp màn hình trong giờ thi thật!
        </p>
        <ProctorAlertAction aborted={aborted} onResume={onResume} onQuit={onQuit} />
      </div>
    </div>
  );
}
