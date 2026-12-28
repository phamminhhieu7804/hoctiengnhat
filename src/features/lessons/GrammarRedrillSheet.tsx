import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageSquare, Shuffle, X } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { BottomSheetModal } from '../../components/BottomSheetModal';
import { buildGrammarRedrillQuestions, type GrammarRedrillQuestion } from '../../core/grammar/grammar-redrill-builder';
import type { GrammarPoint } from '../../types/curriculum';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function RedrillDoneCard({ score, total, onRetry, onMarkLearned, onOpenKaiwa }: { score: number; total: number; onRetry: () => void; onMarkLearned?: () => void; onOpenKaiwa?: () => void }) {
  return (
    <div className="space-y-3 rounded-2xl bg-[var(--ux-surface-2)] p-4 text-center">
      <p className="text-xs font-bold uppercase text-[var(--ux-mint)]">Hoàn thành lượt luyện lại</p>
      <p className="tabular-nums text-2xl font-extrabold">{score}/{total} câu đúng</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={onRetry} className="inline-flex min-h-10 items-center gap-1 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] px-4 text-xs font-bold"><Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> Làm lượt mới</button>
        {onMarkLearned && <button type="button" onClick={onMarkLearned} className="inline-flex min-h-10 items-center gap-1 rounded-xl bg-[var(--ux-mint)] px-4 text-xs font-extrabold text-white"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Đánh dấu nhớ</button>}
      </div>
      {onOpenKaiwa && <button type="button" onClick={onOpenKaiwa} className="text-xs font-bold text-[var(--ux-accent)] hover:underline">Luyện Kaiwa mẫu này ›</button>}
    </div>
  );
}

function RedrillOptions({ q, picked, onPick }: { q: GrammarRedrillQuestion; picked: number | null; onPick: (i: number) => void }) {
  const cls = (i: number) => picked === null ? 'border-[var(--ux-line-2)] bg-[var(--ux-surface)]' : i === q.correctIndex ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/10 text-[var(--ux-mint)]' : i === picked ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/10 text-[var(--ux-danger)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-3)]';
  return (
    <div className="space-y-2">
      {q.options.map((opt, i) => (
        <button key={`${q.id}-${i}`} type="button" disabled={picked !== null} onClick={() => onPick(i)} className={`font-jp flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-bold ${cls(i)}`}>
          <span>{opt}</span>
          {picked !== null && i === q.correctIndex ? <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" /> : <span className="shrink-0 text-[10px] font-bold text-[var(--ux-ink-3)]">{LETTERS[i] ?? ''}</span>}
        </button>
      ))}
    </div>
  );
}

function RedrillNav({ isLast, canNext, onRetry, onNext, onOpenKaiwa }: { isLast: boolean; canNext: boolean; onRetry: () => void; onNext: () => void; onOpenKaiwa?: () => void }) {
  return (
    <>
      <div className="grid grid-cols-[1fr_1.3fr] gap-2">
        <button type="button" onClick={onRetry} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] text-xs font-bold"><Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> Làm lượt mới</button>
        <button type="button" disabled={!canNext} onClick={onNext} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)] disabled:opacity-45">{isLast ? 'Xem kết quả' : 'Câu tiếp theo'}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
      </div>
      {onOpenKaiwa && <button type="button" onClick={onOpenKaiwa} className="flex w-full items-center justify-center gap-1 text-xs font-bold text-[var(--ux-accent)] hover:underline"><MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Chuyển sang Luyện Kaiwa mẫu này ›</button>}
    </>
  );
}

/**
 * Reusable focused quiz runner for reviewing a single grammar pattern (Demo 04).
 */
