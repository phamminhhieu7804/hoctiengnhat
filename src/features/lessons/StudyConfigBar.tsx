import { Eye, List, Shuffle } from 'lucide-react';
import type { StudyDirection } from '../../types/vocab';

interface StudyConfigBarProps {
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly vocabCount?: number;
  readonly onChangeDirection: (dir: StudyDirection) => void;
  readonly onToggleShuffle: () => void;
  readonly onToggleKanji: () => void;
  readonly onOpenList?: () => void;
}

const DIRECTIONS: readonly { id: StudyDirection; label: string }[] = [
  { id: 'ja-to-vi', label: 'Nhật→Việt' },
  { id: 'vi-to-ja', label: 'Việt→Nhật' },
  { id: 'mixed', label: 'Trộn 2 chiều' }
];

function ConfigPills({
  shuffle,
  showKanji,
  vocabCount,
  onToggleShuffle,
  onToggleKanji,
  onOpenList
}: Omit<StudyConfigBarProps, 'direction' | 'onChangeDirection'>) {
  const pillCls = (on: boolean) =>
    `flex min-h-9 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[11px] font-bold transition ${
      on
        ? 'border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
        : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
    }`;
  return (
    <div className="flex gap-1.5">
      <button type="button" onClick={onToggleShuffle} className={pillCls(shuffle)}>
        <Shuffle className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Xáo: {shuffle ? 'BẬT' : 'TẮT'}</span>
      </button>
      <button type="button" onClick={onToggleKanji} className={pillCls(showKanji)}>
        <Eye className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Kanji: {showKanji ? 'BẬT' : 'TẮT'}</span>
      </button>
      {onOpenList && (
        <button type="button" onClick={onOpenList} className={pillCls(false)}>
          <List className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>DS {vocabCount ?? ''} từ</span>
        </button>
      )}
    </div>
  );
}

/**
 * Compact single-card toolbar for study direction, shuffle, Kanji visibility, and word list sheet.
 */
export function StudyConfigBar(props: StudyConfigBarProps) {
  return (
    <div className="apple-card space-y-2 p-2.5">
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--ux-surface-3)] p-1">
        {DIRECTIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => props.onChangeDirection(d.id)}
            className={`min-h-8 whitespace-nowrap rounded-lg px-2 text-[11px] font-bold transition ${
              props.direction === d.id
                ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)] shadow-xs'
                : 'text-[var(--ux-ink-2)]'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>
      <ConfigPills
        shuffle={props.shuffle}
        showKanji={props.showKanji}
        vocabCount={props.vocabCount}
        onToggleShuffle={props.onToggleShuffle}
        onToggleKanji={props.onToggleKanji}
        onOpenList={props.onOpenList}
      />
    </div>
  );
}
