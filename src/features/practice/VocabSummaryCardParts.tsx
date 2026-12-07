import type { FormEvent } from 'react';
import { CheckCircle2, RotateCcw, RotateCw, XCircle } from 'lucide-react';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type { HanVietPart, VocabCardDirection } from '../../core/vocab/vocab-summary-helpers';
import type { GradeResult } from '../../types/session';
import type { VocabItem } from '../../types/vocab';

export function HanVietChips({ parts }: { parts: readonly HanVietPart[] }) {
  if (parts.length === 0) return null;
  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {parts.map((part) => (
        <span
          key={part.char}
          className="rounded-lg bg-[var(--ux-accent)]/12 px-2 py-0.5 text-[11px] font-bold text-[var(--ux-accent)]"
        >
          <span className="font-jp mr-1">{part.char}</span>
          {part.hanViet}
        </span>
      ))}
    </div>
  );
}

export function FrontPrompt({
  card,
  direction,
  showHanViet,
  hanVietParts
}: {
  card: VocabItem;
  direction: VocabCardDirection;
  showHanViet: boolean;
  hanVietParts: readonly HanVietPart[];
}) {
  if (direction === 'vi-to-ja') {
    return (
      <div className="space-y-2 py-4 text-center">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ux-accent)]">
          Việt → Nhật (Gõ hoặc lật thẻ)
        </p>
        <p className="text-xl font-black text-[var(--ux-ink)] sm:text-2xl">{card.meaningVi}</p>
        {showHanViet && <HanVietChips parts={hanVietParts} />}
        {card.noteVi && <p className="text-xs text-[var(--ux-ink-2)]">{card.noteVi}</p>}
      </div>
    );
  }
  const hasKanji = showHanViet && Boolean(card.kanji);
  return (
    <div className="space-y-2 py-4 text-center">
      <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ux-accent)]">
        Nhật → Việt (Gõ hoặc lật thẻ)
      </p>
      <p className="font-jp text-3xl font-black text-[var(--ux-ink)] sm:text-4xl">
        {hasKanji ? card.kanji : card.kana}
      </p>
      {hasKanji && (
        <p className="font-jp text-base font-semibold text-[var(--ux-ink-2)]">{card.kana}</p>
      )}
      {showHanViet && <HanVietChips parts={hanVietParts} />}
    </div>
  );
}

function AnswerFeedback({ result, expectedText }: { result: GradeResult; expectedText: string }) {
  const tone = result.isCorrect
    ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
    : 'bg-[var(--ux-danger)]/15 text-[var(--ux-danger)]';
  return (
    <div className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${tone}`}>
      {result.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
      <span>
        {result.isCorrect
          ? 'Chính xác! Nhấn Tiếp hoặc Enter.'
          : `Chưa đúng — Đáp án: ${expectedText}`}
      </span>
    </div>
  );
}

function AnswerActionButtons({ isCorrect, onFlip }: { isCorrect: boolean; onFlip: () => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="submit"
        className="flex-1 rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        {isCorrect ? 'Thẻ tiếp theo' : 'Kiểm tra đáp án'}
      </button>
      <button
        type="button"
        onClick={onFlip}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-4 py-2 text-xs font-bold text-[var(--ux-ink)]"
      >
        <RotateCw className="h-3.5 w-3.5" /> Lật thẻ
      </button>
    </div>
  );
}

interface AnswerFormProps {
  direction: VocabCardDirection;
  romajiEnabled: boolean;
  input: string;
  result: GradeResult | null;
  expectedText: string;
  onChangeInput: (val: string) => void;
  onSubmit: (e: FormEvent) => void;
  onFlip: () => void;
}

export function AnswerForm(props: AnswerFormProps) {
  const placeholder =
    props.direction === 'ja-to-vi' ? 'Nhập nghĩa tiếng Việt...' : 'Nhập Kana, Kanji hoặc Romaji...';
  const imePreview =
    props.direction === 'vi-to-ja' && props.romajiEnabled && props.input.trim()
      ? romajiToHiragana(props.input)
      : '';
  return (
    <form onSubmit={props.onSubmit} className="space-y-2.5">
      <input
        type="text"
        value={props.input}
        onChange={(e) => props.onChangeInput(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3.5 py-2.5 text-sm font-medium text-[var(--ux-ink)] outline-none focus:border-[var(--ux-accent)]"
      />
      {imePreview && (
        <p className="font-jp text-xs text-[var(--ux-ink-2)]">
          Chuyển Kana: <strong className="text-[var(--ux-accent)]">{imePreview}</strong>
        </p>
      )}
      {props.result && <AnswerFeedback result={props.result} expectedText={props.expectedText} />}
      <AnswerActionButtons isCorrect={Boolean(props.result?.isCorrect)} onFlip={props.onFlip} />
    </form>
  );
}

export function BackPanel({
  card,
  showHanViet,
  hanVietParts,
  onFlipBack,
  onRemember
}: {
  card: VocabItem;
  showHanViet: boolean;
  hanVietParts: readonly HanVietPart[];
  onFlipBack: () => void;
  onRemember: (known: boolean) => void;
}) {
  return (
    <div className="space-y-3 py-3 text-center">
      {card.kanji && (
        <p className="font-jp text-3xl font-black text-[var(--ux-ink)]">{card.kanji}</p>
      )}
      <p className="font-jp text-lg font-bold text-[var(--ux-ink-2)]">{card.kana}</p>
      {showHanViet && <HanVietChips parts={hanVietParts} />}
      <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)]/70 p-3">
        <p className="text-base font-extrabold text-[var(--ux-mint)]">{card.meaningVi}</p>
        {card.noteVi && <p className="mt-1 text-xs text-[var(--ux-ink-2)]">{card.noteVi}</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={onFlipBack}
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-3 py-2 text-xs font-bold text-[var(--ux-ink-2)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Mặt trước
        </button>
        <button
          type="button"
          onClick={() => onRemember(false)}
          className="rounded-xl border border-[var(--ux-danger)]/40 bg-[var(--ux-danger)]/10 px-3 py-2 text-xs font-bold text-[var(--ux-danger)]"
        >
          Cần ôn lại
        </button>
        <button
          type="button"
          onClick={() => onRemember(true)}
          className="rounded-xl bg-[var(--ux-mint)] px-4 py-2 text-xs font-bold text-white"
        >
          Đã nhớ · Tiếp
        </button>
      </div>
    </div>
  );
}
