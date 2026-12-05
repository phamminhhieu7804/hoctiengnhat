import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import { LESSONS, type LessonMeta } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';

interface HomeScreenProps {
  readonly lessonProgress: Readonly<Record<number, LessonProgress>>;
  readonly completedUnitIds: readonly string[];
  readonly onOpenIntro: () => void;
  readonly onSelectLesson: (lessonId: number) => void;
  readonly onOpenExam: (examId: string) => void;
  readonly onOpenKaiwa?: () => void;
}

const STAGE_FILTERS = [
  { id: 'all' as const, label: 'Tất cả (25)' },
  { id: 'stage-1' as const, label: 'Chặng 1 (1–13)' },
  { id: 'stage-2' as const, label: 'Chặng 2 (14–25)' }
];

function MilestoneBannerCard({
  title,
  subtitle,
  badge,
  done,
  onClick
}: {
  title: string;
  subtitle: string;
  badge: string;
  done?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] p-4 text-left hover:border-[var(--ux-accent)]"
    >
      <div>
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase text-[var(--ux-accent)]">
          <Award className="h-3.5 w-3.5" /> {badge}
        </span>
        <h3 className="mt-0.5 text-sm font-extrabold">{title}</h3>
        <p className="text-xs text-[var(--ux-ink-2)]">{subtitle}</p>
      </div>
      <span
        className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold ${
          done
            ? 'bg-[var(--ux-mint)]/20 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
        }`}
      >
        {done ? '✓ Đã đạt' : 'Mở đề'}
      </span>
    </button>
  );
}

interface LessonGridItemProps {
  lesson: LessonMeta;
  prog?: LessonProgress;
  completedSet: ReadonlySet<string>;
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

function LessonGridItem({ lesson, prog, completedSet, onSelect }: LessonGridItemProps) {
  const e1 = prog?.exam1BestScore;
  const e2 = prog?.exam2BestScore;
  const summary = getLessonCompletionSummary(lesson.id, prog, completedSet);
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex flex-col justify-between rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 text-left hover:border-[var(--ux-accent)]"
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface-2)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
            <BookOpen className="h-3 w-3" /> {lesson.title}
          </span>
          {summary.isComplete ? (
            <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" />
          ) : (
            <span className="text-[11px] text-[var(--ux-ink-3)]">{lesson.vocabCount} từ</span>
          )}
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
          <ClipboardCheck className="h-3.5 w-3.5 text-[var(--ux-accent-2)]" /> {e1 ?? '-'}/
          {e2 ?? '-'}
        </span>
        <span className="inline-flex items-center gap-1 text-[var(--ux-accent)]">
          <Sparkles className="h-3 w-3" /> {summary.doneCount}/{summary.totalCount} mục
        </span>
      </div>
    </button>
  );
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

function MilestoneSection({
  completedSet,
  onOpenExam
}: {
  completedSet: ReadonlySet<string>;
  onOpenExam: (id: string) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <MilestoneBannerCard
        badge="Sau Bài 13 • Chặng 1"
        title="Mini Test Chặng 1 (30 Câu)"
        subtitle="Tổng kiểm tra Trợ từ, Tính từ, Lượng từ & Mong muốn."
        done={completedSet.has('u-milestone-c1-exam')}
        onClick={() => onOpenExam('exam-mini-c1')}
      />
      <MilestoneBannerCard
        badge="Sau Bài 25 • Đầu ra N5"
        title="Đề Thi Thử JLPT N5 (40 Câu)"
        subtitle="Đánh giá toàn diện 25 bài: Kanji, Chia 5 thể & Điều kiện."
        done={completedSet.has('u-milestone-n5-exam')}
        onClick={() => onOpenExam('exam-mock-n5')}
      />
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
        <h3 className="mt-0.5 text-sm font-extrabold">Hội thoại Kaiwa & Gia sư AI</h3>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Nghe hội thoại 25 bài, văn hóa Nhật & chat thực hành AI.
        </p>
      </div>
      <span className="shrink-0 rounded-xl bg-[var(--ux-accent)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent-ink)]">
        Mở Kaiwa
      </span>
    </button>
  );
}

export function HomeScreen(props: HomeScreenProps) {
  const { lessonProgress, completedUnitIds, onOpenIntro, onSelectLesson, onOpenExam, onOpenKaiwa } =
    props;
  const [stageFilter, setStageFilter] = useState<'all' | 'stage-1' | 'stage-2'>('all');
  const completedSet = new Set(completedUnitIds);
  const doneLessons = LESSONS.filter(
    (l) => getLessonCompletionSummary(l.id, lessonProgress[l.id], completedSet).isComplete
  ).length;
  const filteredLessons = LESSONS.filter((l) =>
    stageFilter === 'stage-1' ? l.id <= 13 : stageFilter === 'stage-2' ? l.id >= 14 : true
  );
  const introDone = ['u-0-kana', 'u-0-mora', 'u-0-pitch'].every((id) => completedSet.has(id));

  return (
    <div className="space-y-5">
      <RoadmapHeader filter={stageFilter} doneCount={doneLessons} onFilter={setStageFilter} />
      <div className="grid gap-3 md:grid-cols-2">
        <IntroCard introDone={introDone} onOpenIntro={onOpenIntro} />
        {onOpenKaiwa && <QuickKaiwaCard onOpenKaiwa={onOpenKaiwa} />}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLessons.map((l) => (
          <LessonGridItem
            key={l.id}
            lesson={l}
            prog={lessonProgress[l.id]}
            completedSet={completedSet}
            onSelect={() => onSelectLesson(l.id)}
          />
        ))}
      </div>
      <MilestoneSection completedSet={completedSet} onOpenExam={onOpenExam} />
    </div>
  );
}
