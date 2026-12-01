import { Eye, Shuffle } from 'lucide-react';
import type { StudyDirection } from '../../types/vocab';

interface StudyConfigBarProps {
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly onChangeDirection: (dir: StudyDirection) => void;
  readonly onToggleShuffle: () => void;
  readonly onToggleKanji: () => void;
}

const DIRECTIONS: readonly { id: StudyDirection; label: string }[] = [
  { id: 'ja-to-vi', label: 'Nhật → Việt' },
  { id: 'vi-to-ja', label: 'Việt → Nhật' },
  { id: 'mixed', label: 'Trộn 2 chiều' }
];

function DirectionTabs({
  direction,
  onChange
}: {
  direction: StudyDirection;
  onChange: (dir: StudyDirection) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--color-bg-subtle)] p-1">
      {DIRECTIONS.map((d) => (
        <button
          key={d.id}
          type="button"
          onClick={() => onChange(d.id)}
          className={`min-h-9 rounded-lg px-2 text-xs font-bold transition ${
            direction === d.id
              ? 'bg-[var(--color-brand-primary)] text-[var(--color-text-on-primary)] shadow-xs'
              : 'text-[var(--color-text-secondary)]'
          }`}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Controls study direction, word shuffling, and default Kanji visibility for a lesson.
 */
export function StudyConfigBar({
  direction,
  shuffle,
  showKanji,
  onChangeDirection,
  onToggleShuffle,
  onToggleKanji
}: StudyConfigBarProps) {
  return (
    <div className="space-y-2.5 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-3.5">
      <DirectionTabs direction={direction} onChange={onChangeDirection} />
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onToggleShuffle}
          className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold ${
            shuffle
              ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary-soft)] text-[var(--color-brand-primary)]'
              : 'border-[var(--color-border-default)] text-[var(--color-text-secondary)]'
          }`}
        >
          <Shuffle className="h-3.5 w-3.5" /> Xáo từ: {shuffle ? 'BẬT' : 'TẮT'}
        </button>
        <button
          type="button"
          onClick={onToggleKanji}
          className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold ${
            showKanji
              ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary-soft)] text-[var(--color-brand-primary)]'
              : 'border-[var(--color-border-default)] text-[var(--color-text-secondary)]'
          }`}
        >
          <Eye className="h-3.5 w-3.5" /> Chữ Hán: {showKanji ? 'BẬT' : 'TẮT'}
        </button>
      </div>
    </div>
  );
}
