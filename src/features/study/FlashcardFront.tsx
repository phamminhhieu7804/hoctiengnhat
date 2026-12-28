import { Eye, EyeOff, RotateCw, Sparkles } from 'lucide-react';
import type { FormEvent } from 'react';
import { AudioButton } from '../../components/AudioButton';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { findVocabContextExample, getVocabHanVietBreakdown } from '../../core/vocab/vocab-context';
import type { SessionCard } from '../../types/session';

export type FlashcardStudyMode = 'typing' | 'flip';

interface FlashcardFrontProps {
  readonly card: SessionCard;
  readonly mode: FlashcardStudyMode;
  readonly showKanji: boolean;
  readonly showHanViet: boolean;
  readonly showHint: boolean;
  readonly userInput: string;
  readonly romajiEnabled: boolean;
  readonly onToggleKanji: () => void;
  readonly onToggleHanViet: () => void;
  readonly onToggleHint: () => void;
  readonly onChangeInput: (value: string) => void;
  readonly onSubmit: () => void;
  readonly onFlipReveal: () => void;
}

function KanaPrompt({ displayWord, hasKanji, lessonId, hv, ctx }: { displayWord: string; hasKanji: boolean; lessonId: number; hv: ReturnType<typeof getVocabHanVietBreakdown>; ctx: ReturnType<typeof findVocabContextExample> }) {
  return (
    <div className="space-y-2.5 py-5 text-center">
      <span className="inline-block rounded-full bg-[var(--ux-surface-2)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--ux-ink-2)]">Bài {lessonId} · Nhật → Việt</span>
      <p className="font-jp text-4xl font-extrabold leading-snug tracking-wide text-[var(--ux-ink)] sm:text-5xl">{displayWord}</p>
      {hv && <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ux-accent-soft)] px-3 py-1 text-[11px] font-extrabold tracking-wide text-[var(--ux-accent)]"><Sparkles className="h-3 w-3" aria-hidden="true" /> ÂM HÁN VIỆT: {hv.full}</div>}
      {!hasKanji && <span className="inline-block rounded-full bg-[var(--ux-surface-2)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ux-ink-2)]">Từ thuần Kana (không có Kanji)</span>}
      {ctx && <div className="mx-auto max-w-sm rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-left text-xs"><p className="font-jp font-bold text-[var(--ux-ink)]">{ctx.ja}</p></div>}
    </div>
  );
}

function PromptDisplay({ card, showKanji, showHanViet, showHint }: { card: SessionCard; showKanji: boolean; showHanViet: boolean; showHint: boolean }) {
  const { vocab, direction } = card;
  const ctx = showHint ? findVocabContextExample(vocab) : null;
  if (direction === 'vi-to-ja') {
    return (
      <div className="space-y-2 py-5 text-center">
        <span className="inline-block rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--ux-accent)]">Dịch sang tiếng Nhật · Bài {vocab.lessonId}</span>
        <h2 className="text-2xl font-extrabold text-[var(--ux-ink)]">{vocab.meaningVi}</h2>
        {vocab.noteVi && <p className="text-xs text-[var(--ux-ink-2)]">{vocab.noteVi}</p>}
        {ctx && <p className="mt-2 rounded-xl bg-[var(--ux-surface-2)] p-2.5 text-xs text-[var(--ux-ink-2)]">{ctx.vi}</p>}
      </div>
    );
  }
  return <KanaPrompt displayWord={showKanji && vocab.kanji ? vocab.kanji : vocab.kana} hasKanji={Boolean(vocab.kanji)} lessonId={vocab.lessonId} hv={showHanViet ? getVocabHanVietBreakdown(vocab.kanji) : null} ctx={ctx} />;
}

function FlipOnlyControls({
  showHint,
  onFlipReveal,
  onToggleHint
}: {
  showHint: boolean;
  onFlipReveal: () => void;
  onToggleHint: () => void;
}) {
  return (
    <div className="space-y-2.5 pt-2">
      <button
        type="button"
        onClick={onFlipReveal}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ux-accent)] text-sm font-extrabold text-[var(--ux-accent-ink)] shadow-sm transition active:scale-[0.99]"
      >
        <RotateCw className="h-4 w-4" aria-hidden="true" /> Lật xem đáp án
      </button>
      <button
        type="button"
        onClick={onToggleHint}
        className="flex min-h-10 w-full items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-xs font-bold text-[var(--ux-ink-2)]"
      >
        {showHint ? 'Ẩn gợi ý câu' : 'Gợi ý câu ví dụ'}
      </button>
    </div>
  );
}

