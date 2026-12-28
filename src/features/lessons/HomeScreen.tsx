import { useState } from 'react';
import { BookOpen, MessageSquare } from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import { LESSONS } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';
import { RoadmapLessonGrid } from './RoadmapLessonGrid';
import { RoadmapMilestoneSection } from './RoadmapMilestoneSection';
import { UnlockLessonModal } from './UnlockLessonModal';

interface HomeScreenProps {
  readonly lessonProgress: Readonly<Record<number, LessonProgress>>;
  readonly completedUnitIds: readonly string[];
  readonly activeStartLesson?: number;
  readonly unlockedUpToLesson?: number;
  readonly passedLessonTestIds?: readonly number[];
  readonly onOpenIntro: () => void;
  readonly onSelectLesson: (lessonId: number) => void;
  readonly onOpenExam: (examId: string) => void;
  readonly onSelectStartLesson?: (lessonId: number) => void;
  readonly onStartPlacementForLesson?: (
    sourceLessonId: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
  readonly onStartCumulativePlacement?: (
    fromLesson: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
  readonly onOpenKaiwa?: () => void;
}

const STAGE_FILTERS = [
  { id: 'all' as const, label: 'Tất cả (25)' },
  { id: 'stage-1' as const, label: 'Chặng 1 (1–13)' },
  { id: 'stage-2' as const, label: 'Chặng 2 (14–25)' }
];

function RoadmapHeader({
  filter,
  doneCount,
  onFilter
}: {
  filter: 'all' | 'stage-1' | 'stage-2';
  doneCount: number;
  onFilter: (f: 'all' | 'stage-1' | 'stage-2') => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight">Lộ trình Minna N5 • 25 Bài</h1>
        <p className="tabular-nums text-xs text-[var(--ux-ink-2)]">
          Đã pass {doneCount}/25 bài · Chạm bài bất kỳ để vào học hoặc test trình độ
        </p>
      </div>
      <div className="flex gap-1 rounded-xl bg-[var(--ux-surface-3)] p-1">
        {STAGE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onFilter(f.id)}
            className={`min-h-8 whitespace-nowrap rounded-lg px-2.5 text-xs font-bold transition ${
              filter === f.id
                ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)] shadow-xs'
                : 'text-[var(--ux-ink-2)] hover:text-[var(--ux-ink)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function QuickRoadmapPills({
  introDone,
  onOpenIntro,
  onOpenKaiwa
}: {
  introDone: boolean;
  onOpenIntro: () => void;
  onOpenKaiwa?: () => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={onOpenIntro}
        className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--ux-accent)]/25 bg-[var(--ux-accent-soft)] px-3 text-xs font-bold text-[var(--ux-accent)] transition hover:border-[var(--ux-accent)]"
      >
        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">Bài 0 (Kana){introDone ? ' ✓' : ''}</span>
      </button>
      {onOpenKaiwa && (
        <button
          type="button"
          onClick={onOpenKaiwa}
          className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold text-[var(--ux-ink)] transition hover:border-[var(--ux-accent)]"
        >
          <MessageSquare
            className="h-3.5 w-3.5 shrink-0 text-[var(--ux-accent)]"
            aria-hidden="true"
          />
          <span className="truncate">Hội thoại Kaiwa & Văn hóa Nhật</span>
        </button>
      )}
    </div>
  );
}

/**
 * Decluttered unlocked Roadmap showing all 25 lessons above the fold.
 * Tapping any lesson opens the 2-choice Bottom Sheet (Study Now vs Level Test).
 */
export function HomeScreen(props: HomeScreenProps) {
  const { lessonProgress, onOpenIntro, onSelectLesson, onOpenExam, onOpenKaiwa } = props;
  const [stageFilter, setStageFilter] = useState<'all' | 'stage-1' | 'stage-2'>('all');
  const [actionLessonId, setActionLessonId] = useState<number | null>(null);
  const completedSet = new Set(props.completedUnitIds);
  const doneLessons = LESSONS.filter(
    (l) => getLessonCompletionSummary(l.id, lessonProgress[l.id], completedSet).isComplete
  ).length;
  const filteredLessons = LESSONS.filter((l) =>
    stageFilter === 'stage-1' ? l.id <= 13 : stageFilter === 'stage-2' ? l.id >= 14 : true
  );
  const introDone = ['u-0-kana', 'u-0-mora', 'u-0-pitch'].every((id) => completedSet.has(id));

  return (
    <div className="space-y-3.5">
      <RoadmapHeader filter={stageFilter} doneCount={doneLessons} onFilter={setStageFilter} />
      <QuickRoadmapPills
        introDone={introDone}
        onOpenIntro={onOpenIntro}
        onOpenKaiwa={onOpenKaiwa}
      />
      <RoadmapLessonGrid
        lessons={filteredLessons}
        lessonProgress={lessonProgress}
        completedSet={completedSet}
        activeStartLesson={props.activeStartLesson ?? 1}
        onCardClick={(lid) => setActionLessonId(lid)}
      />
      <RoadmapMilestoneSection completedSet={completedSet} onOpenExam={onOpenExam} />
      <UnlockLessonModal
        targetLessonId={actionLessonId}
        completedUnitIds={props.completedUnitIds}
        activeStartLesson={props.activeStartLesson ?? 1}
        lessonProgress={lessonProgress}
        onClose={() => setActionLessonId(null)}
        onEnterLesson={(lid, setActive) => {
          if (setActive) props.onSelectStartLesson?.(lid);
          onSelectLesson(lid);
        }}
        onLaunchTest={(src, goal, variant) => props.onStartPlacementForLesson?.(src, goal, variant)}
        onLaunchCumulativeTest={props.onStartCumulativePlacement}
      />
    </div>
  );
}
