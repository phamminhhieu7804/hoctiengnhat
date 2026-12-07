import { AudioButton } from '../../components/AudioButton';
import { extractKanjiHanViet } from '../../core/vocab/vocab-summary-helpers';
import type { VocabItem } from '../../types/vocab';

interface VocabChunkWordListProps {
  readonly items: readonly VocabItem[];
  readonly showHanViet: boolean;
  readonly lookupHanViet: (char: string) => string | undefined;
  readonly activeIndex: number;
  readonly onPickCard: (idx: number) => void;
}

/**
 * Compact 2-column reference list of all vocabulary items inside the active chunk.
 */
export function VocabChunkWordList(props: VocabChunkWordListProps) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-2">
      {props.items.map((item, idx) => {
        const hv = props.showHanViet ? extractKanjiHanViet(item.kanji, props.lookupHanViet) : [];
        const isActive = idx === props.activeIndex;
        return (
          <div
            key={item.id}
            className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-xs ${isActive ? 'border-[var(--ux-accent)] bg-[var(--ux-accent)]/8' : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)]/40'}`}
          >
            <button
              type="button"
              onClick={() => props.onPickCard(idx)}
              className="min-w-0 flex-1 text-left"
            >
              <p className="font-jp truncate font-bold text-[var(--ux-ink)]">
                {props.showHanViet && item.kanji ? `${item.kanji} · ${item.kana}` : item.kana}
              </p>
              <p className="truncate text-[var(--ux-ink-2)]">
                {item.meaningVi}
                {hv.length > 0 ? ` (${hv.map((p) => p.hanViet).join('·')})` : ''}
              </p>
            </button>
            <AudioButton text={item.kana} size="sm" label="" />
          </div>
        );
      })}
    </div>
  );
}
