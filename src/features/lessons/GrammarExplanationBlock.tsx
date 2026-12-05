import type { TrapNote } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';

/**
 * Renders grammar explanations line-by-line with bullet markers and bolded lead labels for easy scanning.
 */
export function GrammarExplanationBlock({ text }: { readonly text: string }) {
  const lines = text.split(/\n+/).flatMap((line) =>
    line
      .split(/(?=\s•\s)/)
      .map((part) => part.trim())
      .filter(Boolean)
  );

  return (
    <div className="space-y-1.5 rounded-xl bg-[var(--ux-surface-2)]/70 p-3 text-xs leading-relaxed text-[var(--ux-ink-2)]">
      {lines.map((line, i) => {
        const clean = line.replace(/^•\s*/, '');
        const colonIdx = clean.indexOf(':');
        const hasLead = colonIdx > 0 && colonIdx < 32 && line.startsWith('•');
        return (
          <p key={i} className="flex items-start gap-1.5">
            {lines.length > 1 && <span className="font-bold text-[var(--ux-accent)]">•</span>}
            <span>
              {hasLead ? (
                <>
                  <strong className="text-[var(--ux-ink)]">{clean.slice(0, colonIdx + 1)}</strong>
                  {clean.slice(colonIdx + 1)}
                </>
              ) : (
                clean
              )}
            </span>
          </p>
        );
      })}
    </div>
  );
}

/**
 * Renders one lesson trap warning card with quick-note shortcut.
 */
export function TrapNoteCard({
  t,
  lessonId,
  onQuickNote
}: {
  readonly t: TrapNote;
  readonly lessonId: number;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2 text-xs">
      <div className="flex items-center justify-between gap-2">
        <strong className="text-amber-700 dark:text-amber-300">{t.title}</strong>
        <button
          type="button"
          onClick={() =>
            onQuickNote({
              anchorType: 'grammar',
              anchorId: t.id,
              lessonId,
              defaultTitle: `Bẫy: ${t.title}`
            })
          }
          className="rounded-lg bg-[var(--ux-surface)] px-2 py-1 text-[11px] font-bold"
        >
          + Lưu sổ tay
        </button>
      </div>
      <p className="leading-relaxed">{t.detailVi}</p>
      {(t.wrongExample || t.rightExample) && (
        <div className="font-jp space-y-1 rounded-xl bg-[var(--ux-surface)] p-2.5">
          {t.wrongExample && <p className="text-[var(--ux-danger)]">✗ {t.wrongExample}</p>}
          {t.rightExample && <p className="text-[var(--ux-mint)]">✓ {t.rightExample}</p>}
        </div>
      )}
    </div>
  );
}
