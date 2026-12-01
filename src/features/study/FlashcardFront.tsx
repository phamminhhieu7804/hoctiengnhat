import { Eye, EyeOff } from 'lucide-react';
import type { FormEvent } from 'react';
import { AudioButton } from '../../components/AudioButton';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type { SessionCard } from '../../types/session';

interface FlashcardFrontProps {
  readonly card: SessionCard;
  readonly showKanji: boolean;
  readonly userInput: string;
  readonly romajiEnabled: boolean;
  readonly onToggleKanji: () => void;
  readonly onChangeInput: (value: string) => void;
  readonly onSubmit: () => void;
}

function PromptDisplay({ card, showKanji }: { card: SessionCard; showKanji: boolean }) {
  const { vocab, direction } = card;
  if (direction === 'vi-to-ja') {
    return (
      <div className="space-y-2 py-4 text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-brand-primary)]">
          Dịch sang tiếng Nhật
        </p>
        <h2 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
          {vocab.meaningVi}
        </h2>
        {vocab.noteVi && (
          <p className="text-xs text-[var(--color-text-secondary)]">{vocab.noteVi}</p>
        )}
      </div>
    );
  }
  const displayWord = showKanji && vocab.kanji ? vocab.kanji : vocab.kana;
  return (
    <div className="space-y-2 py-5 text-center">
      <p className="font-jp text-4xl font-bold leading-snug text-[var(--color-text-primary)]">
        {displayWord}
      </p>
      {!vocab.kanji && (
        <span className="inline-block rounded-full bg-[var(--color-bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-secondary)]">
          Từ thuần Kana (không có Kanji)
        </span>
      )}
    </div>
  );
}

function AnswerForm({
  isJaToVi,
  userInput,
  liveKana,
  onChangeInput,
  onSubmit
}: {
  isJaToVi: boolean;
  userInput: string;
  liveKana: string;
  onChangeInput: (val: string) => void;
  onSubmit: () => void;
}) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (userInput.trim()) onSubmit();
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="block space-y-1.5">
        <span className="text-xs font-bold text-[var(--color-text-secondary)]">
          {isJaToVi ? 'Nhập nghĩa tiếng Việt:' : 'Nhập tiếng Nhật (Kana / Kanji / Romaji):'}
        </span>
        <input
          type="text"
          autoFocus
          value={userInput}
          onChange={(e) => onChangeInput(e.target.value)}
          placeholder={isJaToVi ? 'Ví dụ: học sinh' : 'Ví dụ: がくせい hoặc gakusei'}
          className="min-h-12 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] px-3.5 text-base text-[var(--color-text-primary)] outline-none focus:border-[var(--color-brand-primary)]"
        />
      </label>
      {liveKana && (
        <p className="font-jp rounded-lg bg-[var(--color-bg-subtle)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]">
          Chuyển Kana: <strong className="text-[var(--color-text-primary)]">{liveKana}</strong>
        </p>
      )}
      <button
        type="submit"
        disabled={!userInput.trim()}
        className="min-h-12 w-full rounded-xl bg-[var(--color-brand-primary)] text-sm font-bold text-[var(--color-text-on-primary)] transition disabled:opacity-40"
      >
        Kiểm tra đáp án
      </button>
    </form>
  );
}

/**
 * Renders the front face of the flashcard with Kanji toggle, prompt, and grading input.
 */
export function FlashcardFront(props: FlashcardFrontProps) {
  const isJaToVi = props.card.direction === 'ja-to-vi';
  const liveKana =
    !isJaToVi && props.romajiEnabled && props.userInput ? romajiToHiragana(props.userInput) : '';

  return (
    <div className="space-y-4 rounded-3xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={props.onToggleKanji}
          aria-pressed={props.showKanji}
          className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition ${
            props.showKanji
              ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary-soft)] text-[var(--color-brand-primary)]'
              : 'border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)]'
          }`}
        >
          {props.showKanji ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          <span>Chữ Hán: {props.showKanji ? 'BẬT' : 'TẮT'}</span>
        </button>
        {isJaToVi && <AudioButton text={props.card.vocab.kana} size="sm" />}
      </div>
      <PromptDisplay card={props.card} showKanji={props.showKanji} />
      <AnswerForm
        isJaToVi={isJaToVi}
        userInput={props.userInput}
        liveKana={liveKana}
        onChangeInput={props.onChangeInput}
        onSubmit={props.onSubmit}
      />
    </div>
  );
}
