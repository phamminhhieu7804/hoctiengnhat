import { Check, ChevronRight } from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import type { LessonMeta } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';

interface LessonGridItemProps {
  lesson: LessonMeta;
  prog?: LessonProgress;
  completedSet: ReadonlySet<string>;
  isActive: boolean;
  onSelect: () => void;
}

function LessonNumberBadge({
  id,
  isActive,
  isComplete
}: {
  id: number;
  isActive: boolean;
  isComplete: boolean;
}) {
  const tone = isComplete
    ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
    : isActive
      ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
      : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink)]';
  return (
    <span
      className={`tabular-nums flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${tone}`}
    >
      {isComplete ? <Check className="h-4 w-4" aria-hidden="true" /> : id}
    </span>
  );
}

function LessonCardMeta({
  lesson,
  summary,
  isActive
}: {
  lesson: LessonMeta;
  summary: ReturnType<typeof getLessonCompletionSummary>;
  isActive: boolean;
}) {
  const statusText = summary.isComplete
    ? 'Đã pass'
    : summary.doneCount > 0
      ? `${summary.doneCount}/${summary.totalCount} mục`
      : 'Chưa học';
  return (
    <div className="min-w-0 flex-1 space-y-1">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`truncate text-sm font-bold ${isActive ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink)]'}`}
        >
          {lesson.title}
        </span>
        {isActive ? (
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--ux-accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">
            Đang học
          </span>
        ) : (
          <span className="tabular-nums shrink-0 whitespace-nowrap text-[11px] font-semibold text-[var(--ux-ink-3)]">
            {lesson.vocabCount} từ
          </span>
        )}
      </div>
      <p className="font-jp truncate text-xs text-[var(--ux-ink-2)]">{lesson.topic}</p>
      <div className="flex items-center gap-2 pt-0.5">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--ux-surface-2)]">
          <div
            className={`h-full rounded-full transition-all ${summary.isComplete ? 'bg-[var(--ux-mint)]' : 'bg-[var(--ux-accent)]'}`}
            style={{ width: `${summary.percent}%` }}
          />
        </div>
        <span className="tabular-nums shrink-0 text-[10px] font-semibold text-[var(--ux-ink-3)]">
          {lesson.grammarSummary.length} mẫu · {statusText}
        </span>
      </div>
    </div>
  );
}

function LessonGridItem({ lesson, prog, completedSet, isActive, onSelect }: LessonGridItemProps) {
  const summary = getLessonCompletionSummary(lesson.id, prog, completedSet);
  const ring = isActive
    ? 'border-[var(--ux-accent)]/50 ring-1 ring-[var(--ux-accent)]/20'
    : 'hover:border-[var(--ux-accent)]/40';
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`apple-card flex w-full min-w-0 items-center gap-3 overflow-hidden p-3.5 text-left transition active:scale-[0.99] ${ring}`}
    >
      <LessonNumberBadge id={lesson.id} isActive={isActive} isComplete={summary.isComplete} />
      <LessonCardMeta lesson={lesson} summary={summary} isActive={isActive} />
      <ChevronRight
        className={`h-4 w-4 shrink-0 ${isActive ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink-3)]'}`}
        aria-hidden="true"
      />
    </button>
  );
}

/**
 * Responsive grid of open (unlocked) Minna N5 lesson cards.
 */
export function RoadmapLessonGrid({
  lessons,
  lessonProgress,
  completedSet,
  activeStartLesson = 1,
  onCardClick
}: {
  lessons: readonly LessonMeta[];
  lessonProgress: Readonly<Record<number, LessonProgress>>;
  completedSet: ReadonlySet<string>;
  activeStartLesson?: number;
  onCardClick: (lessonId: number) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {lessons.map((l) => (
        <LessonGridItem
          key={l.id}
          lesson={l}
          prog={lessonProgress[l.id]}
          completedSet={completedSet}
          isActive={l.id === activeStartLesson}
          onSelect={() => onCardClick(l.id)}
        />
      ))}
    </div>
  );
}
