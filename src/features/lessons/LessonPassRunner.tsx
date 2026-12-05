import { useState } from 'react';
import { Award, CheckCircle2, XCircle } from 'lucide-react';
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

function PassResultCard({
  lessonId,
  score,
  total,
  passThreshold
}: {
  lessonId: number;
  score: number;
  total: number;
  passThreshold: number;
}) {
  const passed = score >= passThreshold;
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 text-center space-y-2.5">
      <Award
        className={`mx-auto h-9 w-9 ${passed ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-warn)]'}`}
      />
      <h4 className="text-base font-extrabold">
        {passed ? `CHÚC MỪNG! ĐÃ PASS BÀI ${lessonId}` : `CHƯA ĐẠT BÀI ${lessonId} — CẦN ÔN LẠI`}
      </h4>
      <p className="text-xs text-[var(--ux-ink-2)]">
        Điểm số:{' '}
        <strong>
          {score}/{total}
        </strong>{' '}
        (Mức chuẩn PASS: ≥ {passThreshold} câu).
      </p>
    </section>
  );
}

function PassActiveCard({
  q,
  index,
  total,
  score,
  selected,
  onChoose,
  onNext
}: {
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
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[var(--ux-accent)]">
          {q.badge}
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
            {index + 1 < total ? 'Câu tiếp theo →' : 'Chấm điểm Pass Bài'}
          </button>
        </div>
      )}
    </section>
  );
}

interface PassQuizRunnerProps {
  readonly lessonId: number;
  readonly questions: readonly MixedExerciseQuestion[];
  readonly passThreshold: number;
  readonly onPassLessonTest: (lessonId: number) => void;
}

/**
 * Interactive JLPT-style question runner used by LessonPassStep.
 */
export function PassQuizRunner({
  lessonId,
  questions,
  passThreshold,
  onPassLessonTest
}: PassQuizRunnerProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <PassResultCard
        lessonId={lessonId}
        score={score}
        total={questions.length}
        passThreshold={passThreshold}
      />
    );
  }
  const q = questions[index];
  const choose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      return setSelected(null);
    }
    setDone(true);
    if (score >= passThreshold) onPassLessonTest(lessonId);
  };
  return (
    <PassActiveCard
      q={q}
      index={index}
      total={questions.length}
      score={score}
      selected={selected}
      onChoose={choose}
      onNext={next}
    />
  );
}
