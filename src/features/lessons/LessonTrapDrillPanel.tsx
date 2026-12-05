import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardCheck, ShieldAlert, XCircle } from 'lucide-react';
import {
  buildLessonTrapQuiz,
  type MixedExerciseQuestion
} from '../../core/grammar/grammar-practice-engine';
import { StarOrderingWidget } from './StarOrderingWidget';

function TrapOptionsGrid({
  q,
  selected,
  onPick
}: {
  q: MixedExerciseQuestion;
  selected: number | undefined;
  onPick: (optIdx: number) => void;
}) {
  const answered = selected !== undefined;
  return (
    <div className="grid gap-1.5 sm:grid-cols-2">
      {q.options.map((opt, idx) => {
        const cls =
          answered && idx === q.correctIndex
            ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15 font-extrabold'
            : selected === idx
              ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15'
              : 'border-[var(--ux-line)] bg-[var(--ux-surface)] hover:border-[var(--ux-accent)]';
        return (
          <button
            key={idx}
            type="button"
            disabled={answered}
            onClick={() => onPick(idx)}
            className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${cls}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function TrapQuestionCard({
  q,
  selected,
  isPassed,
  onPick
}: {
  q: MixedExerciseQuestion;
  selected: number | undefined;
  isPassed: boolean;
  onPick: (optIdx: number) => void;
}) {
  const answered = selected !== undefined;
  const ok = selected === q.correctIndex;
  return (
    <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3 space-y-2">
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
        <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-amber-800 dark:text-amber-300">
          {q.badge}
        </span>
        {(isPassed || ok) && (
          <span className="inline-flex items-center gap-1 text-[var(--ux-mint)]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Đã vượt bẫy
          </span>
        )}
      </div>
      <p className="font-jp text-xs font-extrabold">{q.prompt}</p>
      {q.subPrompt && <p className="text-[11px] text-[var(--ux-ink-2)]">{q.subPrompt}</p>}
      {q.kind === 'star-sort' && (
        <StarOrderingWidget q={q} selected={selected ?? null} onSelectStarOption={onPick} />
      )}
      <TrapOptionsGrid q={q} selected={selected} onPick={onPick} />
      {answered && (
        <p
          className={`flex items-start gap-1 text-[11px] font-bold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}
        >
          {ok ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <XCircle className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{q.explanationVi}</span>
        </p>
      )}
    </div>
  );
}

interface LessonTrapDrillPanelProps {
  readonly lessonId: number;
  readonly passedTrapIds: readonly string[];
  readonly onPassTrap: (drillId: string) => void;
}

/**
 * Interactive JLPT trap and ★ star-sort drill panel embedded in Step 2.
 */
export function LessonTrapDrillPanel({
  lessonId,
  passedTrapIds,
  onPassTrap
}: LessonTrapDrillPanelProps) {
  const drills = useMemo(() => buildLessonTrapQuiz(lessonId), [lessonId]);
  const [picks, setPicks] = useState<Record<string, number>>({});
  if (drills.length === 0) return null;

  const doneCount = drills.filter(
    (d) => passedTrapIds.includes(d.id) || picks[d.id] === d.correctIndex
  ).length;

  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
            <ShieldAlert className="h-3 w-3" /> Luyện Bẫy JLPT & Câu Sao ★ ({doneCount}/
            {drills.length})
          </span>
          <h3 className="mt-1 text-sm font-extrabold">
            Luyện né bẫy trợ từ, chia thể & sắp xếp sao ★
          </h3>
        </div>
        {doneCount === drills.length && (
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--ux-mint)]">
            <Award className="h-4 w-4" /> Sạch bẫy!
          </span>
        )}
      </div>
      <div className="space-y-3">
        {drills.map((q) => (
          <TrapQuestionCard
            key={q.id}
            q={q}
            selected={picks[q.id]}
            isPassed={passedTrapIds.includes(q.id)}
            onPick={(idx) => {
              setPicks((p) => ({ ...p, [q.id]: idx }));
              if (idx === q.correctIndex) onPassTrap(q.id);
            }}
          />
        ))}
      </div>
    </section>
  );
}

export { ClipboardCheck };
