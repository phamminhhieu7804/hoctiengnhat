import { CheckCircle2, RotateCcw, Sparkles, Turtle, Volume2, XCircle } from 'lucide-react';
import type { VocabChunk } from '../../core/session/chunk-builder';
import { getVocabHanVietBreakdown } from '../../core/vocab/vocab-context';
import type { VocabItem } from '../../types/vocab';

export function ListeningScopeChips({
  totalCount,
  chunks,
  selectedChunk,
  onSelect
}: {
  totalCount: number;
  chunks: readonly VocabChunk[];
  selectedChunk: number | 'all';
  onSelect: (next: number | 'all') => void;
}) {
  const cls = (active: boolean) =>
    `min-h-9 shrink-0 whitespace-nowrap rounded-full px-3 text-xs font-bold transition ${
      active
        ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
        : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
    }`;
  return (
    <div className="scroll-fade-x flex gap-1.5 pb-0.5 pr-4" role="tablist" aria-label="Phạm vi từ vựng">
      <button type="button" role="tab" aria-selected={selectedChunk === 'all'} onClick={() => onSelect('all')} className={cls(selectedChunk === 'all')}>
        Cả bài ({totalCount})
      </button>
      {chunks.map((c) => (
        <button key={c.chunkIndex} type="button" role="tab" aria-selected={selectedChunk === c.chunkIndex} onClick={() => onSelect(c.chunkIndex)} className={cls(selectedChunk === c.chunkIndex)}>
          Nhóm {c.chunkIndex + 1} ({c.items.length})
        </button>
      ))}
    </div>
  );
}

export function ListeningAudioPad({ speaking, supported, hasJapaneseVoice, showHint, meaningVi, onPlayNormal, onPlaySlow, onToggleHint }: { speaking: boolean; supported: boolean; hasJapaneseVoice: boolean | null; showHint: boolean; meaningVi: string; onPlayNormal: () => void; onPlaySlow: () => void; onToggleHint: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center">
      <button type="button" disabled={!supported} onClick={onPlayNormal} aria-label="Nghe từ vựng" className={`flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full bg-[var(--ux-accent)] text-[var(--ux-accent-ink)] shadow-lg transition active:scale-95 disabled:opacity-45 ${speaking ? 'ring-4 ring-[var(--ux-accent)]/35' : ''}`}>
        <Volume2 className="h-9 w-9" aria-hidden="true" />
        <span className="text-[11px] font-extrabold">Nghe 1.0×</span>
      </button>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" disabled={!supported} onClick={onPlaySlow} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold text-[var(--ux-ink)] disabled:opacity-45">
          <Turtle className="h-3.5 w-3.5 text-[var(--ux-accent)]" aria-hidden="true" /> Nghe chậm 0.7×
        </button>
        <button type="button" onClick={onToggleHint} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold text-[var(--ux-ink-2)]">
          {showHint ? 'Ẩn gợi ý nghĩa' : 'Gợi ý nghĩa Việt'}
        </button>
      </div>
      {showHint && <p className="rounded-xl bg-[var(--ux-surface-2)] px-3.5 py-2 text-xs font-bold text-[var(--ux-ink-2)]">Nghĩa: <span className="text-[var(--ux-ink)]">{meaningVi}</span></p>}
      {!supported && <p className="text-xs font-semibold text-[var(--ux-danger)]">Trình duyệt này chưa hỗ trợ đọc âm thanh TTS.</p>}
      {supported && hasJapaneseVoice === false && <p className="rounded-xl bg-[var(--ux-amber-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ux-amber)]">Thiết bị chưa cài giọng đọc tiếng Nhật (ja-JP). Hãy mở bằng Chrome/Safari có gói giọng Nhật hoặc bấm &ldquo;Gợi ý nghĩa Việt&rdquo;.</p>}
    </div>
  );
}

