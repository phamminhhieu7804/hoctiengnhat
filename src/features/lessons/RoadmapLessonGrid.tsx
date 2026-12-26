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

function LessonCardTopRight({
  locked,
  isComplete,
  vocabCount,
  grammarCount
}: {
  locked: boolean;
  isComplete: boolean;
  vocabCount: number;
  grammarCount: number;
}) {
  if (locked) {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[var(--ux-amber-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--ux-amber)]">
        <Lock className="h-3 w-3" aria-hidden="true" /> Đã khóa
      </span>
    );
  }
  if (isComplete)
    return <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" aria-hidden="true" />;
  return (
    <span className="tabular-nums whitespace-nowrap text-[11px] font-semibold text-[var(--ux-ink-2)]">
      {vocabCount} từ · {grammarCount} mẫu
    </span>
  );
}

function LessonGridFooter({
  lesson,
  prog,
  summary,
  locked
}: {
  lesson: LessonMeta;
  prog?: LessonProgress;
  summary: ReturnType<typeof getLessonCompletionSummary>;
  locked: boolean;
}) {
  const hasExamScore = prog?.exam1BestScore !== undefined || prog?.exam2BestScore !== undefined;
  const leftText = hasExamScore
    ? `Đề: ${prog?.exam1BestScore ?? '—'}/${prog?.exam2BestScore ?? '—'}`
    : locked
      ? `${lesson.vocabCount} từ · ${lesson.grammarSummary.length} mẫu`
      : 'Chưa làm đề';
  return (
    <div className="flex items-center justify-between border-t border-[var(--ux-line)] pt-2 text-[11px] font-semibold text-[var(--ux-ink-2)]">
      <span className="inline-flex items-center gap-1">
        <ClipboardCheck className="h-3.5 w-3.5 text-[var(--ux-accent-2)]" aria-hidden="true" />
        {leftText}
      </span>
      {locked ? (
        <span className="font-bold text-[var(--ux-amber)]">Mở khóa ›</span>
      ) : (
        <span className="tabular-nums inline-flex items-center gap-1 text-[var(--ux-accent)]">
          <Sparkles className="h-3 w-3" aria-hidden="true" /> {summary.doneCount}/
          {summary.totalCount} mục
        </span>
      )}
    </div>
  );
}

function LessonGridItem({ lesson, prog, completedSet, locked, onSelect }: LessonGridItemProps) {
  const summary = getLessonCompletionSummary(lesson.id, prog, completedSet);
  const ring = locked
    ? 'opacity-95 hover:ring-1 hover:ring-[var(--ux-amber)]/40'
    : 'hover:ring-1 hover:ring-[var(--ux-accent)]/40';
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`apple-card flex flex-col justify-between gap-2.5 p-4 text-left transition active:scale-[0.99] ${ring}`}
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ux-accent)]">
            <BookOpen className="h-3 w-3" aria-hidden="true" /> {lesson.title}
          </span>
          <LessonCardTopRight
            locked={locked}
            isComplete={summary.isComplete}
            vocabCount={lesson.vocabCount}
            grammarCount={lesson.grammarSummary.length}
          />
        </div>
        <h3 className="font-jp line-clamp-2 text-sm font-bold leading-snug">{lesson.topic}</h3>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--ux-surface-2)]">
          <div
            className="h-full rounded-full bg-[var(--ux-mint)] transition-all"
            style={{ width: `${summary.percent}%` }}
          />
        </div>
      </div>
      <LessonGridFooter lesson={lesson} prog={prog} summary={summary} locked={locked} />
    </button>
  );
}

/**
 * Responsive grid of scannable Minna N5 lesson cards without wrapped grammar pill walls.
 */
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
