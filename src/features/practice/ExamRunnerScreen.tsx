import { useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { gradeExamPaper, type SubmittedAnswerInput } from '../../core/exam/exam-grader';
import type { ExamAttempt, ExamPaper, MistakeRecord, QuestionResult } from '../../types/exam';
import {
  ProctorAlertModal,
  ProctorBriefingCard,
  ProctorStatusBar
} from '../exams/ExamSecurityShield';
import { useExamProctor } from '../exams/useExamProctor';
import { ExamActiveBody } from './ExamActiveBody';

interface ExamRunnerScreenProps {
  readonly paper: ExamPaper;
  readonly romajiEnabled: boolean;
  readonly onBack: () => void;
  readonly onSubmitAttempt: (attempt: ExamAttempt, mistakes: readonly MistakeRecord[]) => void;
}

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

function ResultBanner(p: {
  paper: ExamPaper;
  attempt: ExamAttempt;
  onRetry: () => void;
  onBack: () => void;
}) {
  const cls = p.attempt.passed
    ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/10'
    : 'border-[var(--ux-warn)] bg-[var(--ux-warn)]/10';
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
        {p.attempt.passed && p.paper.targetUnlockLesson && (
          <p className="mt-1 text-xs font-bold text-[var(--ux-mint)]">
            Đã mở khóa Bài {p.paper.targetUnlockLesson} và đồng bộ sang Hôm nay + Lịch tuần!
          </p>
        )}
      </div>
      <div className="flex gap-2">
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
    </div>
  );
}

function ExamRunnerHeader({
  title,
  subtitle,
  onBack
}: {
  title: string;
  subtitle: string;
  onBack: () => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onBack}
        aria-label="Quay lại"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)]"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      <div>
        <h1 className="text-base font-extrabold">{title}</h1>
        <p className="text-xs text-[var(--ux-ink-2)]">{subtitle}</p>
      </div>
    </div>
  );
}

function ExamSubmittedView(p: {
  paper: ExamPaper;
  submitted: ExamAttempt;
  onRetry: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-4">
      <ResultBanner paper={p.paper} attempt={p.submitted} onRetry={p.onRetry} onBack={p.onBack} />
      {p.submitted.results.slice(0, 60).map((r, i) => (
        <ResultRow key={r.questionId} index={i} prompt={p.paper.questions[i]?.prompt} res={r} />
      ))}
    </div>
  );
}

function ExamBodyArea(p: {
  paper: ExamPaper;
  submitted: ExamAttempt | null;
  proctor: ReturnType<typeof useExamProctor>;
  answers: Record<string, SubmittedAnswerInput>;
  romajiEnabled: boolean;
  onAnswer: (id: string, next: SubmittedAnswerInput) => void;
  onRetry: () => void;
  onSubmit: () => void;
  onBack: () => void;
}) {
  if (p.submitted) {
    return (
      <ExamSubmittedView
        paper={p.paper}
        submitted={p.submitted}
        onRetry={p.onRetry}
        onBack={p.onBack}
      />
    );
  }
  const masked = Boolean(p.proctor.warning || p.proctor.aborted);
  return (
    <div className={masked ? 'blur-md pointer-events-none' : ''}>
      <ExamActiveBody
        paper={p.paper}
        answers={p.answers}
        romajiEnabled={p.romajiEnabled}
        onAnswer={p.onAnswer}
        onSubmit={p.onSubmit}
      />
    </div>
  );
}

function ExamRunnerMainView(p: {
  paper: ExamPaper;
  submitted: ExamAttempt | null;
  proctor: ReturnType<typeof useExamProctor>;
  answers: Record<string, SubmittedAnswerInput>;
  romajiEnabled: boolean;
  onAnswer: (id: string, next: SubmittedAnswerInput) => void;
  onRetry: () => void;
  onSubmit: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-4">
      <ExamRunnerHeader title={p.paper.title} subtitle={p.paper.subtitle} onBack={p.onBack} />
      {p.paper.proctored && !p.submitted && (
        <ProctorStatusBar
          remainingSeconds={p.proctor.remainingSeconds}
          violations={p.proctor.violations}
        />
      )}
      <ProctorAlertModal
        warning={p.proctor.warning}
        violations={p.proctor.violations}
        aborted={p.proctor.aborted}
        onResume={p.proctor.dismissWarning}
        onQuit={p.onBack}
      />
      <ExamBodyArea {...p} />
    </div>
  );
}

export function ExamRunnerScreen({
  paper,
  romajiEnabled,
  onBack,
  onSubmitAttempt
}: ExamRunnerScreenProps) {
  const [answers, setAnswers] = useState<Record<string, SubmittedAnswerInput>>({});
  const [startedAt] = useState(() => Date.now());
  const [submitted, setSubmitted] = useState<ExamAttempt | null>(null);
  const proctor = useExamProctor(
    Boolean(paper.proctored),
    Boolean(submitted),
    paper.timeLimitMinutes
  );
  const submit = () => {
    const secs = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const { attempt, mistakes } = gradeExamPaper(paper, answers, secs);
    onSubmitAttempt(attempt, mistakes);
    setSubmitted(attempt);
  };
  if (paper.proctored && !proctor.started && !submitted) {
    return (
      <ProctorBriefingCard
        title={paper.title}
        minutes={paper.timeLimitMinutes}
        questionCount={paper.questions.length}
        onStart={proctor.startExam}
        onCancel={onBack}
      />
    );
  }
  const reset = () => {
    setAnswers({});
    setSubmitted(null);
  };
  return (
    <ExamRunnerMainView
      paper={paper}
      submitted={submitted}
      proctor={proctor}
      answers={answers}
      romajiEnabled={romajiEnabled}
      onAnswer={(id, next) => setAnswers((prev) => ({ ...prev, [id]: next }))}
      onRetry={reset}
      onSubmit={submit}
      onBack={onBack}
    />
  );
}
