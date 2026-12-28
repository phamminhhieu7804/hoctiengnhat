import { X } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { BottomSheetModal } from '../../components/BottomSheetModal';
import type { VocabItem } from '../../types/vocab';

/**
 * Bottom sheet listing all vocabulary items in a lesson for quick preview and audio playback.
 */
export function VocabListSheet({
  open,
  lessonId,
  vocab,
  showKanji,
  showFurigana,
  onClose
}: {
  open: boolean;
  lessonId: number;
  vocab: readonly VocabItem[];
  showKanji: boolean;
  showFurigana: boolean;
  onClose: () => void;
}) {
  return (
    <BottomSheetModal open={open} onClose={onClose} ariaLabel={`Danh sách từ vựng Bài ${lessonId}`}>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ux-accent)]">
              Bài {lessonId} · {vocab.length} từ
            </p>
            <h3 className="text-base font-extrabold">Toàn bộ Từ vựng Bài {lessonId}</h3>
          </div>
          <button type="button" aria-label="Đóng danh sách từ" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[60dvh] space-y-1.5 overflow-y-auto pr-1">
          {vocab.map((item, idx) => (
            <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-xs">
              <div className="min-w-0">
                <p className="font-jp font-bold">
                  <span className="mr-1.5 text-[var(--ux-ink-3)]">{idx + 1}.</span>
                  {showKanji && item.kanji ? item.kanji : item.kana}
                  {showFurigana && item.kanji && <span className="ml-1 font-normal text-[var(--ux-ink-2)]">({item.kana})</span>}
                </p>
                <p className="text-[var(--ux-ink-2)]">{item.meaningVi}</p>
              </div>
              <AudioButton text={item.kana} size="sm" label="" />
            </div>
          ))}
        </div>
      </div>
    </BottomSheetModal>
  );
}
