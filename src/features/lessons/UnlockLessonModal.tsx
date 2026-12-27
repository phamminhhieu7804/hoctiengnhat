import { Lock, X } from 'lucide-react';
import { BottomSheetModal } from '../../components/BottomSheetModal';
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
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-amber-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ux-amber)]">
          <Lock className="h-3 w-3" aria-hidden="true" /> Bài {targetLessonId} đang khóa
        </span>
        <h3 className="text-base font-extrabold leading-snug">
          Thi vượt cấp hoặc test từng bài trước đó để mở khóa Bài {targetLessonId}
        </h3>
      </div>
      <button
        type="button"
        aria-label="Đóng hộp thoại mở khóa"
        onClick={onClose}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)] hover:text-[var(--ux-ink)]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * Apple bottom sheet / modal presenting cumulative jump and per-lesson unlock tests.
 */
export function UnlockLessonModal({
  targetLessonId,
  passedLessonTestIds,
  lessonProgress,
  onClose,
  onLaunchTest,
  onLaunchCumulativeTest
}: UnlockLessonModalProps) {
  return (
    <BottomSheetModal
      open={targetLessonId !== null}
      onClose={onClose}
      ariaLabel={`Mở khóa Bài ${targetLessonId ?? ''}`}
    >
      {targetLessonId !== null && (
        <div className="space-y-3">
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
      )}
    </BottomSheetModal>
  );
}
