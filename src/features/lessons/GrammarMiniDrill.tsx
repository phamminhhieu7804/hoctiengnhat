import { useState } from 'react';
import { CheckCircle2, HelpCircle, PenSquare, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { ChoiceOrVietnameseTyping } from '../../components/ChoiceOrVietnameseTyping';
import { resolveGrammarAudio } from '../../core/grammar/grammar-practice-engine';
import type { GrammarPoint } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';

function MiniDrillOptions({
  gp,
  selected,
  onSelect
}: {
  gp: GrammarPoint;
  selected: number | null;
  onSelect: (idx: number) => void;
}) {
  const drill = gp.drill;
  if (!drill) return null;
  return (
    <ChoiceOrVietnameseTyping
      questionKey={gp.id}
      options={drill.options}
      correctIndex={drill.correctIndex}
      selected={selected}
      onChooseIndex={onSelect}
    />
  );
}

function MiniDrillFeedback({
  gp,
  lessonId,
  ok,
  hintVi,
  onQuickNote
}: {
  gp: GrammarPoint;
  lessonId: number;
  ok: boolean;
  hintVi: string;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface)] p-2.5 text-[11px]">
      <span
        className={`flex items-start gap-1 font-semibold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}
      >
        {ok ? (
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        ) : (
          <XCircle className="h-3.5 w-3.5 shrink-0" />
        )}
        <span>{hintVi}</span>
      </span>
      <button
        type="button"
        onClick={() =>
          onQuickNote({
            anchorType: 'grammar',
            anchorId: `${gp.id}-drill`,
            lessonId,
            defaultTitle: `Note: ${gp.pattern}`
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
 * Interactive mini-drill embedded right below each individual grammar point with quick note action.
 */
export function GrammarMiniDrill({
  gp,
  lessonId,
  onQuickNote
}: {
  readonly gp: GrammarPoint;
  readonly lessonId: number;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const drill = gp.drill;
  if (!drill) return null;

  return (
    <div className="space-y-2 rounded-xl border border-[var(--ux-accent)]/25 bg-[var(--ux-accent-soft)]/50 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[var(--ux-accent)]">
          <HelpCircle className="h-3.5 w-3.5" /> Bài tập nhỏ áp dụng ngay
        </span>
        <AudioButton text={resolveGrammarAudio(gp)} size="sm" label="" />
      </div>
      <p className="font-jp text-xs font-bold leading-relaxed">{drill.promptJa}</p>
      <p className="text-[11px] text-[var(--ux-ink-2)]">{drill.promptVi}</p>
      <MiniDrillOptions gp={gp} selected={selected} onSelect={setSelected} />
      {selected !== null && (
        <MiniDrillFeedback
          gp={gp}
          lessonId={lessonId}
          ok={selected === drill.correctIndex}
          hintVi={drill.hintVi}
          onQuickNote={onQuickNote}
        />
      )}
    </div>
  );
}
