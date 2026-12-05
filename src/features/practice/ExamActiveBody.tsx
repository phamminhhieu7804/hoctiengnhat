import { useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import type { SubmittedAnswerInput } from '../../core/exam/exam-grader';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type { ExamPaper, ExamQuestion } from '../../types/exam';

const PAGE_SIZE = 10;

function TextAnswerFields(p: {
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
          value={p.val.answer}
          onChange={(e) => p.onChange({ ...p.val, answer: e.target.value })}
          placeholder={
            p.q.format === 'kanji-reading' ? 'Gõ Hiragana...' : 'Gõ tiếng Nhật / Romaji...'
          }
          className="font-jp w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-bold"
        />
        {p.romajiEnabled && /^[a-zA-Z\s\-']+$/.test(p.val.answer) && p.val.answer.trim() && (
          <button
            type="button"
            onClick={() => p.onChange({ ...p.val, answer: romajiToHiragana(p.val.answer) })}
            className="mt-1 text-[11px] font-bold text-[var(--ux-accent)] hover:underline"
          >
            Chuyển Kana: {romajiToHiragana(p.val.answer)}
          </button>
        )}
      </div>
      {p.q.format === 'kanji-reading' && (
        <input
          type="text"
          value={p.val.meaningVi ?? ''}
          onChange={(e) => p.onChange({ ...p.val, meaningVi: e.target.value })}
          placeholder="Ghi nghĩa tiếng Việt..."
          className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-semibold"
        />
      )}
    </div>
  );
}

function QuestionCard(p: {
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
          Câu {p.index + 1} • {p.q.sectionLabel}
        </span>
        {p.q.subPrompt && <span className="text-[var(--ux-ink-2)]">{p.q.subPrompt}</span>}
      </div>
      <p className="font-jp whitespace-pre-line text-sm font-bold leading-relaxed">{p.q.prompt}</p>
      {p.q.format === 'choice' && p.q.options ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {p.q.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => p.onChange({ answer: opt })}
              className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                p.val.answer === opt
                  ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
                  : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <TextAnswerFields
          q={p.q}
          val={p.val}
          romajiEnabled={p.romajiEnabled}
          onChange={p.onChange}
        />
      )}
    </div>
  );
}

function ExamPaginationBar(p: {
  page: number;
  totalPages: number;
  answered: number;
  totalQuestions: number;
  onPage: (next: number) => void;
}) {
  if (p.totalPages <= 1) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3.5 py-2 text-xs font-bold">
      <span>
        Trang {p.page + 1}/{p.totalPages} • Đã chọn {p.answered}/{p.totalQuestions} câu
      </span>
      <div className="flex gap-1.5">
        <button
          type="button"
          disabled={p.page === 0}
          onClick={() => p.onPage(p.page - 1)}
          className="rounded-lg border border-[var(--ux-line)] px-3 py-1 disabled:opacity-40"
        >
          ← Trang trước
        </button>
        <button
          type="button"
          disabled={p.page + 1 >= p.totalPages}
          onClick={() => p.onPage(p.page + 1)}
          className="rounded-lg bg-[var(--ux-accent-soft)] px-3 py-1 text-[var(--ux-accent)] disabled:opacity-40"
        >
          Trang sau →
        </button>
      </div>
    </div>
  );
}

export function ExamActiveBody(p: {
  readonly paper: ExamPaper;
  readonly answers: Record<string, SubmittedAnswerInput>;
  readonly romajiEnabled: boolean;
  readonly onAnswer: (qid: string, next: SubmittedAnswerInput) => void;
  readonly onSubmit: () => void;
}) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(p.paper.questions.length / PAGE_SIZE));
  const start = page * PAGE_SIZE;
  const visible = p.paper.questions.slice(start, start + PAGE_SIZE);
  const answered = Object.values(p.answers).filter((a) => a.answer.trim().length > 0).length;

  return (
    <div className={p.paper.proctored ? 'select-none space-y-3' : 'space-y-3'}>
      <ExamPaginationBar
        page={page}
        totalPages={totalPages}
        answered={answered}
        totalQuestions={p.paper.questions.length}
        onPage={setPage}
      />
      {visible.map((q, i) => (
        <QuestionCard
          key={q.id}
          index={start + i}
          q={q}
          val={p.answers[q.id] ?? { answer: '', meaningVi: '' }}
          romajiEnabled={p.romajiEnabled}
          onChange={(next) => p.onAnswer(q.id, next)}
        />
      ))}
      <ExamPaginationBar
        page={page}
        totalPages={totalPages}
        answered={answered}
        totalQuestions={p.paper.questions.length}
        onPage={setPage}
      />
      <button
        type="button"
        onClick={p.onSubmit}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ux-accent)] py-3 text-sm font-extrabold text-[var(--ux-accent-ink)]"
      >
        <ClipboardCheck className="h-4 w-4" /> Nộp bài & Chấm điểm ({answered}/
        {p.paper.questions.length} câu)
      </button>
    </div>
  );
}
