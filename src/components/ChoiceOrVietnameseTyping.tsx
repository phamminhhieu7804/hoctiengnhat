import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Keyboard } from 'lucide-react';
import {
  isVietnameseAnswerOptions,
  matchVietnameseAnswerInput
} from '../core/exam/vietnamese-answer';

interface ChoiceOrVietnameseTypingProps {
  readonly questionKey: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly selected: number | null;
  readonly acceptedExtra?: readonly string[];
  readonly onChooseIndex: (idx: number) => void;
}

function OptionsButtonGrid({
  questionKey,
  options,
  correctIndex,
  selected,
  onChooseIndex
}: {
  questionKey: string;
  options: readonly string[];
  correctIndex: number;
  selected: number | null;
  onChooseIndex: (idx: number) => void;
}) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-2">
      {options.map((opt, idx) => {
        const picked = selected === idx;
        const isRight = selected !== null && idx === correctIndex;
        const cls = isRight
          ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15 font-extrabold'
          : picked
            ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15'
            : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]';
        return (
          <button
            key={`${questionKey}-${idx}`}
            type="button"
            disabled={selected !== null}
            onClick={() => onChooseIndex(idx)}
            className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${cls}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function VietnameseTypingForm({
  typed,
  onChangeTyped,
  onSubmit,
  onShowChoices
}: {
  typed: string;
  onChangeTyped: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
  onShowChoices: () => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={typed}
          onChange={(e) => onChangeTyped(e.target.value)}
          placeholder="Nhập nghĩa tiếng Việt bằng bàn phím..."
          className="min-w-[200px] flex-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-2 text-xs font-semibold outline-none focus:border-[var(--ux-accent)]"
        />
        <button
          type="submit"
          disabled={!typed.trim()}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)] disabled:opacity-40"
        >
          <Keyboard className="h-3.5 w-3.5" /> Kiểm tra
        </button>
      </div>
      <button
        type="button"
        onClick={onShowChoices}
        className="inline-flex items-center gap-1 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2.5 py-1 text-[11px] font-bold text-[var(--ux-accent)] hover:border-[var(--ux-accent)]"
      >
        <Eye className="h-3.5 w-3.5" /> Không nhớ? Bật 4 đáp án chọn
      </button>
    </form>
  );
}

function VietnameseRevealedGrid({
  questionKey,
  options,
  correctIndex,
  selected,
  submittedText,
  onChooseIndex,
  onHideChoices
}: {
  questionKey: string;
  options: readonly string[];
  correctIndex: number;
  selected: number | null;
  submittedText: string | null;
  onChooseIndex: (idx: number) => void;
  onHideChoices: () => void;
}) {
  return (
    <div className="space-y-2">
      {submittedText !== null && (
        <p className="text-[11px] font-bold text-[var(--ux-ink-2)]">
          Bạn đã nhập: <strong>{submittedText}</strong>
        </p>
      )}
      <OptionsButtonGrid
        questionKey={questionKey}
        options={options}
        correctIndex={correctIndex}
        selected={selected}
        onChooseIndex={onChooseIndex}
      />
      {selected === null && (
        <button
          type="button"
          onClick={onHideChoices}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--ux-ink-2)] hover:text-[var(--ux-accent)]"
        >
          <EyeOff className="h-3.5 w-3.5" /> Ẩn 4 đáp án • Quay lại gõ phím
        </button>
      )}
    </div>
  );
}

function VietnameseTypingInner({
  questionKey,
  options,
  correctIndex,
  selected,
  acceptedExtra,
  onChooseIndex
}: ChoiceOrVietnameseTypingProps) {
  const [showChoices, setShowChoices] = useState(false);
  const [typed, setTyped] = useState('');
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selected !== null || !typed.trim()) return;
    const isOk = matchVietnameseAnswerInput(typed, [
      options[correctIndex],
      ...(acceptedExtra ?? [])
    ]);
    setSubmittedText(typed.trim());
    onChooseIndex(isOk ? correctIndex : (correctIndex + 1) % options.length);
  };

  if (selected !== null || showChoices) {
    return (
      <VietnameseRevealedGrid
        questionKey={questionKey}
        options={options}
        correctIndex={correctIndex}
        selected={selected}
        submittedText={submittedText}
        onChooseIndex={onChooseIndex}
        onHideChoices={() => setShowChoices(false)}
      />
    );
  }

  return (
    <VietnameseTypingForm
      typed={typed}
      onChangeTyped={setTyped}
      onSubmit={handleSubmit}
      onShowChoices={() => setShowChoices(true)}
    />
  );
}

/**
 * Renders keyboard typing by default when options are Vietnamese, with an optional "Bật 4 đáp án" toggle.
 */
export function ChoiceOrVietnameseTyping(props: ChoiceOrVietnameseTypingProps) {
  if (!isVietnameseAnswerOptions(props.options)) {
    return (
      <OptionsButtonGrid
        questionKey={props.questionKey}
        options={props.options}
        correctIndex={props.correctIndex}
        selected={props.selected}
        onChooseIndex={props.onChooseIndex}
      />
    );
  }
  return <VietnameseTypingInner key={props.questionKey} {...props} />;
}