function TypingControls({ props, isJaToVi, liveKana }: { props: FlashcardFrontProps; isJaToVi: boolean; liveKana: string }) {
  const onSubmit = (e: FormEvent) => { e.preventDefault(); if (props.userInput.trim()) props.onSubmit(); };
  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <label className="block space-y-1.5">
        <span className="text-xs font-bold text-[var(--ux-ink-2)]">{isJaToVi ? 'Nhập nghĩa tiếng Việt:' : 'Nhập tiếng Nhật (Kana / Kanji / Romaji):'}</span>
        <input type="text" autoFocus value={props.userInput} onChange={(e) => props.onChangeInput(e.target.value)} placeholder={isJaToVi ? 'Ví dụ: học sinh' : 'Ví dụ: がくせい hoặc gakusei'} className="min-h-12 w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3.5 text-base outline-none focus:border-[var(--ux-accent)]" />
      </label>
      {liveKana && <p className="font-jp rounded-lg bg-[var(--ux-surface-2)] px-3 py-1.5 text-xs text-[var(--ux-ink-2)]">Chuyển Kana: <strong>{liveKana}</strong></p>}
      <button type="submit" disabled={!props.userInput.trim()} className="min-h-12 w-full rounded-2xl bg-[var(--ux-accent)] text-sm font-extrabold text-[var(--ux-accent-ink)] disabled:opacity-45">Kiểm tra đáp án</button>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={props.onFlipReveal} className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold text-[var(--ux-ink-2)]"><RotateCw className="h-3.5 w-3.5" aria-hidden="true" /> Lật xem ngay</button>
        <button type="button" onClick={props.onToggleHint} className="flex min-h-10 items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold text-[var(--ux-ink-2)]">{props.showHint ? 'Ẩn gợi ý' : 'Gợi ý câu'}</button>
      </div>
    </form>
  );
}

/**
 * Unified front face supporting Typing and Quick-Flip modes, Han-Viet toggle, Kanji toggle, and context hint.
 */
export function FlashcardFront(props: FlashcardFrontProps) {
  const isJaToVi = props.card.direction === 'ja-to-vi';
  const liveKana =
    !isJaToVi && props.romajiEnabled && props.userInput ? romajiToHiragana(props.userInput) : '';
  const pillCls = (on: boolean) =>
    `inline-flex min-h-9 items-center gap-1 rounded-full border px-3 text-[11px] font-bold transition ${on ? 'border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`;
  return (
    <div className="apple-card flex min-h-[410px] flex-col justify-between gap-4 rounded-3xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={props.onToggleKanji}
            aria-pressed={props.showKanji}
            className={pillCls(props.showKanji)}
          >
            {props.showKanji ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>Chữ Hán: {props.showKanji ? 'BẬT' : 'TẮT'}</span>
          </button>
          <button
            type="button"
            onClick={props.onToggleHanViet}
            aria-pressed={props.showHanViet}
            className={pillCls(props.showHanViet)}
          >
            <span>Hán Việt: {props.showHanViet ? 'BẬT' : 'TẮT'}</span>
          </button>
        </div>
        {isJaToVi && <AudioButton text={props.card.vocab.kana} size="sm" label="" />}
      </div>
      <PromptDisplay
        card={props.card}
        showKanji={props.showKanji}
        showHanViet={props.showHanViet}
        showHint={props.showHint}
      />
      {props.mode === 'flip' ? (
        <FlipOnlyControls
          showHint={props.showHint}
          onFlipReveal={props.onFlipReveal}
          onToggleHint={props.onToggleHint}
        />
      ) : (
        <TypingControls props={props} isJaToVi={isJaToVi} liveKana={liveKana} />
      )}
    </div>
  );
}
