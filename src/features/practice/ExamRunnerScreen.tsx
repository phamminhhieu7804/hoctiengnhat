import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gradeExamPaper, type SubmittedAnswerInput } from '../../core/exam/exam-grader';
import type { ExamAttempt, ExamPaper, MistakeRecord } from '../../types/exam';
import {
  ProctorAlertModal,
  ProctorBriefingCard,
  ProctorStatusBar
} from '../exams/ExamSecurityShield';
import { useExamProctor } from '../exams/useExamProctor';
import { ExamActiveBody } from './ExamActiveBody';
import { ExamSubmittedView } from './ExamResultView';

interface ExamRunnerScreenProps {
  readonly paper: ExamPaper;
  readonly romajiEnabled: boolean;
  readonly nextPlacementLessonId?: number | null;
  readonly onStartNextPlacement?: () => void;
  readonly onRetryFresh?: () => void;
  readonly onBack: () => void;
  readonly onSubmitAttempt: (attempt: ExamAttempt, mistakes: readonly MistakeRecord[]) => void;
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

function ExamBodyArea(p: {
  paper: ExamPaper;
  submitted: ExamAttempt | null;
  proctor: ReturnType<typeof useExamProctor>;
  answers: Record<string, SubmittedAnswerInput>;
  romajiEnabled: boolean;
  nextPlacementLessonId?: number | null;
  onStartNextPlacement?: () => void;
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
        nextPlacementLessonId={p.nextPlacementLessonId}
        onStartNextPlacement={p.onStartNextPlacement}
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
  nextPlacementLessonId?: number | null;
  onStartNextPlacement?: () => void;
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

export function ExamRunnerScreen(props: ExamRunnerScreenProps) {
  const { paper, romajiEnabled, nextPlacementLessonId, onStartNextPlacement, onBack } = props;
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
    props.onSubmitAttempt(attempt, mistakes);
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
  return (
    <ExamRunnerMainView
      paper={paper}
      submitted={submitted}
      proctor={proctor}
      answers={answers}
      romajiEnabled={romajiEnabled}
      nextPlacementLessonId={nextPlacementLessonId}
      onStartNextPlacement={onStartNextPlacement}
      onAnswer={(id, next) => setAnswers((prev) => ({ ...prev, [id]: next }))}
      onRetry={() => {
        if (props.onRetryFresh) {
          props.onRetryFresh();
          return;
        }
        setAnswers({});
        setSubmitted(null);
      }}
      onSubmit={submit}
      onBack={onBack}
    />
  );
}
