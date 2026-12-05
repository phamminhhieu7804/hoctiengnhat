import { useState } from 'react';
import { BookOpenText, CheckCircle2, PenSquare, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getReadingByLesson } from '../../data/reading';
import type { ReadingPassage, ReadingQuestion } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';

function ReadingHeaderBar({
  passage,
  lessonId,
  isDone,
  onQuickNote
}: {
  passage: ReadingPassage;
  lessonId: number;
  isDone: boolean;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
          <BookOpenText className="h-3 w-3" /> Đọc hiểu (読解 Bài {lessonId})
        </span>
        <h3 className="font-jp mt-1 text-sm font-extrabold">
          {passage.titleJa}{' '}
          <span className="font-sans font-semibold text-[var(--ux-ink-2)]">
            — {passage.titleVi}
          </span>
        </h3>
      </div>
      <div className="flex items-center gap-2">
        {isDone && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-mint)]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-mint)]">
            <CheckCircle2 className="h-3 w-3" /> Đã xong Đọc hiểu
          </span>
        )}
        <button
          type="button"
          onClick={() =>
            onQuickNote({
              anchorType: 'lesson',
              anchorId: passage.id,
              lessonId,
              defaultTitle: `Đọc hiểu Bài ${lessonId}: ${passage.titleVi}`
            })
          }
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface-2)] px-2.5 py-1 text-[11px] font-bold hover:text-[var(--ux-accent)]"
        >
          <PenSquare className="h-3 w-3" /> Ghi chú
        </button>
      </div>
    </div>
  );
}

function PassageTextBox({
  passage,
  showFurigana
}: {
  passage: ReadingPassage;
  showFurigana: boolean;
}) {
  return (
    <div className="space-y-2 rounded-xl bg-[var(--ux-surface-2)] p-3">
      {passage.paragraphsJa.map((p, idx) => (
        <div key={idx} className="flex items-start justify-between gap-2">
          <div>
            <p className="font-jp text-sm font-semibold leading-relaxed">{p}</p>
            {showFurigana && passage.paragraphsKana[idx] !== p && (
              <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">
                {passage.paragraphsKana[idx]}
              </p>
            )}
          </div>
          <AudioButton text={passage.paragraphsKana[idx] ?? p} size="sm" label="" />
        </div>
      ))}
      <p className="border-t border-[var(--ux-line)] pt-2 text-xs text-[var(--ux-ink-2)]">
        <strong>Tóm tắt:</strong> {passage.summaryVi}
      </p>
    </div>
  );
}

function ReadingQuestionItem({
  q,
  qIdx,
  picked,
  onPick
}: {
  q: ReadingQuestion;
  qIdx: number;
  picked: number | undefined;
  onPick: (optIdx: number) => void;
}) {
  const ok = picked === q.correctIndex;
  return (
    <div className="rounded-xl border border-[var(--ux-line)] p-3 space-y-2">
      <p className="font-jp text-xs font-extrabold">
        Câu {qIdx + 1}: {q.promptJa}
      </p>
      <p className="text-[11px] text-[var(--ux-ink-2)]">{q.promptVi}</p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {q.options.map((opt, optIdx) => {
          const cls =
            picked !== undefined && optIdx === q.correctIndex
              ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15 font-extrabold'
              : picked === optIdx
                ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15'
                : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]';
          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => onPick(optIdx)}
              className={`font-jp rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== undefined && (
        <p
          className={`flex items-center gap-1 text-[11px] font-bold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}
        >
          {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
          {q.explanationVi}
        </p>
      )}
    </div>
  );
}

interface LessonReadingPanelProps {
  readonly lessonId: number;
  readonly showFurigana: boolean;
  readonly completedReadingIds: readonly string[];
  readonly onCompleteReading: (readingId: string) => void;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
}

function ReadingGlossaryChips({ passage }: { passage: ReadingPassage }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {passage.glossary.map((g) => (
        <span key={g.termJa} className="rounded-lg bg-[var(--ux-surface-2)] px-2 py-1 text-[11px]">
          <strong className="font-jp">{g.termJa}</strong> ({g.kana}): {g.meaningVi}
        </span>
      ))}
    </div>
  );
}

/**
 * Displays the authentic Minna reading passage and JLPT comprehension questions for a lesson.
 */
export function LessonReadingPanel({
  lessonId,
  showFurigana,
  completedReadingIds,
  onCompleteReading,
  onQuickNote
}: LessonReadingPanelProps) {
  const passage = getReadingByLesson(lessonId);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  if (!passage) return null;

  const isDone =
    completedReadingIds.includes(passage.id) ||
    passage.questions.every((q) => answers[q.id] === q.correctIndex);

  const chooseOption = (qId: string, idx: number) => {
    const next = { ...answers, [qId]: idx };
    setAnswers(next);
    if (passage.questions.every((q) => next[q.id] === q.correctIndex)) {
      onCompleteReading(passage.id);
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <ReadingHeaderBar
        passage={passage}
        lessonId={lessonId}
        isDone={isDone}
        onQuickNote={onQuickNote}
      />
      <PassageTextBox passage={passage} showFurigana={showFurigana} />
      <ReadingGlossaryChips passage={passage} />
      <div className="space-y-3">
        {passage.questions.map((q, qIdx) => (
          <ReadingQuestionItem
            key={q.id}
            q={q}
            qIdx={qIdx}
            picked={answers[q.id]}
            onPick={(optIdx) => chooseOption(q.id, optIdx)}
          />
        ))}
      </div>
    </section>
  );
}