export function GrammarRedrillContent(p: { readonly gp: GrammarPoint; readonly lessonId: number; readonly lessonGrammarPoints: readonly GrammarPoint[]; readonly onOpenKaiwa?: () => void; readonly onMarkLearned?: () => void }) {
  const [round, setRound] = useState(0);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const qs = useMemo(() => buildGrammarRedrillQuestions(p.gp, p.lessonGrammarPoints, round), [p.gp, p.lessonGrammarPoints, round]);
  const reset = () => { setRound((r) => r + 1); setIdx(0); setPicked(null); setScore(0); };
  if (idx >= qs.length) return <RedrillDoneCard score={score} total={qs.length} onRetry={reset} onMarkLearned={p.onMarkLearned} onOpenKaiwa={p.onOpenKaiwa} />;
  const q = qs[idx];
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-[11px] font-semibold text-[var(--ux-ink-2)]"><span className="tabular-nums">Câu {idx + 1}/{qs.length} · Đã xáo ngẫu nhiên</span><span className="tabular-nums font-bold text-[var(--ux-accent)]">Điểm: {score}/{idx + (picked !== null ? 1 : 0)}</span></div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${qs.length}, 1fr)` }}>{qs.map((_, i) => <span key={i} className={`h-1.5 rounded-full ${i < idx ? 'bg-[var(--ux-mint)]' : i === idx ? 'bg-[var(--ux-accent)]' : 'bg-[var(--ux-surface-3)]'}`} />)}</div>
      <div className="rounded-2xl bg-[var(--ux-surface-2)] p-3.5"><div className="mb-1 flex items-center justify-between"><span className="text-[10px] font-extrabold uppercase text-[var(--ux-accent)]">Điền dạng đúng</span><AudioButton text={q.promptJa} size="sm" label="" /></div><p className="font-jp text-sm font-extrabold">{q.promptJa}</p><p className="mt-1 text-xs text-[var(--ux-ink-2)]">{q.promptVi}</p></div>
      <RedrillOptions q={q} picked={picked} onPick={(i) => { if (picked === null) { setPicked(i); if (i === q.correctIndex) setScore((s) => s + 1); } }} />
      {picked !== null && <div className="rounded-xl bg-[var(--ux-mint)]/12 px-3 py-2 text-xs"><strong className="text-[var(--ux-mint)]">Giải thích: </strong>{q.explanationVi}</div>}
      <RedrillNav isLast={idx + 1 >= qs.length} canNext={picked !== null} onRetry={reset} onNext={() => { setIdx((n) => n + 1); setPicked(null); }} onOpenKaiwa={p.onOpenKaiwa} />
    </div>
  );
}

/**
 * Bottom sheet wrapper for focused per-grammar re-drilling on mobile.
 */
export function GrammarRedrillSheet({ gp, lessonId, lessonGrammarPoints, onClose, onOpenKaiwa, onMarkLearned }: { gp: GrammarPoint | null; lessonId: number; lessonGrammarPoints: readonly GrammarPoint[]; onClose: () => void; onOpenKaiwa?: (gp: GrammarPoint) => void; onMarkLearned?: (grammarId: string) => void }) {
  return (
    <BottomSheetModal open={gp !== null} onClose={onClose} ariaLabel={`Luyện lại ngữ pháp ${gp?.pattern ?? ''}`}>
      {gp && (
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div><span className="inline-flex rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--ux-accent)]">Luyện lại ngữ pháp · Bài {lessonId}</span><h3 className="font-jp mt-1 text-base font-extrabold">{gp.pattern}</h3></div>
            <button type="button" aria-label="Đóng luyện lại ngữ pháp" onClick={onClose} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ux-surface-2)]"><X className="h-4 w-4" aria-hidden="true" /></button>
          </div>
          <GrammarRedrillContent key={gp.id} gp={gp} lessonId={lessonId} lessonGrammarPoints={lessonGrammarPoints} onOpenKaiwa={onOpenKaiwa ? () => { onClose(); onOpenKaiwa(gp); } : undefined} onMarkLearned={onMarkLearned ? () => { onMarkLearned(gp.id); onClose(); } : undefined} />
        </div>
      )}
    </BottomSheetModal>
  );
}
