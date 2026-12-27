import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { ExamAttempt, ExamPaper, QuestionResult } from '../../types/exam';

function ResultRow({
  index,
  prompt,
  res
}: {
  index: number;
  prompt?: string;
  res: QuestionResult;
}) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 text-xs space-y-1">
      <div className="flex items-center justify-between font-bold">
        <span>
          Câu {index + 1}: {prompt}
        </span>
        {res.isCorrect ? (
          <span className="inline-flex items-center gap-1 text-[var(--ux-mint)]">
            <CheckCircle2 className="h-4 w-4" /> Đúng
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[var(--ux-danger)]">
            <XCircle className="h-4 w-4" /> Sai
          </span>
        )}
      </div>
      {!res.isCorrect && (
        <p>
          Bạn chọn:{' '}
          <span className="text-[var(--ux-danger)]">{res.userAnswer || '(Bỏ trống)'}</span> → Chuẩn:{' '}
          <strong className="text-[var(--ux-mint)]">{res.canonicalDisplay}</strong>
        </p>
      )}
      <p className="text-[var(--ux-ink-2)]">Giải thích: {res.explanationVi}</p>
    </div>
  );
}

function ResultActions(p: {
  showNext: boolean;
  nextPlacementLessonId?: number | null;
  onStartNextPlacement?: () => void;
  onRetry: () => void;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {p.showNext && p.onStartNextPlacement && (
        <button
          type="button"
          onClick={p.onStartNextPlacement}
          className="rounded-full bg-[var(--ux-mint)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          Làm tiếp Test Bài {p.nextPlacementLessonId} →
        </button>
      )}
      <button
        type="button"
        onClick={p.onRetry}
        className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-surface)] px-3.5 py-2 text-xs font-bold"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Làm lại
      </button>
      <button
        type="button"
        onClick={p.onBack}
        className="rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        Xong
      </button>
    </div>
  );
}

function ResultBanner(p: {
  paper: ExamPaper;
  attempt: ExamAttempt;
  nextPlacementLessonId?: number | null;
  onStartNextPlacement?: () => void;
  onRetry: () => void;
  onBack: () => void;
}) {
  const cls = p.attempt.passed
    ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/10'
    : 'border-[var(--ux-warn)] bg-[var(--ux-warn)]/10';
  const showNext = Boolean(p.attempt.passed && p.nextPlacementLessonId && p.onStartNextPlacement);
  const doneGoal = p.paper.placementGoalLesson ?? p.paper.targetUnlockLesson;
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-5 ${cls}`}
    >
      <div>
        <p className="text-xs font-bold uppercase">{p.paper.title}</p>
        <h2 className="text-2xl font-extrabold">
          {p.attempt.score}/{p.attempt.maxScore}{' '}
          {p.attempt.passed
            ? `• Đạt (≥${Math.round((p.paper.passScore / p.paper.maxScore) * 100)}%)`
            : '• Chưa đạt'}
        </h2>
        {p.attempt.passed && p.paper.placementSourceLesson && showNext && (
          <p className="mt-1 text-xs font-bold text-[var(--ux-mint)]">
            Đã pass Bài {p.paper.placementSourceLesson}! Làm tiếp Bài {p.nextPlacementLessonId} để
            mở khóa Bài {p.paper.placementGoalLesson}.
          </p>
        )}
        {p.attempt.passed && !showNext && doneGoal && (
          <p className="mt-1 text-xs font-bold text-[var(--ux-mint)]">
            Đã mở khóa Bài {doneGoal} và đồng bộ sang Hôm nay + Lịch tuần!
          </p>
        )}
      </div>
      <ResultActions
        showNext={showNext}
        nextPlacementLessonId={p.nextPlacementLessonId}
        onStartNextPlacement={p.onStartNextPlacement}
        onRetry={p.onRetry}
        onBack={p.onBack}
      />
    </div>
  );
}

export function ExamSubmittedView(p: {
  readonly paper: ExamPaper;
  readonly submitted: ExamAttempt;
  readonly nextPlacementLessonId?: number | null;
  readonly onStartNextPlacement?: () => void;
  readonly onRetry: () => void;
  readonly onBack: () => void;
}) {
  return (
    <div className="space-y-4">
      <ResultBanner
        paper={p.paper}
        attempt={p.submitted}
        nextPlacementLessonId={p.nextPlacementLessonId}
        onStartNextPlacement={p.onStartNextPlacement}
        onRetry={p.onRetry}
        onBack={p.onBack}
      />
      {p.submitted.results.slice(0, 60).map((r, i) => (
        <ResultRow key={r.questionId} index={i} prompt={p.paper.questions[i]?.prompt} res={r} />
      ))}
    </div>
  );
}
