import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { gradeKanjiHanViet, gradeKanjiReading } from '../../core/kanji/kanji-quiz';
import type { KanjiEntry } from '../../types/kanji';

interface KanjiQuizPanelProps {
  readonly entries: readonly KanjiEntry[];
  readonly romajiEnabled: boolean;
  readonly onRecordKanji: (char: string, isCorrect: boolean) => void;
  readonly onPassedAll: () => void;
}

function QuizForm({
  hanVietIn,
  readingIn,
  romajiEnabled,
  onChangeHanViet,
  onChangeReading,
  onSubmit
}: {
  hanVietIn: string;
  readingIn: string;
  romajiEnabled: boolean;
  onChangeHanViet: (v: string) => void;
  onChangeReading: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <input
        type="text"
        value={hanVietIn}
        onChange={(e) => onChangeHanViet(e.target.value)}
        placeholder="Âm Hán Việt (VD: KHỞI)"
        className="min-h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] px-3 text-sm"
      />
      <input
        type="text"
        value={readingIn}
        onChange={(e) => onChangeReading(e.target.value)}
        placeholder="Âm On hoặc Kun (VD: キ, おきる hoặc okiru)"
        className="min-h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] px-3 text-sm"
      />
      {romajiEnabled && readingIn && (
        <p className="font-jp text-xs text-[var(--color-text-secondary)]">
          Kana: {romajiToHiragana(readingIn)}
        </p>
      )}
      <button
        type="submit"
        disabled={!hanVietIn.trim() || !readingIn.trim()}
        className="min-h-11 w-full rounded-xl bg-[var(--color-brand-primary)] text-sm font-bold text-[var(--color-text-on-primary)] disabled:opacity-40"
      >
        Chấm chữ Hán
      </button>
    </form>
  );
}

interface QuizResultProps {
  entry: KanjiEntry;
  okHanViet: boolean;
  okReading: boolean;
  total: number;
  isLast: boolean;
  onNext: () => void;
  onReset: () => void;
}

function QuizResultBox(p: QuizResultProps) {
  const allOk = p.okHanViet && p.okReading;
  const cls = allOk
    ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
    : 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]';
  const btnCls = allOk ? 'bg-[var(--color-success)]' : 'bg-[var(--color-danger)]';
  const btnText = allOk
    ? p.isLast
      ? 'Hoàn thành bộ Kanji ✓'
      : 'Chữ Hán tiếp theo →'
    : `Học lại từ đầu (0/${p.total})`;
  return (
    <div className="space-y-3 border-t border-[var(--color-border-default)] pt-3">
      <div className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${cls}`}>
        {allOk ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        <span>{allOk ? 'Chính xác cả Hán Việt & Âm đọc!' : 'Sai — Học lại nhóm chữ Hán này!'}</span>
      </div>
      <div className="space-y-1 rounded-xl bg-[var(--color-bg-subtle)] p-3 text-xs">
        <p>
          <strong>Hán Việt:</strong> {p.entry.hanViet} • <strong>Nghĩa:</strong> {p.entry.meaningVi}
        </p>
        <p className="font-jp">
          <strong>On:</strong> {p.entry.onyomi.join('・') || '—'} | <strong>Kun:</strong>{' '}
          {p.entry.kunyomi.join('・') || '—'}
        </p>
      </div>
      <button
        type="button"
        onClick={allOk ? p.onNext : p.onReset}
        className={`flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold text-[var(--color-text-on-primary)] ${btnCls}`}
      >
        {!allOk && <RotateCcw className="h-3.5 w-3.5" />}
        {btnText}
      </button>
    </div>
  );
}

function useKanjiQuizState(
  entries: readonly KanjiEntry[],
  romajiEnabled: boolean,
  onRecordKanji: (char: string, ok: boolean) => void,
  onPassedAll: () => void
) {
  const [index, setIndex] = useState(0);
  const [hanVietIn, setHanVietIn] = useState('');
  const [readingIn, setReadingIn] = useState('');
  const [checked, setChecked] = useState<{ hv: boolean; rd: boolean } | null>(null);
  const current = entries[index];
  const clearInputs = () => {
    setHanVietIn('');
    setReadingIn('');
    setChecked(null);
  };
  const resetAll = () => {
    setIndex(0);
    clearInputs();
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!current) return;
    const hv = gradeKanjiHanViet(hanVietIn, current).isCorrect;
    const rd = gradeKanjiReading(readingIn, current, romajiEnabled).isCorrect;
    setChecked({ hv, rd });
    onRecordKanji(current.char, hv && rd);
  };
  const goNext = () => {
    if (index + 1 >= entries.length) {
      onPassedAll();
      resetAll();
      return;
    }
    setIndex((i) => i + 1);
    clearInputs();
  };
  return {
    index,
    current,
    hanVietIn,
    setHanVietIn,
    readingIn,
    setReadingIn,
    checked,
    submit,
    resetAll,
    goNext
  };
}

/**
 * Active-recall Kanji drill checking Han-Viet and On/Kun readings with zero-mistake reset.
 */
export function KanjiQuizPanel({
  entries,
  romajiEnabled,
  onRecordKanji,
  onPassedAll
}: KanjiQuizPanelProps) {
  const q = useKanjiQuizState(entries, romajiEnabled, onRecordKanji, onPassedAll);
  if (!q.current)
    return <p className="text-sm text-[var(--color-text-secondary)]">Không có Kanji.</p>;

  return (
    <div className="space-y-4 rounded-3xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5">
      <div className="flex items-center justify-between text-xs font-bold text-[var(--color-text-secondary)]">
        <span>
          Kiểm tra Kanji {q.index + 1}/{entries.length}
        </span>
        <span>Nhập Hán Việt + 1 âm On hoặc Kun</span>
      </div>
      <p className="font-jp py-2 text-center text-6xl font-bold">{q.current.char}</p>
      {!q.checked ? (
        <QuizForm
          hanVietIn={q.hanVietIn}
          readingIn={q.readingIn}
          romajiEnabled={romajiEnabled}
          onChangeHanViet={q.setHanVietIn}
          onChangeReading={q.setReadingIn}
          onSubmit={q.submit}
        />
      ) : (
        <QuizResultBox
          entry={q.current}
          okHanViet={q.checked.hv}
          okReading={q.checked.rd}
          total={entries.length}
          isLast={q.index + 1 >= entries.length}
          onNext={q.goNext}
          onReset={q.resetAll}
        />
      )}
    </div>
  );
}
