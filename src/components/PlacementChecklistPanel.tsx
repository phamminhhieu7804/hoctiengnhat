import { useMemo, useState } from 'react';
import { CheckCircle2, Play, Shuffle } from 'lucide-react';
import {
  buildLessonPlacementExam,
  getPlacementChecklist,
  type PlacementChecklistSummary
} from '../core/exam/jlpt-placement-builder';
import type { LessonProgress } from '../types/progress';

interface PlacementChecklistPanelProps {
  readonly targetLesson: number;
  readonly passedLessonTestIds: readonly number[];
  readonly lessonProgress: Readonly<Record<number, LessonProgress>>;
  readonly onLaunchLessonTest: (
    sourceLessonId: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
}

function ChecklistPills({
  summary,
  onLaunch
}: {
  summary: PlacementChecklistSummary;
  onLaunch: (lessonId: number) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {summary.items.map((item) => (
        <button
          key={item.lessonId}
          type="button"
          onClick={() => onLaunch(item.lessonId)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
            item.passed
              ? 'border-[var(--ux-mint)]/50 bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
              : item.lessonId === summary.nextLessonId
                ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
                : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)] hover:border-[var(--ux-accent)]'
          }`}
        >
          {item.passed && <CheckCircle2 className="h-3 w-3" />}
          Bài {item.lessonId}
        </button>
      ))}
    </div>
  );
}

function ChecklistActionControls({
  nextPaper,
  targetLesson,
  variant,
  onChangeVariant,
  onLaunch
}: {
  nextPaper: { lessonId: number; questions: readonly unknown[] };
  targetLesson: number;
  variant: number;
  onChangeVariant: (next: number) => void;
  onLaunch: (lid: number, goal: number, v: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <select
        aria-label="Chọn mã đề kiểm tra bài"
        value={variant % 5}
        onChange={(e) => onChangeVariant(Number(e.target.value))}
        className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-2 text-xs font-bold"
      >
        {[0, 1, 2, 3, 4].map((v) => (
          <option key={v} value={v}>
            Mã đề #{v + 1}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={() => onChangeVariant(variant + 1)}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-2 text-xs font-bold hover:border-[var(--ux-accent)]"
      >
        <Shuffle className="h-3.5 w-3.5" /> Xáo đề
      </button>
      <button
        type="button"
        onClick={() => onLaunch(nextPaper.lessonId, targetLesson, variant)}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-amber)] px-4 py-2 text-xs font-extrabold text-slate-950"
      >
        <Play className="h-3.5 w-3.5" />
        Làm Test Bài {nextPaper.lessonId} ({nextPaper.questions.length} câu)
      </button>
    </div>
  );
}

export function PlacementChecklistPanel(props: PlacementChecklistPanelProps) {
  const { targetLesson, passedLessonTestIds, lessonProgress, onLaunchLessonTest } = props;
  const [variant, setVariant] = useState(0);
  const summary = useMemo(
    () => getPlacementChecklist(passedLessonTestIds, lessonProgress, targetLesson),
    [passedLessonTestIds, lessonProgress, targetLesson]
  );
  const nextPaper = useMemo(
    () =>
      summary.nextLessonId
        ? buildLessonPlacementExam(summary.nextLessonId, targetLesson, variant)
        : null,
    [summary.nextLessonId, targetLesson, variant]
  );

  if (summary.allPassed || !nextPaper) return null;

  return (
    <div className="mt-3 space-y-2.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-extrabold">
          Mở khóa Bài {targetLesson}: Hoàn thành từng bài Bài 1 → Bài {targetLesson - 1}
        </span>
        <span className="font-bold text-[var(--ux-accent)]">
          Đã đạt {summary.passedCount}/{summary.totalRequired} bài
        </span>
      </div>
      <ChecklistPills
        summary={summary}
        onLaunch={(lid) => onLaunchLessonTest(lid, targetLesson, variant)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="text-[11px] text-[var(--ux-ink-2)]">
          Bài tiếp theo: <b>Bài {nextPaper.lessonId}</b> ({nextPaper.questions.length} câu: Full Từ
          vựng + Kanji Mondai 1–2 + Ngữ pháp • {nextPaper.timeLimitMinutes} phút)
        </p>
        <ChecklistActionControls
          nextPaper={nextPaper}
          targetLesson={targetLesson}
          variant={variant}
          onChangeVariant={setVariant}
          onLaunch={onLaunchLessonTest}
        />
      </div>
    </div>
  );
}
