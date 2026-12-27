import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { isImeSafeEnter } from '../../core/dom/ime-enter';
import {
  buildCounterChallenges,
  checkConjugationAnswer,
  type ConjugationChallenge
} from '../../core/conjugation/conjugation-engine';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { VerbTypingDrill } from '../lessons/VerbTypingDrill';

function CounterInputRow(p: {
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
        value={p.input}
        onChange={(e) => p.onChangeInput(e.target.value)}
        onKeyDown={(e) => isImeSafeEnter(e) && (p.feedback === 'idle' ? p.onCheck() : p.onNext())}
        placeholder={p.romajiEnabled ? 'Gõ Hiragana / Romaji...' : 'Gõ Hiragana...'}
        className="font-jp flex-1 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3.5 py-2.5 text-sm font-bold"
      />
      <button
        type="button"
        onClick={p.feedback === 'idle' ? p.onCheck : p.onNext}
        className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        {p.feedback !== 'idle' && <RotateCcw className="h-3.5 w-3.5" />}
        {p.feedback === 'idle' ? 'Kiểm tra' : 'Tiếp'}
      </button>
    </div>
  );
}

function CounterFeedbackBanner({
  feedback,
  expectedKana,
  trapNote
}: {
  feedback: 'correct' | 'wrong';
  expectedKana: string;
  trapNote?: string;
}) {
  return (
    <div
      className={`rounded-xl p-3 text-xs space-y-1 ${feedback === 'correct' ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-danger)]/10 text-[var(--ux-danger)]'}`}
    >
      <p className="flex items-center gap-1.5 font-extrabold">
        {feedback === 'correct' ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <XCircle className="h-4 w-4" />
        )}
        <span>{feedback === 'correct' ? 'Chính xác!' : `Chuẩn: ${expectedKana}`}</span>
      </p>
      {trapNote && <p className="text-[var(--ux-ink)]">Mẹo: {trapNote}</p>}
    </div>
  );
}

function CounterChallengeCard(p: {
  current: ConjugationChallenge;
  index: number;
  total: number;
  input: string;
  feedback: 'idle' | 'correct' | 'wrong';
  romajiEnabled: boolean;
  onChangeInput: (v: string) => void;
  onCheck: () => void;
  onNext: () => void;
}) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 space-y-4">
      <div className="flex items-center justify-between text-xs text-[var(--ux-ink-2)]">
        <span>{`Thẻ ${(p.index % p.total) + 1}/${p.total}`}</span>
        <span className="inline-flex items-center gap-1 font-bold text-[var(--ux-accent)]">
          <Sparkles className="h-3.5 w-3.5" /> {p.current.targetFormLabel}
        </span>
      </div>
      <div className="py-2 text-center">
        <p className="font-jp text-3xl font-extrabold">{p.current.basePrompt}</p>
        <p className="mt-1 text-xs text-[var(--ux-ink-2)]">{p.current.subHint}</p>
      </div>
      <CounterInputRow
        input={p.input}
        feedback={p.feedback}
        romajiEnabled={p.romajiEnabled}
        onChangeInput={p.onChangeInput}
        onCheck={p.onCheck}
        onNext={p.onNext}
      />
      {p.feedback !== 'idle' && (
        <CounterFeedbackBanner
          feedback={p.feedback}
          expectedKana={p.current.expectedKana}
          trapNote={p.current.trapNote}
        />
      )}
    </div>
  );
}

function LabModeBar({
  mode,
  score,
  onMode
}: {
  mode: 'verb' | 'counter';
  score: number;
  onMode: (m: 'verb' | 'counter') => void;
}) {
  const cls = (active: boolean) =>
    `rounded-xl px-3.5 py-2 text-xs font-bold ${active ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)]'}`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex gap-2">
        <button type="button" onClick={() => onMode('verb')} className={cls(mode === 'verb')}>
          Chia Động Từ (N5 + Ngoại lệ)
        </button>
        <button type="button" onClick={() => onMode('counter')} className={cls(mode === 'counter')}>
          Bẫy Lượng Từ
        </button>
      </div>
      {mode === 'counter' && (
        <span className="text-xs font-bold text-[var(--ux-mint)]">Đúng: {score}</span>
      )}
    </div>
  );
}

/**
 * Interactive Verb & Counter Lab: embeds the full-N5 2-step Verb Typing Trainer alongside the Counter Exception trainer.
 */
export function ConjugationLabScreen({ romajiEnabled }: { readonly romajiEnabled: boolean }) {
  const [mode, setMode] = useState<'verb' | 'counter'>('verb');
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const counters = useMemo(() => buildCounterChallenges('all'), []);
  const current = counters[index % Math.max(1, counters.length)];

  const checkCounter = () => {
    if (!current || !input.trim()) return;
    const ok = checkConjugationAnswer(
      romajiEnabled && /^[a-zA-Z\s\-']+$/.test(input) ? romajiToHiragana(input) : input,
      current.expectedKana
    );
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) setScore((s) => s + 1);
  };

  return (
    <div className="space-y-4">
      <LabModeBar mode={mode} score={score} onMode={setMode} />
      {mode === 'verb' ? (
        <VerbTypingDrill defaultForm="te" defaultScope="all-n5" />
      ) : (
        current && (
          <CounterChallengeCard
            current={current}
            index={index}
            total={counters.length}
            input={input}
            feedback={feedback}
            romajiEnabled={romajiEnabled}
            onChangeInput={setInput}
            onCheck={checkCounter}
            onNext={() => {
              setIndex((i) => (i + 1) % counters.length);
              setInput('');
              setFeedback('idle');
            }}
          />
        )
      )}
    </div>
  );
}
