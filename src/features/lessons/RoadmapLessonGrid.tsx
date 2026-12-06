import { BookOpen, CheckCircle2, ClipboardCheck, Lock, Sparkles } from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import type { LessonMeta } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';

interface LessonGridItemProps {
  lesson: LessonMeta;
  prog?: LessonProgress;
  completedSet: ReadonlySet<string>;
  locked: boolean;
  onSelect: () => void;
}

function LessonGrammarPills({
  lessonId,
  patterns
}: {
  lessonId: number;
  patterns: readonly string[];
}) {
  return (
    <div className="space-y-1">
      <p className="text-[11px] font-bold text-[var(--ux-ink-3)]">
        {patterns.length} mẫu ngữ pháp:
      </p>
      <div className="flex flex-wrap gap-1">
        {patterns.map((pattern, idx) => (
          <span
            key={`${lessonId}-${idx}`}
            className="rounded-md bg-[var(--ux-surface-2)] px-1.5 py-0.5 font-jp text-[11px] font-medium text-[var(--ux-ink-2)]"
          >
            {idx + 1}. {pattern}
          </span>
        ))}
      </div>
    </div>
  );
}

function LessonCardTopRight({
  locked,
  isComplete,
  vocabCount
}: {
  locked: boolean;
  isComplete: boolean;
  vocabCount: number;
}) {
  if (locked) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-[var(--ux-amber)]/15 px-1.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-amber)]">
        <Lock className="h-3 w-3" /> Đã khóa
      </span>
    );
  }
  if (isComplete) return <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" />;
  return <span className="text-[11px] text-[var(--ux-ink-3)]">{vocabCount} từ</span>;
}

function LessonGridItem({ lesson, prog, completedSet, locked, onSelect }: LessonGridItemProps) {
  const summary = getLessonCompletionSummary(lesson.id, prog, completedSet);
  const cls = locked
    ? 'border-[var(--ux-amber)]/35 bg-[var(--ux-surface-2)]/75 opacity-85 hover:border-[var(--ux-amber)]'
    : 'border-[var(--ux-line)] bg-[var(--ux-surface)] hover:border-[var(--ux-accent)]';
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex flex-col justify-between rounded-2xl border p-4 text-left ${cls}`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface-2)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
            <BookOpen className="h-3 w-3" /> {lesson.title}
          </span>
          <LessonCardTopRight
            locked={locked}
            isComplete={summary.isComplete}
            vocabCount={lesson.vocabCount}
          />
        </div>
        <h3 className="font-jp text-sm font-bold leading-snug">{lesson.topic}</h3>
        <LessonGrammarPills lessonId={lesson.id} patterns={lesson.grammarSummary} />
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--ux-surface-3)]">
          <div
            className="h-full rounded-full bg-[var(--ux-mint)] transition-all"
            style={{ width: `${summary.percent}%` }}
          />
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t border-[var(--ux-line)] pt-2 text-[11px] font-semibold text-[var(--ux-ink-2)]">
        <span className="inline-flex items-center gap-1">
          <ClipboardCheck className="h-3.5 w-3.5 text-[var(--ux-accent-2)]" />{' '}
          {prog?.exam1BestScore ?? '-'}/{prog?.exam2BestScore ?? '-'}
        </span>
        {locked ? (
          <span className="font-bold text-[var(--ux-amber)]">Bấm để mở khóa & test →</span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[var(--ux-accent)]">
            <Sparkles className="h-3 w-3" /> {summary.doneCount}/{summary.totalCount} mục
          </span>
        )}
      </div>
    </button>
  );
}

export function RoadmapLessonGrid({
  lessons,
  lessonProgress,
  completedSet,
  effectiveUnlocked,
  onCardClick
}: {
  lessons: readonly LessonMeta[];
  lessonProgress: Readonly<Record<number, LessonProgress>>;
  completedSet: ReadonlySet<string>;
  effectiveUnlocked: number;
  onCardClick: (lessonId: number) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {lessons.map((l) => (
        <LessonGridItem
          key={l.id}
          lesson={l}
          prog={lessonProgress[l.id]}
          completedSet={completedSet}
          locked={l.id > effectiveUnlocked}
          onSelect={() => onCardClick(l.id)}
        />
      ))}
    </div>
  );
}
