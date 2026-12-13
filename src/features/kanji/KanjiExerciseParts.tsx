import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { FormEvent } from 'react';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type { KanjiExerciseFilter, KanjiExerciseQuestion } from '../../core/kanji/kanji-exercises';

const FILTER_OPTIONS: ReadonlyArray<{ id: KanjiExerciseFilter; label: string }> = [
  { id: 'book-quiz', label: 'Bài tập Sách (クイズ)' },
  { id: 'all', label: 'Ôn 4 dạng' },
  { id: 'read-kana', label: 'Đọc Kanji' },
  { id: 'choose-kanji', label: 'Chọn Kanji' },
  { id: 'han-viet', label: 'Hán Việt' },
  { id: 'write-recall', label: 'Tự điền' }
];

export function ExerciseFilterBar({
  filter,
  onSelect
}: {
  filter: KanjiExerciseFilter;
  onSelect: (f: KanjiExerciseFilter) => void;
}) {
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {FILTER_OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onSelect(opt.id)}
          className={`min-h-8 shrink-0 rounded-xl px-2.5 text-[11px] font-bold ${filter === opt.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function choiceStyle(locked: boolean, isCorrect: boolean, isPicked: boolean): string {
  if (!locked)
    return 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]';
  if (isCorrect)
    return 'border-[var(--color-success)] bg-[var(--color-success-soft)] text-[var(--color-success)]';
  if (isPicked)
    return 'border-[var(--color-danger)] bg-[var(--color-danger-soft)] text-[var(--color-danger)]';
  return 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] opacity-60';
}

export function ExerciseChoiceGrid({
  q,
  selectedOpt,
  onPick
}: {
  q: KanjiExerciseQuestion;
  selectedOpt: string | null;
  onPick: (opt: string) => void;
}) {
  const locked = selectedOpt !== null;
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {(q.options ?? []).map((opt) => (
        <button
          key={opt}
          type="button"
          disabled={locked}
          onClick={() => onPick(opt)}
          className={`font-jp min-h-11 rounded-xl border px-3 py-2 text-left text-sm font-bold transition ${choiceStyle(locked, opt === q.correctOption, opt === selectedOpt)}`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export function ExerciseWriteForm({
  hvIn,
  rdIn,
  romajiEnabled,
  locked,
  onHv,
  onRd,
  onSubmit
}: {
  hvIn: string;
  rdIn: string;
  romajiEnabled: boolean;
  locked: boolean;
  onHv: (v: string) => void;
  onRd: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <input
        type="text"
        value={hvIn}
        disabled={locked}
        onChange={(e) => onHv(e.target.value)}
        placeholder="Âm Hán Việt (VD: NHÂN)"
        className="min-h-11 w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 text-sm"
      />
      <input
        type="text"
        value={rdIn}
        disabled={locked}
        onChange={(e) => onRd(e.target.value)}
        placeholder="1 âm On hoặc Kun (VD: ひと hoặc hito)"
        className="min-h-11 w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 text-sm"
      />
      {romajiEnabled && rdIn && !locked && (
        <p className="font-jp text-xs text-[var(--ux-ink-2)]">Kana: {romajiToHiragana(rdIn)}</p>
      )}
      {!locked && (
        <button
          type="submit"
          disabled={!hvIn.trim() || !rdIn.trim()}
          className="min-h-11 w-full rounded-xl bg-[var(--ux-accent)] text-sm font-bold text-[var(--ux-accent-ink)] disabled:opacity-40"
        >
          Kiểm tra đáp án
        </button>
      )}
    </form>
  );
}

export function ExerciseFeedbackBanner({
  q,
  isCorrect,
  isLast,
  onNext
}: {
  q: KanjiExerciseQuestion;
  isCorrect: boolean;
  isLast: boolean;
  onNext: () => void;
}) {
  const boxCls = isCorrect
    ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
    : 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]';
  return (
    <div className="space-y-2.5 border-t border-[var(--ux-line)] pt-3">
      <div className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${boxCls}`}>
        {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        <span>{isCorrect ? 'Chính xác!' : `Chưa đúng • Đáp án: ${q.answerDisplay}`}</span>
      </div>
      <p className="rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-xs text-[var(--ux-ink-2)]">
        {q.explanationVi}
      </p>
      <button
        type="button"
        onClick={onNext}
        className="min-h-11 w-full rounded-xl bg-[var(--ux-accent)] text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        {isLast ? 'Xem kết quả bài tập →' : 'Câu tiếp theo →'}
      </button>
    </div>
  );
}

interface SummaryCardProps {
  lesson: number | 'all';
  unitLabel: string;
  maxStep: number;
  correctCount: number;
  total: number;
  onRetry: () => void;
  onNextLesson?: () => void;
}

export function ExerciseSummaryCard(p: SummaryCardProps) {
  const pct = p.total > 0 ? Math.round((p.correctCount / p.total) * 100) : 0;
  const passed = pct >= 80;
  return (
    <div className="space-y-4 rounded-3xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 text-center">
      <Sparkles className="mx-auto h-8 w-8 text-[var(--ux-accent)]" />
      <div>
        <h3 className="text-lg font-extrabold">
          {passed ? 'Hoàn thành bài tập Chữ Hán!' : 'Đã xong lượt luyện tập'}
        </h3>
        <p className="mt-1 text-sm text-[var(--ux-ink-2)]">
          {p.lesson === 'all' ? 'Tổng hợp Sách Kanji' : `${p.unitLabel} ${p.lesson}`} • Đúng{' '}
          <strong className="text-[var(--ux-accent)]">
            {p.correctCount}/{p.total}
          </strong>{' '}
          ({pct}%) {passed ? '— Đạt ≥ 80% ✓' : '— Cần ≥ 80%'}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={p.onRetry}
          className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-xs font-bold"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Làm lại (đảo đề)
        </button>
        {typeof p.lesson === 'number' && p.lesson < p.maxStep && p.onNextLesson && (
          <button
            type="button"
            onClick={p.onNextLesson}
            className="min-h-11 flex-1 rounded-xl bg-[var(--ux-accent)] text-xs font-bold text-[var(--ux-accent-ink)]"
          >
            {p.unitLabel} {p.lesson + 1} →
          </button>
        )}
      </div>
    </div>
  );
}
