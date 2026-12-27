import { ArrowLeft, Eye, EyeOff, PenSquare } from 'lucide-react';
import type { LessonMeta } from '../../data/lessons';

function HeaderIconActions({
  showFurigana,
  onToggleFurigana,
  onQuickNote
}: {
  showFurigana: boolean;
  onToggleFurigana: () => void;
  onQuickNote: () => void;
}) {
  const furiTone = showFurigana
    ? 'border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
    : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]';
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <button
        type="button"
        onClick={onToggleFurigana}
        aria-label={showFurigana ? 'Ẩn Furigana' : 'Hiện Furigana'}
        aria-pressed={showFurigana}
        className={`flex h-9 items-center gap-1 rounded-full border px-2.5 text-xs font-bold ${furiTone}`}
      >
        {showFurigana ? (
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">Furigana</span>
      </button>
      <button
        type="button"
        onClick={onQuickNote}
        aria-label="Ghi chú bài học"
        className="flex h-9 items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 text-xs font-bold text-[var(--ux-accent)]"
      >
        <PenSquare className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Ghi chú</span>
      </button>
    </div>
  );
}

/**
 * Single-row compact lesson header keeping title, Furigana toggle, and note trigger on one line on mobile.
 */
export function LessonHeaderBar({
  lesson,
  hoursLabel,
  showFurigana,
  onBack,
  onToggleFurigana,
  onQuickNote
}: {
  lesson: LessonMeta;
  hoursLabel: string;
  showFurigana: boolean;
  onBack: () => void;
  onToggleFurigana: () => void;
  onQuickNote: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại lộ trình"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ux-accent)]">
            {lesson.title} · {hoursLabel}
          </p>
          <h1 className="font-jp truncate text-base font-extrabold leading-tight sm:text-lg">
            {lesson.topic}
          </h1>
        </div>
      </div>
      <HeaderIconActions
        showFurigana={showFurigana}
        onToggleFurigana={onToggleFurigana}
        onQuickNote={onQuickNote}
      />
    </div>
  );
}
