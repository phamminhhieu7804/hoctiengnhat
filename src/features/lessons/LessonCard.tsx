import { ChevronRight } from 'lucide-react';
import { ProgressBar } from '../../components/ProgressBar';
import type { LessonMasterySummary } from '../../core/srs/mastery-calculator';
import type { LessonMeta } from '../../types/vocab';

interface LessonCardProps {
  readonly lesson: LessonMeta;
  readonly summary: LessonMasterySummary;
  readonly onOpen: (lessonId: number) => void;
}

/**
 * Displays a single Minna lesson card with topic, word count, chunk progress, and mastery bar.
 */
export function LessonCard({ lesson, summary, onOpen }: LessonCardProps) {
  const isComplete = summary.percent === 100;
  return (
    <button
      type="button"
      onClick={() => onOpen(lesson.id)}
      className="flex w-full flex-col gap-2.5 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 text-left shadow-xs transition active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={`font-mono-num flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
              isComplete
                ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
                : 'bg-[var(--color-brand-primary-soft)] text-[var(--color-brand-primary)]'
            }`}
          >
            {lesson.id}
          </span>
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{lesson.title}</h3>
            <p className="line-clamp-1 text-xs text-[var(--color-text-secondary)]">
              {lesson.topic}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-mono-num text-xs font-bold text-[var(--color-brand-primary)]">
            {summary.percent}%
          </span>
          <ChevronRight className="h-4 w-4 text-[var(--color-text-secondary)]" />
        </div>
      </div>

      <ProgressBar percent={summary.percent} tone={isComplete ? 'success' : 'primary'} />

      <div className="flex items-center justify-between text-[11px] font-medium text-[var(--color-text-secondary)]">
        <span>
          {lesson.vocabCount} từ • Nhóm {summary.passedChunkCount}/{summary.totalChunks}
        </span>
        <span>
          Dịch {summary.passedSentencesCount}/15 • Nhớ sâu {summary.masteredVocabCount}
        </span>
      </div>
    </button>
  );
}
