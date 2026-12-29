import { useState } from 'react';
import { ArrowLeftRight, Headphones, Languages, Shuffle, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { VocabCardDirection, VocabChunk, VocabLessonFilter } from '../../core/vocab/vocab-summary-helpers';
import { ChunkSelector } from './VocabChunkSelector';

const CHUNK_PRESETS = [5, 10, 15, 20] as const;

interface VocabChunkControlsProps {
  readonly minLesson: number;
  readonly maxLesson: number;
  readonly lessonFilter: VocabLessonFilter;
  readonly totalPoolWords: number;
  readonly dueVocabCount: number;
  readonly chunkSize: number;
  readonly chunks: readonly VocabChunk[];
  readonly chunkIndex: number;
  readonly direction: VocabCardDirection;
  readonly showHanViet: boolean;
  readonly shuffled: boolean;
  readonly onStartDueReview: () => void;
  readonly onSelectLesson: (next: VocabLessonFilter) => void;
  readonly onChangeChunkSize: (next: number) => void;
  readonly onSelectChunk: (index: number) => void;
  readonly onChangeDirection: (next: VocabCardDirection) => void;
  readonly onToggleHanViet: () => void;
  readonly onToggleShuffle: () => void;
  readonly onOpenListening?: () => void;
}

function FilterDrawerBody(p: Pick<VocabChunkControlsProps, 'minLesson' | 'maxLesson' | 'lessonFilter' | 'chunkSize' | 'chunks' | 'chunkIndex' | 'onSelectLesson' | 'onChangeChunkSize' | 'onSelectChunk'>) {
  const lessons = Array.from({ length: p.maxLesson - p.minLesson + 1 }, (_, i) => p.minLesson + i);
  return (
    <div className="space-y-2.5 border-t border-[var(--ux-line)] pt-2.5">
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="font-semibold text-[var(--ux-ink-2)]">Cụm:</span>
        {CHUNK_PRESETS.map((preset) => (
          <button key={preset} type="button" onClick={() => p.onChangeChunkSize(preset)} className={`min-h-8 min-w-8 rounded-full px-2 font-bold ${p.chunkSize === preset ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}>{preset}</button>
        ))}
        <input type="number" min={1} max={100} aria-label="Số từ mỗi cụm" value={p.chunkSize} onChange={(e) => p.onChangeChunkSize(Number(e.target.value) || 1)} className="tabular-nums min-h-8 w-12 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2 text-center font-bold" />
      </div>
      <div className="scroll-fade-x flex gap-1.5 pb-0.5 pr-6">
        <button type="button" onClick={() => p.onSelectLesson('all')} className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ${p.lessonFilter === 'all' ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}>Tất cả 25 bài</button>
        {lessons.map((id) => (
          <button key={id} type="button" onClick={() => p.onSelectLesson(id)} className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ${p.lessonFilter === id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}>Bài {id}</button>
        ))}
      </div>
      <ChunkSelector chunks={p.chunks} chunkIndex={p.chunkIndex} onSelect={p.onSelectChunk} />
    </div>
  );
}

/**
 * Compact collapsible toolbar matching Demo 03 minimalism.
 */
export function VocabChunkControls(p: VocabChunkControlsProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const nextDir = p.direction === 'ja-to-vi' ? 'vi-to-ja' : 'ja-to-vi';
  const scopeLabel = p.lessonFilter === 'all' ? '25 bài' : `Bài ${p.lessonFilter}`;
  const pill = (on: boolean) => `inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border px-2.5 text-[11px] font-bold ${on ? 'border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`;
  return (
    <div className="apple-card space-y-2 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-extrabold">{scopeLabel} · Cụm {p.chunkIndex + 1}/{Math.max(1, p.chunks.length)} ({p.totalPoolWords} từ)</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" disabled={p.dueVocabCount === 0} onClick={p.onStartDueReview} className="inline-flex min-h-8 items-center gap-1 rounded-full bg-[var(--ux-accent)] px-2.5 text-[11px] font-bold text-[var(--ux-accent-ink)] disabled:opacity-45">
            <Sparkles className="h-3 w-3" aria-hidden="true" /> SRS ({p.dueVocabCount})
          </button>
          <button type="button" aria-expanded={filterOpen} onClick={() => setFilterOpen((v) => !v)} className={pill(filterOpen)}>
            <SlidersHorizontal className="h-3 w-3" aria-hidden="true" /> Lọc
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => p.onChangeDirection(nextDir)} className={pill(false)}>
          <ArrowLeftRight className="h-3 w-3 text-[var(--ux-accent)]" aria-hidden="true" />
          {p.direction === 'ja-to-vi' ? 'Nhật → Việt' : 'Việt → Nhật'}
        </button>
        <button type="button" aria-pressed={p.showHanViet} onClick={p.onToggleHanViet} className={pill(p.showHanViet)}>
          <Languages className="h-3 w-3" aria-hidden="true" /> Hán Việt: {p.showHanViet ? 'Bật' : 'Tắt'}
        </button>
        <button type="button" aria-pressed={p.shuffled} onClick={p.onToggleShuffle} className={pill(p.shuffled)}>
          <Shuffle className="h-3 w-3" aria-hidden="true" /> {p.shuffled ? 'Đang xáo' : 'Xáo thẻ'}
        </button>
        {p.onOpenListening && (
          <button type="button" onClick={p.onOpenListening} className={pill(true)}>
            <Headphones className="h-3 w-3" aria-hidden="true" /> Nghe & gõ
          </button>
        )}
      </div>
      {filterOpen && <FilterDrawerBody minLesson={p.minLesson} maxLesson={p.maxLesson} lessonFilter={p.lessonFilter} chunkSize={p.chunkSize} chunks={p.chunks} chunkIndex={p.chunkIndex} onSelectLesson={p.onSelectLesson} onChangeChunkSize={p.onChangeChunkSize} onSelectChunk={p.onSelectChunk} />}
    </div>
  );
}
