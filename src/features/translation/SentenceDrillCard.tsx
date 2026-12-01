import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AudioButton } from '../../components/AudioButton';
import { gradeJapaneseSentence } from '../../core/grader/grade-japanese';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type { TranslationSentence } from '../../types/sentence';
import type { GradeResult } from '../../types/session';

interface SentenceDrillCardProps {
  readonly sentence: TranslationSentence;
  readonly isAlreadyPassed: boolean;
  readonly romajiEnabled: boolean;
  readonly onPassed: (sentenceId: string) => void;
  readonly onNext: () => void;
}

function FeedbackStatus({ ok, kana }: { ok: boolean; kana: string }) {
  const cls = ok
    ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
    : 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]';
  return (
    <div
      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold ${cls}`}
    >
      <span className="inline-flex items-center gap-1.5">
        {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        {ok ? 'Dịch chính xác!' : 'Chưa đúng — Xem đáp án & thử lại'}
      </span>
      <AudioButton text={kana} size="sm" />
    </div>
  );
}

function SentenceFeedback({
  sentence,
  grade,
  onNext,
  onRetry
}: {
  sentence: TranslationSentence;
  grade: GradeResult;
  onNext: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="space-y-3 border-t border-[var(--color-border-default)] pt-3">
      <FeedbackStatus ok={grade.isCorrect} kana={sentence.canonicalKana} />
      <div className="space-y-1.5 rounded-2xl bg-[var(--color-bg-subtle)] p-3.5 text-sm">
        <p className="font-jp font-bold">{sentence.canonicalJa}</p>
        <p className="font-jp text-xs font-semibold text-[var(--color-brand-primary)]">
          Hiragana: {sentence.canonicalKana}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">{sentence.explanationVi}</p>
      </div>
      <div className="flex gap-2">
        {!grade.isCorrect && (
          <button
            type="button"
            onClick={onRetry}
            className="min-h-11 flex-1 rounded-xl border border-[var(--color-border-default)] text-xs font-bold"
          >
            Gõ lại
          </button>
        )}
        <button
          type="button"
          onClick={onNext}
          className="min-h-11 flex-1 rounded-xl bg-[var(--color-brand-primary)] text-xs font-bold text-[var(--color-text-on-primary)]"
        >
          Câu tiếp theo →
        </button>
      </div>
    </div>
  );
}

function SentenceInputForm({
  input,
  liveKana,
  onChange,
  onSubmit
}: {
  input: string;
  liveKana: string;
  onChange: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <textarea
        rows={2}
        value={input}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Nhập câu tiếng Nhật (Kanji/Kana hoặc Romaji)..."
        className="font-jp w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-3 text-sm outline-none focus:border-[var(--color-brand-primary)]"
      />
      {liveKana && (
        <p className="font-jp rounded-lg bg-[var(--color-bg-subtle)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]">
          Kana: <strong>{liveKana}</strong>
        </p>
      )}
      <button
        type="submit"
        disabled={!input.trim()}
        className="min-h-12 w-full rounded-xl bg-[var(--color-brand-primary)] text-sm font-bold text-[var(--color-text-on-primary)] disabled:opacity-40"
      >
        Chấm câu dịch
      </button>
    </form>
  );
}

function SentencePromptHeader({
  tag,
  passed,
  promptVi,
  hintVi,
  showHint,
  onToggleHint
}: {
  tag: string;
  passed: boolean;
  promptVi: string;
  hintVi: string;
  showHint: boolean;
  onToggleHint: () => void;
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="font-jp rounded-lg bg-[var(--color-brand-primary-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--color-brand-primary)]">
          {tag}
        </span>
        {passed && (
          <span className="rounded-full bg-[var(--color-success-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-success)]">
            Đã đạt ✓
          </span>
        )}
      </div>
      <p className="text-lg font-bold leading-snug">{promptVi}</p>
      <button
        type="button"
        onClick={onToggleHint}
        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-primary)]"
      >
        <HelpCircle className="h-3.5 w-3.5" />
        {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý cấu trúc & từ vựng'}
      </button>
      {showHint && (
        <p className="font-jp rounded-xl bg-[var(--color-bg-subtle)] px-3 py-2 text-xs text-[var(--color-text-secondary)]">
          {hintVi}
        </p>
      )}
    </>
  );
}

/**
 * Displays a Vietnamese-to-Japanese Minna grammar translation exercise with grading & hints.
 */
export function SentenceDrillCard({
  sentence,
  isAlreadyPassed,
  romajiEnabled,
  onPassed,
  onNext
}: SentenceDrillCardProps) {
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [grade, setGrade] = useState<GradeResult | null>(null);
  const liveKana = romajiEnabled && input ? romajiToHiragana(input) : '';
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const res = gradeJapaneseSentence(input, sentence, romajiEnabled);
    setGrade(res);
    if (res.isCorrect) onPassed(sentence.id);
  };

  return (
    <div className="space-y-4 rounded-3xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-sm">
      <SentencePromptHeader
        tag={sentence.grammarTag}
        passed={isAlreadyPassed}
        promptVi={sentence.promptVi}
        hintVi={sentence.hintVi}
        showHint={showHint}
        onToggleHint={() => setShowHint((h) => !h)}
      />
      {!grade ? (
        <SentenceInputForm
          input={input}
          liveKana={liveKana}
          onChange={setInput}
          onSubmit={submit}
        />
      ) : (
        <SentenceFeedback
          sentence={sentence}
          grade={grade}
          onNext={onNext}
          onRetry={() => {
            setGrade(null);
            setInput('');
          }}
        />
      )}
    </div>
  );
}
