import { CheckCircle2, Play } from 'lucide-react';
import type { VocabChunk } from '../../core/session/chunk-builder';

interface ChunkCardProps {
  readonly chunk: VocabChunk;
  readonly passedJaToVi: boolean;
  readonly passedViToJa: boolean;
  readonly onStart: (chunk: VocabChunk) => void;
}

/**
 * Renders one 10-word vocabulary group card inside a lesson detail view.
 */
export function ChunkCard({ chunk, passedJaToVi, passedViToJa, onStart }: ChunkCardProps) {
  const preview = chunk.items
    .slice(0, 3)
    .map((v) => v.kanji ?? v.kana)
    .join(' · ');

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-3.5">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-[var(--color-text-primary)]">{chunk.label}</h4>
          {passedJaToVi && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--color-success-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-success)]">
              <CheckCircle2 className="h-3 w-3" /> N→V
            </span>
          )}
          {passedViToJa && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--color-brand-primary-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-brand-primary)]">
              <CheckCircle2 className="h-3 w-3" /> V→N
            </span>
          )}
        </div>
        <p className="font-jp mt-1 truncate text-xs text-[var(--color-text-secondary)]">
          {preview}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onStart(chunk)}
        className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-xl bg-[var(--color-brand-primary)] px-3.5 text-xs font-bold text-[var(--color-text-on-primary)]"
      >
        <Play className="h-3.5 w-3.5" />
        Học
      </button>
    </div>
  );
}
