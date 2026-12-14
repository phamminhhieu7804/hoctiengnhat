import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import { LESSONS } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';
import { RoadmapLessonGrid } from './RoadmapLessonGrid';
import { RoadmapMilestoneSection } from './RoadmapMilestoneSection';
import { TargetLessonSelectorCard } from './TargetLessonSelectorCard';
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

function computeRoadmapView(props: HomeScreenProps, stageFilter: 'all' | 'stage-1' | 'stage-2') {
  const completedSet = new Set(props.completedUnitIds);
  const effectiveUnlocked = Math.max(
    1,
    props.unlockedUpToLesson ?? 1,
    props.activeStartLesson ?? 1
  );
  const doneLessons = LESSONS.filter(
    (l) => getLessonCompletionSummary(l.id, props.lessonProgress[l.id], completedSet).isComplete
  ).length;
  const filteredLessons = LESSONS.filter((l) =>
    stageFilter === 'stage-1' ? l.id <= 13 : stageFilter === 'stage-2' ? l.id >= 14 : true
  );
  const introDone = ['u-0-kana', 'u-0-mora', 'u-0-pitch'].every((id) => completedSet.has(id));
  return { completedSet, effectiveUnlocked, doneLessons, filteredLessons, introDone };
}

function IntroCard({ introDone, onOpenIntro }: { introDone: boolean; onOpenIntro: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpenIntro}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 text-left hover:border-[var(--ux-accent)]"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ux-accent-soft)] text-sm font-extrabold text-[var(--ux-accent)]">
          0
        </span>
        <div>
          <h2 className="text-sm font-extrabold">Bài 0: Hiragana, Katakana, Mora & Trọng âm</h2>
          <p className="text-xs text-[var(--ux-ink-2)]">
            Trường âm, xúc âm っ, 4 kiểu Pitch Accent & câu lớp học.
          </p>
        </div>
      </div>
      <span
        className={`text-xs font-bold ${introDone ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-accent)]'}`}
      >
        {introDone ? '✓ Đã xong' : 'Học ngay →'}
      </span>
    </button>
  );
}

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
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-xl font-extrabold">Lộ trình Minna N5 • 25 Bài</h1>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Đã đồng bộ {doneCount}/25 bài • Giai đoạn 0, Chặng 1 (1–13), Chặng 2 (14–25) & 52 đề kiểm
          tra.
        </p>
      </div>
      <div className="flex gap-1.5">
        {STAGE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onFilter(f.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold ${filter === f.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)]'}`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function QuickKaiwaCard({ onOpenKaiwa }: { onOpenKaiwa: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpenKaiwa}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] p-4 text-left hover:border-[var(--ux-accent)]"
    >
      <div>
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase text-[var(--ux-accent)]">
          <MessageSquare className="h-3.5 w-3.5" /> Mục riêng • Tách khỏi Pass Bài
        </span>
        <h3 className="mt-0.5 text-sm font-extrabold">Hội thoại Kaiwa & Văn hóa Nhật</h3>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Nghe hội thoại thực tế 25 bài & ghi chú văn hóa Nhật.
        </p>
      </div>
      <span className="shrink-0 rounded-xl bg-[var(--ux-accent)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent-ink)]">
        Mở Kaiwa
      </span>
    </button>
  );
}

export function HomeScreen(props: HomeScreenProps) {
  const { lessonProgress, onOpenIntro, onSelectLesson, onOpenExam, onOpenKaiwa } = props;
  const [stageFilter, setStageFilter] = useState<'all' | 'stage-1' | 'stage-2'>('all');
  const [unlockModalLesson, setUnlockModalLesson] = useState<number | null>(null);
  const view = computeRoadmapView(props, stageFilter);

  return (
    <div className="space-y-5">
      <RoadmapHeader filter={stageFilter} doneCount={view.doneLessons} onFilter={setStageFilter} />
      {props.onSelectStartLesson && props.onStartPlacementForLesson && (
        <TargetLessonSelectorCard
          activeStartLesson={props.activeStartLesson ?? 1}
          unlockedUpToLesson={props.unlockedUpToLesson ?? 1}
          passedLessonTestIds={props.passedLessonTestIds ?? []}
          lessonProgress={lessonProgress}
          onSelectStartLesson={props.onSelectStartLesson}
          onStartPlacementForLesson={props.onStartPlacementForLesson}
          onStartCumulativePlacement={props.onStartCumulativePlacement}
        />
      )}
      <div className="grid gap-3 md:grid-cols-2">
        <IntroCard introDone={view.introDone} onOpenIntro={onOpenIntro} />
        {onOpenKaiwa && <QuickKaiwaCard onOpenKaiwa={onOpenKaiwa} />}
      </div>
      <RoadmapLessonGrid
        lessons={view.filteredLessons}
        lessonProgress={lessonProgress}
        completedSet={view.completedSet}
        effectiveUnlocked={view.effectiveUnlocked}
        onCardClick={(lid) =>
          lid <= view.effectiveUnlocked ? onSelectLesson(lid) : setUnlockModalLesson(lid)
        }
      />
      <RoadmapMilestoneSection completedSet={view.completedSet} onOpenExam={onOpenExam} />
      {props.onStartPlacementForLesson && (
        <UnlockLessonModal
          targetLessonId={unlockModalLesson}
          passedLessonTestIds={props.passedLessonTestIds ?? []}
          lessonProgress={lessonProgress}
          onClose={() => setUnlockModalLesson(null)}
          onLaunchTest={props.onStartPlacementForLesson}
          onLaunchCumulativeTest={props.onStartCumulativePlacement}
        />
      )}
    </div>
  );
}
