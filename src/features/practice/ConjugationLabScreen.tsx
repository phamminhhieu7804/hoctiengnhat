import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  buildConjugationChallenges,
  buildCounterChallenges,
  checkConjugationAnswer,
  type ConjugationChallenge,
  type VerbFormKey
} from '../../core/conjugation/conjugation-engine';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';

function VerbFilterBar({
  selectedForms,
  exceptionsOnly,
  onToggleForm,
  onToggleExceptions
}: {
  selectedForms: VerbFormKey[];
  exceptionsOnly: boolean;
  onToggleForm: (f: VerbFormKey) => void;
  onToggleExceptions: (v: boolean) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3">
      {(['te', 'nai', 'dict', 'ta'] as const).map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => onToggleForm(f)}
          className={`rounded-lg px-2.5 py-1 text-xs font-bold ${selectedForms.includes(f) ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
        >
          Thể {f === 'dict' ? 'る' : f}
        </button>
      ))}
      <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-xs font-semibold">
        <input
          type="checkbox"
          checked={exceptionsOnly}
          onChange={(e) => onToggleExceptions(e.target.checked)}
          className="accent-[var(--ux-accent)]"
        />{' '}
        Ngoại lệ
      </label>
    </div>
  );
}

function FeedbackBanner({
  feedback,
  expected,
  trapNote
}: {
  feedback: 'correct' | 'wrong';
  expected: string;
  trapNote?: string;
}) {
  return (
    <div
      className={`rounded-xl p-3 text-xs space-y-1 ${feedback === 'correct' ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-danger)]/10 text-[var(--ux-danger)]'}`}
    >
      <div className="flex items-center gap-1.5 font-extrabold">
        {feedback === 'correct' ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <XCircle className="h-4 w-4" />
        )}
        <span>{feedback === 'correct' ? 'Chính xác!' : `Chuẩn: ${expected}`}</span>
      </div>
      {trapNote && <p className="text-[var(--ux-ink)]">Mẹo: {trapNote}</p>}
    </div>
  );
}

function AnswerInputRow({
  input,
  feedback,
  romajiEnabled,
  onChangeInput,
  onCheck,
  onNext
}: {
  input: string;
  feedback: 'idle' | 'correct' | 'wrong';
  romajiEnabled: boolean;
  onChangeInput: (v: string) => void;
  onCheck: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => onChangeInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (feedback === 'idle' ? onCheck() : onNext())}
        placeholder={romajiEnabled ? 'Gõ Hiragana / Romaji...' : 'Gõ Hiragana...'}
        className="font-jp flex-1 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3.5 py-2.5 text-sm font-bold"
      />
      <button
        type="button"
        onClick={feedback === 'idle' ? onCheck : onNext}
        className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        {feedback !== 'idle' && <RotateCcw className="h-3.5 w-3.5" />}
        {feedback === 'idle' ? 'Kiểm tra' : 'Tiếp'}
      </button>
    </div>
  );
}

interface ChallengeCardProps {
  current: ConjugationChallenge;
  index: number;
  total: number;
  input: string;
  feedback: 'idle' | 'correct' | 'wrong';
  romajiEnabled: boolean;
  onChangeInput: (v: string) => void;
  onCheck: () => void;
  onNext: () => void;
}

function ChallengeCard(props: ChallengeCardProps) {
  const { current, index, total, input, feedback, romajiEnabled, onChangeInput, onCheck, onNext } =
    props;
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 space-y-4">
      <div className="flex items-center justify-between text-xs text-[var(--ux-ink-2)]">
        <span>{`Thẻ ${(index % total) + 1}/${total}`}</span>
        <span className="inline-flex items-center gap-1 font-bold text-[var(--ux-accent)]">
          <Sparkles className="h-3.5 w-3.5" /> {current.targetFormLabel}
        </span>
      </div>
      <div className="py-2 text-center">
        <p className="font-jp text-3xl font-extrabold">{current.basePrompt}</p>
        <p className="mt-1 text-xs text-[var(--ux-ink-2)]">{current.subHint}</p>
      </div>
      <AnswerInputRow
        input={input}
        feedback={feedback}
        romajiEnabled={romajiEnabled}
        onChangeInput={onChangeInput}
        onCheck={onCheck}
        onNext={onNext}
      />
      {feedback !== 'idle' && (
        <FeedbackBanner
          feedback={feedback}
          expected={current.expectedKana}
          trapNote={current.trapNote}
        />
      )}
    </div>
  );
}

function LabHeader({
  mode,
  score,
  onMode
}: {
  mode: 'verb' | 'counter';
  score: number;
  onMode: (m: 'verb' | 'counter') => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onMode('verb')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold ${mode === 'verb' ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)]'}`}
        >
          5 Thể Động Từ
        </button>
        <button
          type="button"
          onClick={() => onMode('counter')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold ${mode === 'counter' ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)]'}`}
        >
          Bẫy Lượng Từ
        </button>
      </div>
      <span className="text-xs font-bold text-[var(--ux-mint)]">Đúng: {score}</span>
    </div>
  );
}

function useDrillState(romajiEnabled: boolean) {
  const [mode, setMode] = useState<'verb' | 'counter'>('verb');
  const [exceptionsOnly, setExceptionsOnly] = useState(true);
  const [selectedForms, setSelectedForms] = useState<VerbFormKey[]>(['te', 'nai', 'dict', 'ta']);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const challenges = useMemo(
    () =>
      mode === 'counter'
        ? buildCounterChallenges('all')
        : buildConjugationChallenges(
            selectedForms.length > 0 ? selectedForms : ['te'],
            exceptionsOnly
          ),
    [mode, exceptionsOnly, selectedForms]
  );
  const current = challenges[index % Math.max(1, challenges.length)];
  const check = () => {
    if (!current || !input.trim()) return;
    const ok = checkConjugationAnswer(
      romajiEnabled && /^[a-zA-Z\s\-']+$/.test(input) ? romajiToHiragana(input) : input,
      current.expectedKana
    );
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) setScore((s) => s + 1);
  };
  return {
    mode,
    setMode,
    exceptionsOnly,
    setExceptionsOnly,
    selectedForms,
    setSelectedForms,
    index,
    setIndex,
    input,
    setInput,
    feedback,
    setFeedback,
    score,
    challenges,
    current,
    check
  };
}

export function ConjugationLabScreen({ romajiEnabled }: { readonly romajiEnabled: boolean }) {
  const d = useDrillState(romajiEnabled);
  return (
    <div className="space-y-4">
      <LabHeader
        mode={d.mode}
        score={d.score}
        onMode={(m) => {
          d.setMode(m);
          d.setIndex(0);
          d.setFeedback('idle');
        }}
      />
      {d.mode === 'verb' && (
        <VerbFilterBar
          selectedForms={d.selectedForms}
          exceptionsOnly={d.exceptionsOnly}
          onToggleForm={(f) => {
            d.setSelectedForms((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
            d.setIndex(0);
            d.setFeedback('idle');
          }}
          onToggleExceptions={(v) => {
            d.setExceptionsOnly(v);
            d.setIndex(0);
          }}
        />
      )}
      {d.current && (
        <ChallengeCard
          current={d.current}
          index={d.index}
          total={d.challenges.length}
          input={d.input}
          feedback={d.feedback}
          romajiEnabled={romajiEnabled}
          onChangeInput={d.setInput}
          onCheck={d.check}
          onNext={() => {
            d.setIndex((i) => (i + 1) % Math.max(1, d.challenges.length));
            d.setInput('');
            d.setFeedback('idle');
          }}
        />
      )}
    </div>
  );
}
