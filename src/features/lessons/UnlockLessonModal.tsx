import { Lock, X } from 'lucide-react';
import { PlacementChecklistPanel } from '../../components/PlacementChecklistPanel';
import type { LessonProgress } from '../../types/progress';

interface UnlockLessonModalProps {
  readonly targetLessonId: number | null;
  readonly passedLessonTestIds: readonly number[];
  readonly lessonProgress: Readonly<Record<number, LessonProgress>>;
  readonly onClose: () => void;
  readonly onLaunchTest: (
    sourceLessonId: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
  readonly onLaunchCumulativeTest?: (
    fromLesson: number,
    goalTargetLesson: number,
    variant?: number
  ) => void;
}

function UnlockModalHeader({
  targetLessonId,
  onClose
}: {
  targetLessonId: number;
  onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="space-y-1">
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-amber)]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-amber)]">
          <Lock className="h-3 w-3" /> Bài {targetLessonId} đang khóa
        </span>
        <h3 className="text-base font-extrabold">
          Thi vượt cấp hoặc test từng bài trước đó để mở khóa Bài {targetLessonId}
        </h3>
      </div>
      <button
        type="button"
        aria-label="Đóng hộp thoại mở khóa"
        onClick={onClose}
        className="rounded-lg p-1.5 text-[var(--ux-ink-2)] hover:bg-[var(--ux-surface-2)]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function UnlockLessonModal({
  targetLessonId,
  passedLessonTestIds,
  lessonProgress,
  onClose,
  onLaunchTest,
  onLaunchCumulativeTest
}: UnlockLessonModalProps) {
  if (targetLessonId === null) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-[var(--ux-amber)]/50 bg-[var(--ux-surface)] p-5 shadow-xl space-y-3">
        <UnlockModalHeader targetLessonId={targetLessonId} onClose={onClose} />
        <PlacementChecklistPanel
          targetLesson={targetLessonId}
          passedLessonTestIds={passedLessonTestIds}
          lessonProgress={lessonProgress}
          onLaunchLessonTest={(src, goal, variant) => {
            onClose();
            onLaunchTest(src, goal, variant);
          }}
          onLaunchCumulativeTest={
            onLaunchCumulativeTest
              ? (from, goal, variant) => {
                  onClose();
                  onLaunchCumulativeTest(from, goal, variant);
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
