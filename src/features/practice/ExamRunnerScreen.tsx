import { useState } from 'react';
import { ArrowLeft, CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import { gradeExamPaper, type SubmittedAnswerInput } from '../../core/exam/exam-grader';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type {
  ExamAttempt,
  ExamPaper,
  ExamQuestion,
  MistakeRecord,
  QuestionResult
} from '../../types/exam';

interface ExamRunnerScreenProps {
  readonly paper: ExamPaper;
  readonly romajiEnabled: boolean;
  readonly onBack: () => void;
  readonly onSubmitAttempt: (attempt: ExamAttempt, mistakes: readonly MistakeRecord[]) => void;
}

function TextAnswerFields({
  q,
  val,
  romajiEnabled,
  onChange
}: {
  q: ExamQuestion;
  val: SubmittedAnswerInput;
  romajiEnabled: boolean;
  onChange: (next: SubmittedAnswerInput) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div>
        <input
          type="text"
          value={val.answer}
          onChange={(e) => onChange({ ...val, answer: e.target.value })}
          placeholder={
            q.format === 'kanji-reading' ? 'Gõ Hiragana...' : 'Gõ tiếng Nhật / Romaji...'
          }
          className="font-jp w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-bold"
        />
        {romajiEnabled && /^[a-zA-Z\s\-']+$/.test(val.answer) && val.answer.trim() && (
          <button
            type="button"
            onClick={() => onChange({ ...val, answer: romajiToHiragana(val.answer) })}
            className="mt-1 text-[11px] font-bold text-[var(--ux-accent)] hover:underline"
          >
            Chuyển Kana: {romajiToHiragana(val.answer)}
          </button>
        )}
      </div>
      {q.format === 'kanji-reading' && (
        <input
          type="text"
          value={val.meaningVi ?? ''}
          onChange={(e) => onChange({ ...val, meaningVi: e.target.value })}
          placeholder="Ghi nghĩa tiếng Việt..."
          className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-semibold"
        />
      )}
    </div>
  );
}

function QuestionCard({
  index,
  q,
  val,
  romajiEnabled,
  onChange
}: {
  index: number;
  q: ExamQuestion;
  val: SubmittedAnswerInput;
  romajiEnabled: boolean;
  onChange: (next: SubmittedAnswerInput) => void;
}) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ux-accent)]">
        <span>
          Câu {index + 1} • {q.sectionLabel}
        </span>
        {q.subPrompt && <span className="text-[var(--ux-ink-2)]">{q.subPrompt}</span>}
      </div>
      <p className="font-jp text-sm font-bold leading-relaxed">{q.prompt}</p>
      {q.format === 'choice' && q.options ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onChange({ answer: opt })}
              className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold ${val.answer === opt ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)]'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <TextAnswerFields q={q} val={val} romajiEnabled={romajiEnabled} onChange={onChange} />
      )}
    </div>
  );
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

function ResultBanner({
  paper,
  attempt,
  onRetry,
  onBack
}: {
  paper: ExamPaper;
  attempt: ExamAttempt;
  onRetry: () => void;
  onBack: () => void;
}) {
  const cls = attempt.passed
    ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/10'
    : 'border-[var(--ux-warn)] bg-[var(--ux-warn)]/10';
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-5 ${cls}`}
    >
      <div>
        <p className="text-xs font-bold uppercase">{paper.title}</p>
        <h2 className="text-2xl font-extrabold">
          {attempt.score}/{attempt.maxScore} {attempt.passed ? '• Đạt (≥80%)' : '• Cần ôn lại'}
        </h2>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-surface)] px-3.5 py-2 text-xs font-bold"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Làm lại
        </button>
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
        >
          Xong
        </button>
      </div>
    </div>
  );
}

function ExamHeader({ paper, onBack }: { paper: ExamPaper; onBack: () => void }) {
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
        <h1 className="text-base font-extrabold">{paper.title}</h1>
        <p className="text-xs text-[var(--ux-ink-2)]">
          {paper.subtitle} • Đạt {paper.passScore}/{paper.maxScore}
        </p>
      </div>
    </div>
  );
}

function ExamActiveBody({
  paper,
  answers,
  romajiEnabled,
  onAnswer,
  onSubmit
}: {
  paper: ExamPaper;
  answers: Record<string, SubmittedAnswerInput>;
  romajiEnabled: boolean;
  onAnswer: (qid: string, next: SubmittedAnswerInput) => void;
  onSubmit: () => void;
}) {
  return (
    <>
      <div className="space-y-3">
        {paper.questions.map((q, i) => (
          <QuestionCard
            key={q.id}
            index={i}
            q={q}
            val={answers[q.id] ?? { answer: '', meaningVi: '' }}
            romajiEnabled={romajiEnabled}
            onChange={(next) => onAnswer(q.id, next)}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onSubmit}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ux-accent)] py-3 text-sm font-extrabold text-[var(--ux-accent-ink)]"
      >
        <ClipboardCheck className="h-4 w-4" /> Nộp bài & Chấm điểm
      </button>
    </>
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
  const submit = () => {
    const { attempt, mistakes } = gradeExamPaper(
      paper,
      answers,
      Math.max(1, Math.round((Date.now() - startedAt) / 1000))
    );
    onSubmitAttempt(attempt, mistakes);
    setSubmitted(attempt);
  };
  return (
    <div className="space-y-4">
      <ExamHeader paper={paper} onBack={onBack} />
      {submitted ? (
        <div className="space-y-4">
          <ResultBanner
            paper={paper}
            attempt={submitted}
            onRetry={() => {
              setAnswers({});
              setSubmitted(null);
            }}
            onBack={onBack}
          />
          <div className="space-y-2.5">
            {submitted.results.map((r, i) => (
              <ResultRow key={r.questionId} index={i} prompt={paper.questions[i]?.prompt} res={r} />
            ))}
          </div>
        </div>
      ) : (
        <ExamActiveBody
          paper={paper}
          answers={answers}
          romajiEnabled={romajiEnabled}
          onAnswer={(id, next) => setAnswers((p) => ({ ...p, [id]: next }))}
          onSubmit={submit}
        />
      )}
    </div>
  );
}
