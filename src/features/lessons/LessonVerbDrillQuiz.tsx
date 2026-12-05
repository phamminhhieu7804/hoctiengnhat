import { useState } from 'react';
import { Award, CheckCircle2, PenSquare, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import type { LessonVerbDrillQuestion } from '../../core/conjugation/lesson-verb-drill';
import type { ActiveNoteTarget } from '../../types/navigation';

interface DrillQuizProps {
  readonly lessonId: number;
  readonly formLabel: string;
  readonly questions: readonly LessonVerbDrillQuestion[];
  readonly onCompleteDrill: () => void;
  readonly onBackToList: () => void;
  readonly onQuickNote?: (target: ActiveNoteTarget) => void;
}

const INIT_STATE = { index: 0, selected: null as number | null, score: 0, done: false };

function DrillResultPanel({
  score,
  total,
  onRestart,
  onBackToList
}: {
  score: number;
  total: number;
  onRestart: () => void;
  onBackToList: () => void;
}) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  return (
    <div className="rounded-xl border border-[var(--ux-mint)]/35 bg-[var(--ux-surface-2)] p-4 text-center space-y-2.5">
      <Award className="mx-auto h-7 w-7 text-[var(--ux-accent)]" />
      <p className="text-sm font-extrabold">
        Hoàn thành Bài tập Nhóm từ & Chia Thể: {score}/{total} ({pct}%)
      </p>
      <p className="text-xs text-[var(--ux-ink-2)]">
        {pct >= 75
          ? 'Tuyệt vời! Bạn đã nắm chắc nhóm từ, nghĩa và cách chia thể của bài để sang Pha 2.'
          : 'Hãy xem lại Bảng 3 nhóm hoặc làm lại 1 lượt để nhớ chắc các động từ ngoại lệ.'}
      </p>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Làm lại bài tập
        </button>
        <button
          type="button"
          onClick={onBackToList}
          className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3.5 py-2 text-xs font-bold"
        >
          Xem lại bảng 3 nhóm
        </button>
      </div>
    </div>
  );
}

function buildNotePayload(lessonId: number, q: LessonVerbDrillQuestion): ActiveNoteTarget {
  return {
    anchorType: 'grammar',
    anchorId: `l${lessonId}-${q.id}`,
    lessonId,
    defaultTitle: `Bài ${lessonId} • ${q.options[q.correctIndex]} (${q.badgeLabel})`
  };
}

function DrillFeedbackBox({
  q,
  lessonId,
  isRight,
  isLast,
  onNext,
  onQuickNote
}: {
  q: LessonVerbDrillQuestion;
  lessonId: number;
  isRight: boolean;
  isLast: boolean;
  onNext: () => void;
  onQuickNote?: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="rounded-xl bg-[var(--ux-surface)] p-3 text-xs space-y-2">
      <p className="flex items-center gap-1.5 font-extrabold">
        {isRight ? (
          <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" />
        ) : (
          <XCircle className="h-4 w-4 text-[var(--ux-danger)]" />
        )}
        {isRight ? 'Chính xác!' : `Đáp án đúng: ${q.options[q.correctIndex]}`}
      </p>
      <p className="text-[var(--ux-ink-2)]">{q.explanationVi}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onNext}
          className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          {isLast ? 'Xem kết quả bài tập' : 'Câu tiếp theo'}
        </button>
        {onQuickNote && (
          <button
            type="button"
            onClick={() => onQuickNote(buildNotePayload(lessonId, q))}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-3 py-2 text-xs font-bold hover:text-[var(--ux-accent)]"
          >
            <PenSquare className="h-3.5 w-3.5" /> + Note lại
          </button>
        )}
      </div>
    </div>
  );
}

function DrillOptionsGrid({
  q,
  selected,
  onChoose
}: {
  q: LessonVerbDrillQuestion;
  selected: number | null;
  onChoose: (idx: number) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {q.options.map((opt, idx) => {
        const picked = selected === idx;
        const isAns = idx === q.correctIndex;
        const tone =
          selected === null
            ? 'border-[var(--ux-line)] bg-[var(--ux-surface)] hover:border-[var(--ux-accent)]'
            : isAns
              ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15'
              : picked
                ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15'
                : 'border-[var(--ux-line)] bg-[var(--ux-surface)] opacity-60';
        return (
          <button
            key={`${q.id}-${idx}`}
            type="button"
            onClick={() => onChoose(idx)}
            className={`rounded-xl border p-2.5 text-left font-jp text-xs font-bold transition ${tone}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function DrillQuizHeader({
  q,
  formLabel,
  index,
  total,
  score
}: {
  q: LessonVerbDrillQuestion;
  formLabel: string;
  index: number;
  total: number;
  score: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span className="rounded-full bg-[var(--ux-accent)]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
          {q.badgeLabel} • {formLabel}
        </span>
        <span className="text-[var(--ux-ink-2)]">
          Câu {index + 1}/{total} • Đúng: {score}
        </span>
      </div>
      <p className="flex items-start justify-between gap-2 font-jp text-sm font-extrabold">
        <span>{q.prompt}</span>
        <AudioButton text={q.audioText} size="sm" label="" />
      </p>
    </div>
  );
}

function DrillActiveCard(p: {
  lessonId: number;
  formLabel: string;
  q: LessonVerbDrillQuestion;
  index: number;
  total: number;
  score: number;
  selected: number | null;
  onChoose: (idx: number) => void;
  onNext: () => void;
  onQuickNote?: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5 space-y-3">
      <DrillQuizHeader
        q={p.q}
        formLabel={p.formLabel}
        index={p.index}
        total={p.total}
        score={p.score}
      />
      <DrillOptionsGrid q={p.q} selected={p.selected} onChoose={p.onChoose} />
      {p.selected !== null && (
        <DrillFeedbackBox
          q={p.q}
          lessonId={p.lessonId}
          isRight={p.selected === p.q.correctIndex}
          isLast={p.index + 1 >= p.total}
          onNext={p.onNext}
          onQuickNote={p.onQuickNote}
        />
      )}
    </div>
  );
}

export function LessonVerbDrillQuiz(props: DrillQuizProps) {
  const { lessonId, formLabel, questions, onCompleteDrill, onBackToList, onQuickNote } = props;
  const [quiz, setQuiz] = useState(INIT_STATE);
  if (questions.length === 0) return null;
  if (quiz.done) {
    return (
      <DrillResultPanel
        score={quiz.score}
        total={questions.length}
        onRestart={() => setQuiz(INIT_STATE)}
        onBackToList={onBackToList}
      />
    );
  }
  const q = questions[quiz.index];
  const choose = (optIdx: number) => {
    if (quiz.selected !== null) return;
    setQuiz((p) => ({
      ...p,
      selected: optIdx,
      score: p.score + (optIdx === q.correctIndex ? 1 : 0)
    }));
  };
  const next = () => {
    if (quiz.index + 1 < questions.length) {
      return setQuiz((p) => ({ ...p, index: p.index + 1, selected: null }));
    }
    setQuiz((p) => ({ ...p, done: true }));
    onCompleteDrill();
  };
  return (
    <DrillActiveCard
      lessonId={lessonId}
      formLabel={formLabel}
      q={q}
      index={quiz.index}
      total={questions.length}
      score={quiz.score}
      selected={quiz.selected}
      onChoose={choose}
      onNext={next}
      onQuickNote={onQuickNote}
    />
  );
}
