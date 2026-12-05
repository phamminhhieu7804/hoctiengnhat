import { useMemo, useState } from 'react';
import { Award, CheckCircle2, PenSquare, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import {
  buildCheckpointExercise,
  type GrammarCheckpoint,
  type MixedExerciseQuestion
} from '../../core/grammar/grammar-practice-engine';
import type { ActiveNoteTarget } from '../../types/navigation';
import { StarOrderingWidget } from './StarOrderingWidget';

function QuestionFeedbackBox({
  q,
  selected,
  onQuickNote
}: {
  q: MixedExerciseQuestion;
  selected: number;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  const isRight = selected === q.correctIndex;
  return (
    <div
      className={`rounded-xl border p-3 text-xs space-y-1.5 ${isRight ? 'border-[var(--ux-mint)]/40 bg-[var(--ux-mint)]/10' : 'border-[var(--ux-danger)]/40 bg-[var(--ux-danger)]/10'}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 font-extrabold">
          {isRight ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" /> Chính xác!
            </>
          ) : (
            <>
              <XCircle className="h-4 w-4 text-[var(--ux-danger)]" /> Chưa đúng — Đáp án:{' '}
              {q.options[q.correctIndex]}
            </>
          )}
        </span>
        <button
          type="button"
          onClick={() =>
            onQuickNote({
              anchorType: q.kind === 'grammar' ? 'grammar' : 'vocab',
              anchorId: q.id,
              lessonId: q.sourceLessonId,
              defaultTitle: `${q.badge}: ${q.options[q.correctIndex]}`
            })
          }
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface)] px-2 py-1 text-[11px] font-bold hover:text-[var(--ux-accent)]"
        >
          <PenSquare className="h-3 w-3" /> Lưu ghi chú
        </button>
      </div>
      <p className="text-[var(--ux-ink-2)]">{q.explanationVi}</p>
    </div>
  );
}

function QuizResultCard({
  score,
  total,
  onRetryNewVocab,
  onClose
}: {
  score: number;
  total: number;
  onRetryNewVocab: () => void;
  onClose: () => void;
}) {
  const passThreshold = Math.ceil(total * 0.7);
  const passed = score >= passThreshold;
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 text-center space-y-3">
      <Award
        className={`mx-auto h-8 w-8 ${passed ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-warn)]'}`}
      />
      <div>
        <h4 className="text-sm font-extrabold">
          Kết quả: {score}/{total} câu đúng
        </h4>
        <p className="text-xs text-[var(--ux-ink-2)]">
          {passed
            ? 'Tuyệt vời! Bạn đã nắm chắc 5 mẫu ngữ pháp cùng các dạng bài JLPT.'
            : `Cố thêm chút nữa (cần ≥ ${passThreshold}/${total} câu). Hãy đổi bộ từ vựng và luyện lại nhé!`}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={onRetryNewVocab}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Luyện lại (trộn từ vựng mới)
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3.5 py-2 text-xs font-bold"
        >
          Xong
        </button>
      </div>
    </div>
  );
}

function QuizOptionGrid({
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
      {q.options.map((opt, optIdx) => {
        const picked = selected === optIdx;
        const showRight = selected !== null && optIdx === q.correctIndex;
        const wrongPick = picked && optIdx !== q.correctIndex;
        const tone = showRight
          ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15 font-extrabold'
          : wrongPick
            ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15'
            : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]';
        return (
          <button
            key={`${q.id}-${optIdx}`}
            type="button"
            disabled={selected !== null}
            onClick={() => onChoose(optIdx)}
            className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${tone}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function QuizQuestionPrompt({
  q,
  index,
  total,
  score
}: {
  q: MixedExerciseQuestion;
  index: number;
  total: number;
  score: number;
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
        <span
          className={`rounded-full px-2.5 py-0.5 ${q.kind === 'grammar' ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'bg-emerald-500/15 text-[var(--ux-mint)]'}`}
        >
          {q.badge}
        </span>
        <span className="text-[var(--ux-ink-3)]">
          Câu {index + 1}/{total} • Đúng {score}
        </span>
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="font-jp text-sm font-bold leading-relaxed">{q.prompt}</p>
          {q.subPrompt && <p className="text-xs text-[var(--ux-ink-2)]">{q.subPrompt}</p>}
        </div>
        <AudioButton text={q.audioText} size="sm" label="" />
      </div>
    </>
  );
}

interface ActiveQuizProps {
  checkpoint: GrammarCheckpoint;
  roundSeed: number;
  onCompleted: (score: number) => void;
  onRetryNewVocab: () => void;
  onClose: () => void;
  onQuickNote: (target: ActiveNoteTarget) => void;
}

function QuizNextFooter({ hasMore, onNext }: { hasMore: boolean; onNext: () => void }) {
  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onNext}
        className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        {hasMore ? 'Câu tiếp theo →' : 'Xem kết quả'}
      </button>
    </div>
  );
}

function QuizQuestionBody({
  q,
  selected,
  onChoose
}: {
  q: MixedExerciseQuestion;
  selected: number | null;
  onChoose: (idx: number) => void;
}) {
  return (
    <>
      {q.passageParagraphs && (
        <div className="font-jp rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs leading-relaxed space-y-1">
          {q.passageParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
      {q.kind === 'star-sort' && (
        <StarOrderingWidget q={q} selected={selected} onSelectStarOption={onChoose} />
      )}
      <QuizOptionGrid q={q} selected={selected} onChoose={onChoose} />
    </>
  );
}

export function ActiveQuizRunner(props: ActiveQuizProps) {
  const questions = useMemo(
    () => buildCheckpointExercise(props.checkpoint, props.roundSeed),
    [props.checkpoint, props.roundSeed]
  );
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = questions[idx];

  if (finished || !q) {
    return (
      <QuizResultCard
        score={score}
        total={questions.length}
        onRetryNewVocab={props.onRetryNewVocab}
        onClose={props.onClose}
      />
    );
  }

  const choose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) setScore((s) => s + 1);
  };
  const next = () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      props.onCompleted(score);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <QuizQuestionPrompt q={q} index={idx} total={questions.length} score={score} />
      <QuizQuestionBody q={q} selected={selected} onChoose={choose} />
      {selected !== null && (
        <>
          <QuestionFeedbackBox q={q} selected={selected} onQuickNote={props.onQuickNote} />
          <QuizNextFooter hasMore={idx + 1 < questions.length} onNext={next} />
        </>
      )}
    </div>
  );
}
