import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import type { MixedExerciseQuestion } from '../../core/grammar/grammar-practice-engine';
import { StarOrderingWidget } from './StarOrderingWidget';

function PassQuestionOptions({
  q,
  selected,
  onChoose
}: {
  q: MixedExerciseQuestion;
  selected: number | null;
  onChoose: (idx: number) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {q.options.map((opt, idx) => {
        const cls =
          selected !== null && idx === q.correctIndex
            ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15 font-extrabold'
            : selected === idx
              ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15'
              : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]';
        return (
          <button
            key={idx}
            type="button"
            disabled={selected !== null}
            onClick={() => onChoose(idx)}
            className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${cls}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function PassQuestionView({
  q,
  selected,
  onChoose
}: {
  q: MixedExerciseQuestion;
  selected: number | null;
  onChoose: (idx: number) => void;
}) {
  const isRight = selected === q.correctIndex;
  return (
    <div className="space-y-3">
      {q.passageParagraphs && (
        <div className="font-jp rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs leading-relaxed space-y-1">
          {q.passageParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-jp text-sm font-bold leading-relaxed">{q.prompt}</p>
          {q.subPrompt && <p className="text-xs text-[var(--ux-ink-2)]">{q.subPrompt}</p>}
        </div>
        <AudioButton text={q.audioText} size="sm" label="" />
      </div>
      {q.kind === 'star-sort' && (
        <StarOrderingWidget q={q} selected={selected} onSelectStarOption={onChoose} />
      )}
      <PassQuestionOptions q={q} selected={selected} onChoose={onChoose} />
      {selected !== null && (
        <p
          className={`flex items-start gap-1.5 rounded-xl p-2.5 text-xs font-semibold ${
            isRight
              ? 'bg-[var(--ux-mint)]/10 text-[var(--ux-mint)]'
              : 'bg-[var(--ux-danger)]/10 text-[var(--ux-danger)]'
          }`}
        >
          {isRight ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <XCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{q.explanationVi}</span>
        </p>
      )}
    </div>
  );
}

interface PassResultProps {
  lessonId: number;
  setLabel: string;
  score: number;
  total: number;
  passThreshold: number;
  onNextSet: () => void;
}

function PassResultCard({
  lessonId,
  setLabel,
  score,
  total,
  passThreshold,
  onNextSet
}: PassResultProps) {
  const passed = score >= passThreshold;
  const pct = Math.round((score / Math.max(1, total)) * 100);
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 text-center space-y-3">
      <Award
        className={`mx-auto h-9 w-9 ${passed ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-warn)]'}`}
      />
      <h4 className="text-base font-extrabold">
        {passed
          ? `CHÚC MỪNG! ĐÃ PASS BÀI ${lessonId} (${setLabel})`
          : `CHƯA ĐẠT BÀI ${lessonId} (${setLabel}) — CẦN > 95%`}
      </h4>
      <p className="text-xs text-[var(--ux-ink-2)]">
        Kết quả:{' '}
        <strong>
          {score}/{total} câu ({pct}%)
        </strong>{' '}
        • Yêu cầu PASS:{' '}
        <strong>
          ≥ {passThreshold}/{total} (&gt; 95%)
        </strong>
        .
      </p>
      <button
        type="button"
        onClick={onNextSet}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Chuyển sang Bộ đề khác (tránh trùng)
      </button>
    </section>
  );
}

function PassActiveCard({
  setLabel,
  q,
  index,
  total,
  score,
  selected,
  onChoose,
  onNext
}: {
  setLabel: string;
  q: MixedExerciseQuestion;
  index: number;
  total: number;
  score: number;
  selected: number | null;
  onChoose: (idx: number) => void;
  onNext: () => void;
}) {
  return (
    <section className="rounded-2xl border border-[var(--ux-accent)]/40 bg-[var(--ux-surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[var(--ux-accent)]">
          {setLabel} • {q.badge}
        </span>
        <span>
          Câu {index + 1}/{total} • Đúng {score}
        </span>
      </div>
      <PassQuestionView q={q} selected={selected} onChoose={onChoose} />
      {selected !== null && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
          >
            {index + 1 < total ? 'Câu tiếp theo →' : 'Chấm điểm Pass Bài (> 95%)'}
          </button>
        </div>
      )}
    </section>
  );
}

interface PassQuizRunnerProps {
  readonly lessonId: number;
  readonly setLabel: string;
  readonly questions: readonly MixedExerciseQuestion[];
  readonly passThreshold: number;
  readonly onPassLessonTest: (lessonId: number) => void;
  readonly onSwitchNextSet: () => void;
}

const INIT_QUIZ = { index: 0, selected: null as number | null, score: 0, done: false };

/**
 * Interactive cumulative JLPT-style question runner requiring >95% to pass.
 */
export function PassQuizRunner(props: PassQuizRunnerProps) {
  const { lessonId, setLabel, questions, passThreshold, onPassLessonTest, onSwitchNextSet } = props;
  const [quiz, setQuiz] = useState(INIT_QUIZ);
  if (quiz.done) {
    return (
      <PassResultCard
        lessonId={lessonId}
        setLabel={setLabel}
        score={quiz.score}
        total={questions.length}
        passThreshold={passThreshold}
        onNextSet={onSwitchNextSet}
      />
    );
  }
  const q = questions[quiz.index];
  const choose = (optIdx: number) => {
    if (quiz.selected !== null) return;
    const hit = optIdx === q.correctIndex ? 1 : 0;
    setQuiz((p) => ({ ...p, selected: optIdx, score: p.score + hit }));
  };
  const next = () => {
    if (quiz.index + 1 < questions.length) {
      return setQuiz((p) => ({ ...p, index: p.index + 1, selected: null }));
    }
    setQuiz((p) => ({ ...p, done: true }));
    if (quiz.score >= passThreshold) onPassLessonTest(lessonId);
  };
  return (
    <PassActiveCard
      setLabel={setLabel}
      q={q}
      index={quiz.index}
      total={questions.length}
      score={quiz.score}
      selected={quiz.selected}
      onChoose={choose}
      onNext={next}
    />
  );
}
