import type { TrapNote } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';

const SECTION_BREAK_RE =
  /\.\s+(?=(?:Nhóm [I123]|Tính từ|Động từ|Danh từ|Lưu ý|Chú ý|Đặc biệt|Ngoại lệ|Mẹo|Quy tắc|Quá khứ|Phủ định|Khẳng định|Hiện tại|Cách chia|Thể Thông thường|Thể Lịch sự|Riêng |Khác với ))/g;

function splitMainLines(text: string): string[] {
  return text
    .replace(SECTION_BREAK_RE, '.\n')
    .split(/\n+/)
    .flatMap((line) => line.split(/(?=\s•\s)/))
    .map((part) => part.replace(/^•\s*/, '').trim())
    .filter(Boolean);
}

function renderBoldLead(segment: string) {
  const colonIdx = segment.indexOf(':');
  if (colonIdx > 0 && colonIdx <= 44) {
    return (
      <>
        <strong className="text-[var(--ux-ink)]">{segment.slice(0, colonIdx + 1)}</strong>
        {segment.slice(colonIdx + 1)}
      </>
    );
  }
  return segment;
}

function splitFormulaSubItems(clean: string): { head: string; subs: string[] } {
  const semiParts = clean
    .split(/;\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const hasFormula = semiParts.some((p) => p.includes('→') || p.includes(' + '));
  if (semiParts.length < 2 || !hasFormula) return { head: clean, subs: [] };

  const firstColon = semiParts[0].indexOf(':');
  if (firstColon > 0 && firstColon <= 44) {
    const head = semiParts[0].slice(0, firstColon + 1);
    const firstItem = semiParts[0].slice(firstColon + 1).trim();
    const subs = firstItem ? [firstItem, ...semiParts.slice(1)] : semiParts.slice(1);
    return { head, subs };
  }
  return { head: '', subs: semiParts };
}

/**
 * Renders grammar and conjugation explanations as clear bullets and indented formula steps so learners see exact stem rules and examples at a glance.
 */
export function GrammarExplanationBlock({ text }: { readonly text: string }) {
  const lines = splitMainLines(text);
  return (
    <div className="space-y-2 rounded-xl bg-[var(--ux-surface-2)]/75 p-3 text-xs leading-relaxed text-[var(--ux-ink-2)]">
      {lines.map((line, i) => {
        const { head, subs } = splitFormulaSubItems(line);
        return (
          <div key={i} className="space-y-1">
            {head && (
              <p className="flex items-start gap-1.5">
                {(lines.length > 1 || subs.length > 0) && (
                  <span className="font-bold text-[var(--ux-accent)]">•</span>
                )}
                <span>{renderBoldLead(head)}</span>
              </p>
            )}
            {subs.length > 0 && (
              <ul className="space-y-1 pl-4">
                {subs.map((sub, j) => (
                  <li key={j} className="flex items-start gap-1.5">
                    <span className="font-bold text-[var(--ux-ink-3)]">–</span>
                    <span className="font-jp-ui">{renderBoldLead(sub)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Renders one lesson trap warning card with structured detail lines and quick-note shortcut.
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
      <GrammarExplanationBlock text={t.detailVi} />
      {(t.wrongExample || t.rightExample) && (
        <div className="font-jp space-y-1 rounded-xl bg-[var(--ux-surface)] p-2.5">
          {t.wrongExample && <p className="text-[var(--ux-danger)]">✗ {t.wrongExample}</p>}
          {t.rightExample && <p className="text-[var(--ux-mint)]">✓ {t.rightExample}</p>}
        </div>
      )}
    </div>
  );
}
