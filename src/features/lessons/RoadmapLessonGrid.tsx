import { Check, ChevronRight } from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import { getN5KanjiByLesson } from '../../data/kanji';
import type { LessonMeta } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';

function shortLessonTitle(topic: string): string {
  const firstPart = topic.split(',')[0]?.trim() ?? topic;
  return firstPart.length > 30 ? `${firstPart.slice(0, 29).trim()}…` : firstPart;
}

function LessonNumberBadge({ id, isActive, isComplete }: { id: number; isActive: boolean; isComplete: boolean }) {
  const tone = isComplete
    ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
    : isActive
      ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
      : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink)]';
  return (
    <span className={`tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${tone}`}>
      {isComplete ? <Check className="h-4 w-4" aria-hidden="true" /> : id}
    </span>
  );
}

function LessonCardMeta({ lesson, summary, isActive }: { lesson: LessonMeta; summary: ReturnType<typeof getLessonCompletionSummary>; isActive: boolean }) {
  const kanjiCount = getN5KanjiByLesson(lesson.id).length;
  const statusText = summary.isComplete ? 'Đã pass' : summary.doneCount > 0 ? `${summary.doneCount}/${summary.totalCount} mục` : 'Chưa học';
  const sub = isActive
    ? `${lesson.vocabCount} từ · ${lesson.grammarSummary.length} mẫu · ${kanjiCount} Kanji · ${statusText}`
    : `${lesson.grammarSummary.length} mẫu ngữ pháp · ${statusText}`;
  return (
    <div className="min-w-0 flex-1 space-y-1">
      <div className="flex items-center justify-between gap-2">
        <span className={`truncate text-[13px] font-bold ${isActive ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink)]'}`}>{shortLessonTitle(lesson.topic)}</span>
        {isActive ? (
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--ux-accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">Đang chọn</span>
        ) : (
          <span className="tabular-nums shrink-0 whitespace-nowrap text-[11px] font-semibold text-[var(--ux-ink-3)]">{lesson.vocabCount} từ</span>
        )}
      </div>
      <p className="truncate text-[11px] text-[var(--ux-ink-2)]">{sub}</p>
      {isActive && (
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--ux-surface-2)]">
          <div className={`h-full rounded-full transition-all ${summary.isComplete ? 'bg-[var(--ux-mint)]' : 'bg-[var(--ux-accent)]'}`} style={{ width: `${Math.max(summary.percent, summary.doneCount > 0 ? 8 : 0)}%` }} />
        </div>
      )}
    </div>
  );
}

/**
 * Responsive grid of open (unlocked) Minna N5 lesson cards matching Demo 01.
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
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {lessons.map((lesson) => {
        const summary = getLessonCompletionSummary(lesson.id, lessonProgress[lesson.id], completedSet);
        const isActive = lesson.id === activeStartLesson;
        const ring = isActive ? 'border-[var(--ux-accent)]/45 ring-1 ring-[var(--ux-accent)]/20' : 'hover:border-[var(--ux-accent)]/40';
        return (
          <button
            key={lesson.id}
            type="button"
            aria-label={`${lesson.id} ${lesson.title}: ${lesson.topic}`}
            onClick={() => onCardClick(lesson.id)}
            className={`apple-card flex w-full min-w-0 items-center gap-3 overflow-hidden px-3.5 py-3 text-left transition active:scale-[0.99] ${ring}`}
          >
            <LessonNumberBadge id={lesson.id} isActive={isActive} isComplete={summary.isComplete} />
            <LessonCardMeta lesson={lesson} summary={summary} isActive={isActive} />
            <ChevronRight className={`h-4 w-4 shrink-0 ${isActive ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink-3)]'}`} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
