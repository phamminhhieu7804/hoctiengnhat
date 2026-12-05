import { ArrowLeft, Eye, EyeOff, MessageSquare, PenSquare } from 'lucide-react';
import type { LessonMeta } from '../../data/lessons';

function HeaderQuickButtons({
  showFurigana,
  onToggleFurigana,
  onQuickNote,
  onOpenKaiwa
}: {
  showFurigana: boolean;
  onToggleFurigana: () => void;
  onQuickNote: () => void;
  onOpenKaiwa?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {onOpenKaiwa && (
        <button
          type="button"
          onClick={onOpenKaiwa}
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-1.5 text-xs font-bold hover:border-[var(--ux-accent)]"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[var(--ux-accent)]" /> Kaiwa & AI
        </button>
      )}
      <button
        type="button"
        onClick={onToggleFurigana}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-1.5 text-xs font-bold"
      >
        {showFurigana ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}{' '}
        Furigana
      </button>
      <button
        type="button"
        onClick={onQuickNote}
        className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent-soft)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent)]"
      >
        <PenSquare className="h-3.5 w-3.5" /> Ghi chú
      </button>
    </div>
  );
}

export function LessonHeaderBar({
  lesson,
  hoursLabel,
  showFurigana,
  onBack,
  onToggleFurigana,
  onQuickNote,
  onOpenKaiwa
}: {
  lesson: LessonMeta;
  hoursLabel: string;
  showFurigana: boolean;
  onBack: () => void;
  onToggleFurigana: () => void;
  onQuickNote: () => void;
  onOpenKaiwa?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại lộ trình"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <p className="text-[11px] font-bold uppercase text-[var(--ux-accent)]">
            {lesson.title} • {hoursLabel}
          </p>
          <h1 className="font-jp text-lg font-extrabold">{lesson.topic}</h1>
        </div>
      </div>
      <HeaderQuickButtons
        showFurigana={showFurigana}
        onToggleFurigana={onToggleFurigana}
        onQuickNote={onQuickNote}
        onOpenKaiwa={onOpenKaiwa}
      />
    </div>
  );
}