export function ListeningResultCard({ vocab, status, isLast, onPlayAgain, onRetryWord, onNext }: { vocab: VocabItem; status: 'correct' | 'wrong' | 'revealed'; isLast: boolean; onPlayAgain: () => void; onRetryWord: () => void; onNext: () => void }) {
  const ok = status === 'correct';
  const hv = getVocabHanVietBreakdown(vocab.kanji);
  const tone = ok ? 'border-[var(--ux-mint)]/35 bg-[var(--ux-mint)]/10 text-[var(--ux-mint)]' : 'border-[var(--ux-danger)]/30 bg-[var(--ux-danger)]/10 text-[var(--ux-danger)]';
  return (
    <div className="space-y-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-4">
      <p className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${tone}`}>
        {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        {ok ? 'Chính xác!' : status === 'revealed' ? 'Đáp án đúng' : 'Chưa đúng — xem lại nhé'}
      </p>
      <div className="space-y-1 text-center">
        {vocab.kanji && <p className="font-jp text-3xl font-extrabold text-[var(--ux-ink)]">{vocab.kanji}</p>}
        <p className="font-jp text-xl font-bold text-[var(--ux-accent)]">{vocab.kana}</p>
        {hv && <p className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--ux-accent)]"><Sparkles className="h-3 w-3" aria-hidden="true" /> {hv.full}</p>}
        <p className="pt-1 text-sm font-bold text-[var(--ux-ink)]">{vocab.meaningVi}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onPlayAgain} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold"><Volume2 className="h-3.5 w-3.5 text-[var(--ux-accent)]" /> Nghe lại</button>
        {!ok && <button type="button" onClick={onRetryWord} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold"><RotateCcw className="h-3.5 w-3.5" /> Gõ lại</button>}
        <button type="button" onClick={onNext} className="min-h-10 flex-[1.4] rounded-xl bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]">{isLast ? 'Xem kết quả' : 'Câu tiếp →'}</button>
      </div>
    </div>
  );
}

export function ListeningSummaryCard({
  correctCount,
  totalCount,
  wrongItems,
  onRetryWrong,
  onRestartAll,
  onClose
}: {
  correctCount: number;
  totalCount: number;
  wrongItems: readonly VocabItem[];
  onRetryWrong: () => void;
  onRestartAll: () => void;
  onClose: () => void;
}) {
  const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  return (
    <div className="apple-card space-y-4 p-5 text-center">
      <div className="space-y-1">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">Hoàn thành lượt nghe</p>
        <p className="tabular-nums text-4xl font-extrabold text-[var(--ux-ink)]">{correctCount}/{totalCount}</p>
        <p className="text-xs font-semibold text-[var(--ux-ink-2)]">Độ chính xác: {pct}%</p>
      </div>
      {wrongItems.length > 0 && (
        <div className="space-y-1.5 rounded-2xl bg-[var(--ux-surface-2)] p-3 text-left">
          <p className="text-[11px] font-extrabold text-[var(--ux-danger)]">Từ cần nghe lại ({wrongItems.length}):</p>
          {wrongItems.map((v) => (
            <div key={v.id} className="flex items-center justify-between gap-2 text-xs">
              <span className="font-jp font-bold">{v.kanji ? `${v.kanji} (${v.kana})` : v.kana}</span>
              <span className="truncate text-[var(--ux-ink-2)]">{v.meaningVi}</span>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2">
        {wrongItems.length > 0 && (
          <button type="button" onClick={onRetryWrong} className="min-h-11 rounded-2xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)]">
            Nghe lại {wrongItems.length} từ sai
          </button>
        )}
        <button type="button" onClick={onRestartAll} className="min-h-11 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-xs font-bold">
          Xáo & luyện lại lượt mới
        </button>
        <button type="button" onClick={onClose} className="min-h-10 text-xs font-bold text-[var(--ux-ink-2)]">
          Quay về bài học
        </button>
      </div>
    </div>
  );
}
