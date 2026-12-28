import { Check, Play } from 'lucide-react';
import type { VocabChunk } from '../../core/session/chunk-builder';

interface ChunkCardProps {
  readonly chunk: VocabChunk;
  readonly passedJaToVi: boolean;
  readonly passedViToJa: boolean;
  readonly onStart: (chunk: VocabChunk) => void;
}

/**
 * Compact 10-word vocabulary group card with dual N→V / V→N mastery pills.
 */
export function ChunkCard({ chunk, passedJaToVi, passedViToJa, onStart }: ChunkCardProps) {
  const preview = chunk.items
    .slice(0, 3)
    .map((v) => v.kanji ?? v.kana)
    .join(' · ');
  const bothDone = passedJaToVi && passedViToJa;
  const pipCls = (on: boolean) =>
    `inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
      on
        ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
        : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-3)]'
    }`;

  return (
    <div className="apple-card flex items-center justify-between gap-3 px-3.5 py-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <h4 className="text-sm font-bold text-[var(--ux-ink)]">{chunk.label}</h4>
          <span className={pipCls(passedJaToVi)}>
            N→V{passedJaToVi && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
          </span>
          <span className={pipCls(passedViToJa)}>
            V→N{passedViToJa && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
          </span>
        </div>
        <p className="font-jp mt-1 truncate text-xs text-[var(--ux-ink-2)]">{preview}</p>
      </div>

      <button
        type="button"
        onClick={() => onStart(chunk)}
        className={`inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full px-3.5 text-xs font-bold transition active:scale-95 ${
          bothDone
            ? 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
        }`}
      >
        {!bothDone && <Play className="h-3 w-3" aria-hidden="true" />}
        {bothDone ? 'Ôn lại' : 'Học'}
      </button>
    </div>
  );
}
