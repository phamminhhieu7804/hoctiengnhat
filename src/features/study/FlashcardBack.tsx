import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import {
  findVocabContextExample,
  getVocabHanVietBreakdown,
  type VocabContextExample,
  type VocabHanVietBreakdown
} from '../../core/vocab/vocab-context';
import type { GradeResult, SessionCard } from '../../types/session';

interface FlashcardBackProps {
  readonly card: SessionCard;
  readonly grade: GradeResult | null;
  readonly userInput: string;
  readonly totalCards: number;
  readonly isLastCard: boolean;
  readonly strictnessLesson: boolean;
  readonly onContinueOrReset: () => void;
  readonly onMarkSelfGrade?: (isCorrect: boolean) => void;
}

function BackStatusHeader({
  grade,
  userInput,
  strictnessLesson,
  kana
}: {
  grade: GradeResult | null;
  userInput: string;
  strictnessLesson: boolean;
  kana: string;
}) {
  if (!grade) {
    return (
      <div className="flex items-center justify-between rounded-xl bg-[var(--ux-accent-soft)] px-3.5 py-2 text-xs font-bold text-[var(--ux-accent)]">
        <span>Chế độ lật thẻ · Tự đánh giá độ nhớ</span>
        <AudioButton text={kana} size="sm" label="" />
      </div>
    );
  }
  const ok = grade.isCorrect;
  const tone = ok
    ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
    : 'bg-[var(--ux-danger)]/12 text-[var(--ux-danger)]';
  const msg = ok
    ? `Chính xác!${userInput ? ` Bạn gõ: ${userInput}` : ''}`
    : strictnessLesson
      ? 'Sai rồi — Học lại cả bài!'
      : 'Chưa đúng — Học lại từ đầu!';
  return (
    <div
      className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold ${tone}`}
    >
      <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
        {ok ? (
          <CheckCircle2 className="h-4 w-4 shrink-0" />
        ) : (
          <XCircle className="h-4 w-4 shrink-0" />
        )}
        {msg}
      </span>
      <AudioButton text={kana} size="sm" label="" />
    </div>
  );
}

function BackMeaningPanel({
  kana,
  kanji,
  meaningVi,
  noteVi,
  userInput,
  showInput,
  hv
}: {
  kana: string;
  kanji: string | null;
  meaningVi: string;
  noteVi?: string;
  userInput: string;
  showInput: boolean;
  hv: VocabHanVietBreakdown | null;
}) {
  return (
    <div className="space-y-1.5 rounded-2xl bg-[var(--ux-surface-2)] p-4 text-center">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ux-ink-3)]">
        Mặt sau • Hiragana / Katakana
      </p>
      <p className="font-jp text-3xl font-extrabold text-[var(--ux-ink)]">{kana}</p>
      {(kanji || hv) && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
          {kanji && (
            <span className="font-jp text-sm font-bold text-[var(--ux-accent)]">{kanji}</span>
          )}
          {hv && (
            <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--ux-accent)]">
              {hv.full}
            </span>
          )}
        </div>
      )}
      <p className="pt-1 text-sm font-extrabold text-[var(--ux-ink)]">{meaningVi}</p>
      {hv && (
        <p className="text-[11px] text-[var(--ux-ink-2)]">
          {hv.chars.map((c) => `${c.char} (${c.hanViet}: ${c.meaningVi})`).join(' · ')}
        </p>
      )}
      {noteVi && <p className="text-[11px] text-[var(--ux-ink-2)]">{noteVi}</p>}
      {showInput && userInput && (
        <p className="text-[11px] text-[var(--ux-ink-3)]">
          Bạn đã nhập: <span className="font-semibold text-[var(--ux-ink)]">{userInput}</span>
        </p>
      )}
    </div>
  );
}

function BackContextCard({ ctx }: { ctx: VocabContextExample }) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-accent-soft)]/35 p-3">
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">
          {ctx.sourceLabel}
        </span>
        <AudioButton text={ctx.kana ?? ctx.ja} size="sm" label="" />
      </div>
      <p className="font-jp text-xs font-bold leading-relaxed text-[var(--ux-ink)]">{ctx.ja}</p>
      {ctx.kana && <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{ctx.kana}</p>}
      <p className="mt-1 text-xs text-[var(--ux-ink-2)]">{ctx.vi}</p>
    </div>
  );
}

function BackFooterActions({
  ok,
  isLastCard,
  totalCards,
  onContinueOrReset,
  onMarkSelfGrade
}: {
  ok: boolean | null;
  isLastCard: boolean;
  totalCards: number;
  onContinueOrReset: () => void;
  onMarkSelfGrade?: (ok: boolean) => void;
}) {
  if (ok === null && onMarkSelfGrade) {
    return (
      <div className="grid grid-cols-[1fr_1.45fr] gap-2">
        <button
          type="button"
          onClick={() => onMarkSelfGrade(false)}
          className="min-h-12 rounded-2xl border border-[var(--ux-amber)]/30 bg-[var(--ux-amber-soft)] px-3 text-xs font-extrabold text-[var(--ux-amber)]"
        >
          Chưa chắc · ôn lại
        </button>
        <button
          type="button"
          onClick={() => onMarkSelfGrade(true)}
          className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl bg-[var(--ux-mint)] px-3 text-xs font-extrabold text-white"
        >
          <span>{isLastCard ? 'Nhớ rõ · Hoàn thành' : 'Nhớ rõ · Tiếp theo'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      autoFocus
      onClick={onContinueOrReset}
      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-extrabold text-white ${ok ? 'bg-[var(--ux-mint)]' : 'bg-[var(--ux-danger)]'}`}
    >
      {!ok && <RotateCcw className="h-4 w-4" aria-hidden="true" />}
      {ok
        ? isLastCard
          ? 'Hoàn thành phiên học ✓'
          : 'Từ tiếp theo →'
        : `Học lại toàn bộ từ đầu (0/${totalCards})`}
    </button>
  );
}

/**
 * Context-rich back face showing Hiragana, Kanji + Han-Viet breakdown, example sentence, and SRS actions.
 */
export function FlashcardBack(p: FlashcardBackProps) {
  const { vocab } = p.card;
  const hv = getVocabHanVietBreakdown(vocab.kanji);
  const ctx = findVocabContextExample(vocab);
  const ok = p.grade ? p.grade.isCorrect : null;
  const border =
    ok === true
      ? 'border-[var(--ux-mint)]/50'
      : ok === false
        ? 'border-[var(--ux-danger)]/50'
        : 'border-[var(--ux-line)]';
  return (
    <div
      className={`apple-card flex min-h-[410px] flex-col gap-3.5 rounded-3xl border-2 p-4 sm:p-5 ${border}`}
    >
      <BackStatusHeader
        grade={p.grade}
        userInput={p.userInput}
        strictnessLesson={p.strictnessLesson}
        kana={vocab.kana}
      />
      <BackMeaningPanel
        kana={vocab.kana}
        kanji={vocab.kanji}
        meaningVi={vocab.meaningVi}
        noteVi={vocab.noteVi}
        userInput={p.userInput}
        showInput={Boolean(p.grade)}
        hv={hv}
      />
      {ctx && <BackContextCard ctx={ctx} />}
      <div className="mt-auto">
        <BackFooterActions
          ok={ok}
          isLastCard={p.isLastCard}
          totalCards={p.totalCards}
          onContinueOrReset={p.onContinueOrReset}
          onMarkSelfGrade={p.onMarkSelfGrade}
        />
      </div>
    </div>
  );
}
