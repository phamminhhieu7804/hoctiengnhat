import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { MixedExerciseQuestion } from '../../core/grammar/grammar-practice-engine';

interface StarOrderingWidgetProps {
  readonly q: MixedExerciseQuestion;
  readonly selected: number | null;
  readonly onSelectStarOption: (optionIndex: number) => void;
}

function StarSlotsRow({
  placed,
  starIdx,
  options
}: {
  placed: readonly (number | null)[];
  starIdx: number;
  options: readonly string[];
}) {
  return (
    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
      {placed.map((optIdx, slotIdx) => {
        const isStar = slotIdx === starIdx;
        return (
          <div
            key={slotIdx}
            className={`font-jp rounded-lg border px-2 py-1.5 text-center text-xs font-bold ${
              isStar
                ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
                : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
            }`}
          >
            <span className="mr-1 text-[10px] opacity-75">{isStar ? '★' : `${slotIdx + 1}.`}</span>
            {optIdx !== null ? options[optIdx] : '＿＿＿'}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Interactive JLPT ★ (star) 4-segment ordering helper allowing tap-to-slot sentence assembly.
 */
export function StarOrderingWidget({ q, selected, onSelectStarOption }: StarOrderingWidgetProps) {
  const [placed, setPlaced] = useState<(number | null)[]>([null, null, null, null]);
  const starIdx = q.starSlotIndex ?? 2;

  const placeOption = (optIdx: number) => {
    if (selected !== null || placed.includes(optIdx)) return;
    const emptySlot = placed.findIndex((s) => s === null);
    if (emptySlot === -1) return;
    const next = [...placed];
    next[emptySlot] = optIdx;
    setPlaced(next);
    if (emptySlot === starIdx) onSelectStarOption(optIdx);
  };

  return (
    <div className="space-y-2.5 rounded-xl border border-[var(--ux-accent)]/30 bg-[var(--ux-surface-2)] p-3">
      <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ux-accent)]">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5" /> Ghép 4 mảnh vào ô (đáp án là mảnh tại dấu ★)
        </span>
        <button
          type="button"
          disabled={selected !== null}
          onClick={() => setPlaced([null, null, null, null])}
          className="inline-flex items-center gap-1 text-[var(--ux-ink-2)] hover:text-[var(--ux-ink)] disabled:opacity-40"
        >
          <RotateCcw className="h-3 w-3" /> Xếp lại
        </button>
      </div>
      <StarSlotsRow placed={placed} starIdx={starIdx} options={q.options} />
      <div className="flex flex-wrap gap-1.5">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            type="button"
            disabled={selected !== null || placed.includes(idx)}
            onClick={() => placeOption(idx)}
            className={`font-jp rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              placed.includes(idx)
                ? 'border-[var(--ux-line)] bg-[var(--ux-surface-3)] opacity-45'
                : 'border-[var(--ux-line-2)] bg-[var(--ux-surface)] hover:border-[var(--ux-accent)]'
            }`}
          >
            {idx + 1}. {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
