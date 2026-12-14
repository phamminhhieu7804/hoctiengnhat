import { CheckCircle2, PenSquare, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { ChoiceOrVietnameseTyping } from '../../components/ChoiceOrVietnameseTyping';
import type { GrammarWorkbookItem } from '../../data/grammar/grammar-workbook';
import type { ActiveNoteTarget } from '../../types/navigation';

function WorkbookFeedback({
  item,
  ok,
  onQuickNote
}: {
  item: GrammarWorkbookItem;
  ok: boolean;
  onQuickNote: (t: ActiveNoteTarget) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--ux-surface)] p-2 text-[11px]">
      <span
        className={`flex items-start gap-1 font-bold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}
      >
        {ok ? (
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        ) : (
          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        )}
        <span>{item.explanationVi}</span>
      </span>
      <button
        type="button"
        onClick={() =>
          onQuickNote({
            anchorType: 'grammar',
            anchorId: item.id,
            lessonId: item.lessonId,
            defaultTitle: `BT Ngữ pháp Bài ${item.lessonId}: ${item.promptJa.slice(0, 28)}`
          })
        }
        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--ux-accent-soft)] px-2 py-1 font-bold text-[var(--ux-accent)]"
      >
        <PenSquare className="h-3 w-3" /> Note lại
      </button>
    </div>
  );
}

/**
 * Renders one grammar workbook multiple-choice card with audio, Vietnamese hint, and explanation.
 */
export function WorkbookQuestionCard({
  item,
  index,
  picked,
  onPick,
  onQuickNote
}: {
  item: GrammarWorkbookItem;
  index: number;
  picked: number | undefined;
  onPick: (optIdx: number) => void;
  onQuickNote: (t: ActiveNoteTarget) => void;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--ux-accent)]">
          Câu {index + 1} • {item.kindLabel}
        </span>
        <AudioButton
          text={item.promptJa.replace(/（[^）]*）|［[^］]*］/g, ' ')}
          size="sm"
          label=""
        />
      </div>
      <p className="font-jp text-xs font-extrabold leading-relaxed">{item.promptJa}</p>
      <p className="text-[11px] text-[var(--ux-ink-2)]">{item.promptVi}</p>
      <ChoiceOrVietnameseTyping
        questionKey={item.id}
        options={item.options}
        correctIndex={item.correctIndex}
        selected={picked ?? null}
        onChooseIndex={onPick}
      />
      {picked !== undefined && (
        <WorkbookFeedback item={item} ok={picked === item.correctIndex} onQuickNote={onQuickNote} />
      )}
    </div>
  );
}
