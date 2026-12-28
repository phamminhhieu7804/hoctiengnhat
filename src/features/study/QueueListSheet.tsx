import { X } from 'lucide-react';
import { BottomSheetModal } from '../../components/BottomSheetModal';
import type { SessionCard } from '../../types/session';

function QueueCardRow({ c, idx, active, onPick }: { c: SessionCard; idx: number; active: boolean; onPick: () => void }) {
  const cls = active ? 'bg-[var(--ux-accent-soft)] font-bold text-[var(--ux-accent)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink)]';
  return (
    <button type="button" onClick={onPick} className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs ${cls}`}>
      <span className="font-jp truncate">{idx + 1}. {c.vocab.kanji ?? c.vocab.kana} ({c.vocab.kana})</span>
      <span className="ml-2 shrink-0 truncate text-[11px] text-[var(--ux-ink-2)]">{c.vocab.meaningVi}</span>
    </button>
  );
}

/**
 * Bottom sheet displaying all cards in the active flashcard session for quick jumping.
 */
export function QueueListSheet({ open, queue, currentIndex, onJump, onClose }: { open: boolean; queue: readonly SessionCard[]; currentIndex: number; onJump: (idx: number) => void; onClose: () => void }) {
  return (
    <BottomSheetModal open={open} onClose={onClose} ariaLabel="Danh sách thẻ trong phiên">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold">Danh sách thẻ ({queue.length})</h3>
          <button type="button" aria-label="Đóng danh sách thẻ" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ux-surface-2)]"><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
        <div className="max-h-[55dvh] space-y-1.5 overflow-y-auto pr-1">
          {queue.map((c, idx) => <QueueCardRow key={`${c.vocab.id}-${idx}`} c={c} idx={idx} active={idx === currentIndex} onPick={() => { onJump(idx); onClose(); }} />)}
        </div>
      </div>
    </BottomSheetModal>
  );
}
