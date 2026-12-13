import { AudioButton } from '../../components/AudioButton';
import type { GrammarExample } from '../../types/curriculum';

function ExampleRow({
  ex,
  index,
  showFurigana
}: {
  ex: GrammarExample;
  index: number;
  showFurigana: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] p-3">
      <div className="flex gap-2">
        <span className="mt-0.5 text-[11px] font-extrabold text-[var(--ux-ink-3)]">
          {index + 1}.
        </span>
        <div>
          <p className="font-jp text-xs font-bold">{ex.ja}</p>
          {showFurigana && ex.kana && (
            <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{ex.kana}</p>
          )}
          <p className="mt-0.5 text-xs text-[var(--ux-ink-2)]">{ex.vi}</p>
        </div>
      </div>
      <AudioButton text={ex.kana ?? ex.ja} size="sm" label="" />
    </div>
  );
}

/** Renders the Japanese/Vietnamese example sentences attached to a GrammarPoint card. */
export function GrammarExampleList({
  gpId,
  examples,
  showFurigana
}: {
  readonly gpId: string;
  readonly examples: readonly GrammarExample[];
  readonly showFurigana: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-bold text-[var(--ux-ink-3)]">
        Ví dụ làm quen ({examples.length} câu mẫu):
      </p>
      {examples.map((ex, exIdx) => (
        <ExampleRow key={`${gpId}-${exIdx}`} ex={ex} index={exIdx} showFurigana={showFurigana} />
      ))}
    </div>
  );
}
