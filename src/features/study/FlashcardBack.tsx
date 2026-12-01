import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import type { GradeResult, SessionCard } from '../../types/session';

interface FlashcardBackProps {
  readonly card: SessionCard;
  readonly grade: GradeResult;
  readonly userInput: string;
  readonly totalCards: number;
  readonly isLastCard: boolean;
  readonly strictnessLesson: boolean;
  readonly onContinueOrReset: () => void;
}

function BackStatusHeader({
  ok,
  strictnessLesson,
  kana
}: {
  ok: boolean;
  strictnessLesson: boolean;
  kana: string;
}) {
  const tone = ok
    ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
    : 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]';
  const msg = ok
    ? 'Chính xác!'
    : strictnessLesson
      ? 'Sai rồi — Reset cả bài!'
      : 'Sai rồi — Bắt buộc học lại từ đầu!';
  return (
    <div
      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold ${tone}`}
    >
      <span className="inline-flex items-center gap-1.5">
        {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        {msg}
      </span>
      <AudioButton text={kana} size="sm" />
    </div>
  );
}

function BackDetails({
  kana,
  kanji,
  meaningVi,
  noteVi,
  userInput
}: {
  kana: string;
  kanji: string | null;
  meaningVi: string;
  noteVi?: string;
  userInput: string;
}) {
  return (
    <>
      <div className="space-y-1.5 rounded-2xl bg-[var(--color-bg-subtle)] p-4 text-center">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">
          Mặt sau • Hiragana / Katakana
        </p>
        <p className="font-jp text-3xl font-bold">{kana}</p>
        {kanji && (
          <p className="font-jp text-lg font-semibold text-[var(--color-brand-primary)]">
            Kanji: {kanji}
          </p>
        )}
      </div>
      <div className="space-y-1.5 text-sm">
        <p>
          <span className="font-bold text-[var(--color-text-secondary)]">Nghĩa: </span>
          <strong>{meaningVi}</strong>
        </p>
        {noteVi && <p className="text-xs text-[var(--color-text-secondary)]">Ghi chú: {noteVi}</p>}
        <p className="text-xs text-[var(--color-text-secondary)]">
          Bạn đã nhập: <span className="font-semibold">{userInput}</span>
        </p>
      </div>
    </>
  );
}

/**
 * Renders the back face showing Hiragana prominently, Kanji, meaning, and reset/next CTA.
 */
export function FlashcardBack({
  card,
  grade,
  userInput,
  totalCards,
  isLastCard,
  strictnessLesson,
  onContinueOrReset
}: FlashcardBackProps) {
  const { vocab } = card;
  const ok = grade.isCorrect;
  const border = ok ? 'border-[var(--color-success)]' : 'border-[var(--color-danger)]';
  const btn = ok ? 'bg-[var(--color-success)]' : 'bg-[var(--color-danger)]';

  return (
    <div
      className={`space-y-4 rounded-3xl border-2 bg-[var(--color-bg-surface)] p-5 shadow-sm ${border}`}
    >
      <BackStatusHeader ok={ok} strictnessLesson={strictnessLesson} kana={vocab.kana} />
      <BackDetails
        kana={vocab.kana}
        kanji={vocab.kanji}
        meaningVi={vocab.meaningVi}
        noteVi={vocab.noteVi}
        userInput={userInput}
      />
      <button
        type="button"
        autoFocus
        onClick={onContinueOrReset}
        className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-[var(--color-text-on-primary)] ${btn}`}
      >
        {!ok && <RotateCcw className="h-4 w-4" />}
        {ok
          ? isLastCard
            ? 'Hoàn thành phiên học ✓'
            : 'Từ tiếp theo →'
          : `Học lại toàn bộ từ đầu (0/${totalCards})`}
      </button>
    </div>
  );
}
