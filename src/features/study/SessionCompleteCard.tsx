import { Award, RotateCcw } from 'lucide-react';

interface SessionCompleteCardProps {
  readonly totalCards: number;
  readonly resetCount: number;
  readonly onFinish: () => void;
  readonly onRetryShuffle: () => void;
}

/**
 * Celebrates completing a zero-mistake flashcard deck.
 */
export function SessionCompleteCard({
  totalCards,
  resetCount,
  onFinish,
  onRetryShuffle
}: SessionCompleteCardProps) {
  return (
    <div className="space-y-4 rounded-3xl border border-[var(--color-success)] bg-[var(--color-bg-surface)] p-6 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-success-soft)] text-[var(--color-success)]">
        <Award className="h-8 w-8" />
      </div>
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-[var(--color-text-primary)]">
          Hoàn thành 100% ({totalCards}/{totalCards} từ)
        </h2>
        <p className="text-xs text-[var(--color-text-secondary)]">
          {resetCount === 0
            ? 'Xuất sắc! Bạn đã vượt qua ngay lần đầu tiên không sai từ nào.'
            : `Đã rèn kỹ qua ${resetCount} lần làm lại. Lịch ôn tập SRS đã được cập nhật!`}
        </p>
      </div>

      <div className="space-y-2 pt-2">
        <button
          type="button"
          onClick={onFinish}
          className="min-h-12 w-full rounded-xl bg-[var(--color-brand-primary)] text-sm font-bold text-[var(--color-text-on-primary)]"
        >
          Quay lại bài học
        </button>
        <button
          type="button"
          onClick={onRetryShuffle}
          className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border-default)] text-xs font-bold text-[var(--color-text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Xáo trộn & luyện lại thêm lần nữa
        </button>
      </div>
    </div>
  );
}
