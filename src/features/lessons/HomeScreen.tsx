import { AlertTriangle, Moon, RotateCcw, Sun } from 'lucide-react';
import { ProgressBar } from '../../components/ProgressBar';
import { calculateLessonMastery } from '../../core/srs/mastery-calculator';
import { isVocabDueForReview } from '../../core/srs/srs-scheduler';
import { LESSONS } from '../../data/lessons';
import { getSentencesByLesson } from '../../data/sentences';
import { ALL_VOCAB, getVocabByLesson } from '../../data/vocab';
import type { StudyDatabaseState } from '../../types/progress';
import { LessonCard } from './LessonCard';

interface HomeScreenProps {
  readonly db: StudyDatabaseState;
  readonly onOpenLesson: (lessonId: number) => void;
  readonly onStartDueReview: () => void;
  readonly onStartMistakesReview: () => void;
  readonly onToggleTheme: () => void;
}

function HomeHeader({
  mastered,
  total,
  pct,
  isDark,
  onToggleTheme
}: {
  mastered: number;
  total: number;
  pct: number;
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 className="text-xl font-extrabold text-[var(--color-text-primary)]">
          Minna N5 • 13 Bài
        </h1>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Nhớ sâu {mastered}/{total} từ vựng ({pct}%)
        </p>
      </div>
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Đổi giao diện Sáng/Tối"
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]"
      >
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>
    </header>
  );
}

function SrsReviewBanner({
  dueCount,
  mistakeCount,
  onStartDueReview,
  onStartMistakesReview
}: {
  dueCount: number;
  mistakeCount: number;
  onStartDueReview: () => void;
  onStartMistakesReview: () => void;
}) {
  return (
    <section className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-brand-primary)]">
            Lịch ôn tập nhớ lâu (SRS)
          </p>
          <p className="mt-0.5 text-sm font-semibold">
            {dueCount > 0 ? `Có ${dueCount} từ đến hạn ôn hôm nay` : 'Hôm nay chưa có từ đến hạn'}
          </p>
        </div>
        {dueCount > 0 && (
          <button
            type="button"
            onClick={onStartDueReview}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--color-brand-primary)] px-3.5 text-xs font-bold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Ôn ngay
          </button>
        )}
      </div>
      {mistakeCount > 0 && (
        <button
          type="button"
          onClick={onStartMistakesReview}
          className="mt-3 flex min-h-10 w-full items-center justify-between rounded-xl bg-[var(--color-danger-soft)] px-3 text-xs font-semibold text-[var(--color-danger)]"
        >
          <span className="inline-flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4" /> Sổ tay từ hay sai ({mistakeCount} từ)
          </span>
          <span>Ôn lại ngay →</span>
        </button>
      )}
    </section>
  );
}

function LessonListSection({
  db,
  onOpenLesson
}: {
  db: StudyDatabaseState;
  onOpenLesson: (id: number) => void;
}) {
  return (
    <section aria-label="Danh sách 13 bài học" className="space-y-2.5">
      <h2 className="text-sm font-bold">Lộ trình 13 bài học</h2>
      {LESSONS.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
          onOpen={onOpenLesson}
          summary={calculateLessonMastery(
            lesson.id,
            getVocabByLesson(lesson.id),
            db.vocabProgress,
            db.lessonProgress[lesson.id],
            getSentencesByLesson(lesson.id).length
          )}
        />
      ))}
    </section>
  );
}

/**
 * Main mobile Home screen displaying SRS due reviews and the 13-lesson Minna N5 roadmap.
 */
export function HomeScreen({
  db,
  onOpenLesson,
  onStartDueReview,
  onStartMistakesReview,
  onToggleTheme
}: HomeScreenProps) {
  const now = Date.now();
  const dueCount = ALL_VOCAB.filter((v) => isVocabDueForReview(db.vocabProgress[v.id], now)).length;
  const mistakeCount = ALL_VOCAB.filter(
    (v) => (db.vocabProgress[v.id]?.mistakeCount ?? 0) > 0
  ).length;
  const mastered = ALL_VOCAB.filter((v) => (db.vocabProgress[v.id]?.srsLevel ?? 0) >= 2).length;
  const totalPct = Math.round((mastered / ALL_VOCAB.length) * 100);

  return (
    <div className="space-y-4">
      <HomeHeader
        mastered={mastered}
        total={ALL_VOCAB.length}
        pct={totalPct}
        isDark={db.settings.theme === 'dark'}
        onToggleTheme={onToggleTheme}
      />
      <ProgressBar percent={totalPct} heightClass="h-2.5" />
      <SrsReviewBanner
        dueCount={dueCount}
        mistakeCount={mistakeCount}
        onStartDueReview={onStartDueReview}
        onStartMistakesReview={onStartMistakesReview}
      />
      <LessonListSection db={db} onOpenLesson={onOpenLesson} />
    </div>
  );
}
