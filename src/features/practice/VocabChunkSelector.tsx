import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { VocabChunk } from '../../core/vocab/vocab-summary-helpers';

function ChunkDropdownSelect(p: {
  chunks: readonly VocabChunk[];
  chunkIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <button
        type="button"
        disabled={p.chunkIndex === 0}
        onClick={() => p.onSelect(p.chunkIndex - 1)}
        aria-label="Cụm trước"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ux-line)] disabled:opacity-40"
      >
        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <select
        aria-label="Chọn cụm từ vựng"
        value={p.chunkIndex}
        onChange={(e) => p.onSelect(Number(e.target.value))}
        className="min-h-8 min-w-0 flex-1 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 font-bold text-[var(--ux-ink)]"
      >
        {p.chunks.map((c) => (
          <option key={c.chunkIndex} value={c.chunkIndex}>
            Cụm {c.chunkIndex + 1}/{p.chunks.length} ({c.items.length} từ)
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={p.chunkIndex >= p.chunks.length - 1}
        onClick={() => p.onSelect(p.chunkIndex + 1)}
        aria-label="Cụm sau"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ux-line)] disabled:opacity-40"
      >
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * Horizontal pill selector for small chunk lists, falling back to a dropdown for large pools.
 */
export function ChunkSelector({
  chunks,
  chunkIndex,
  onSelect
}: {
  readonly chunks: readonly VocabChunk[];
  readonly chunkIndex: number;
  readonly onSelect: (index: number) => void;
}) {
  if (chunks.length === 0) return null;
  if (chunks.length > 16) {
    return <ChunkDropdownSelect chunks={chunks} chunkIndex={chunkIndex} onSelect={onSelect} />;
  }
  return (
    <div className="scroll-fade-x flex gap-1.5 pr-4">
      {chunks.map((chunk) => (
        <button
          key={chunk.chunkIndex}
          type="button"
          onClick={() => onSelect(chunk.chunkIndex)}
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold ${
            chunkIndex === chunk.chunkIndex
              ? 'bg-[var(--ux-ink)] text-[var(--ux-surface)]'
              : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
          }`}
        >
          Cụm {chunk.chunkIndex + 1} ({chunk.items.length} từ)
        </button>
      ))}
    </div>
  );
}
