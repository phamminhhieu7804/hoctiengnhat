import { AlertTriangle, BookOpen } from 'lucide-react';
import { KANJI_LOOKALIKE_TRAPS, KANJI_RADICAL_NOTES } from '../../data/kanji';

function RadicalGridSection() {
  return (
    <section className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 space-y-2.5">
      <h2 className="flex items-center gap-1.5 text-sm font-extrabold">
        <BookOpen className="h-4 w-4 text-[var(--color-brand-primary)]" /> 9 Bộ thủ (部首) & Quy tắc
        nét viết
      </h2>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {KANJI_RADICAL_NOTES.map((r) => (
          <div
            key={r.id}
            className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] p-3 space-y-1 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-jp text-base font-extrabold text-[var(--color-brand-primary)]">
                {r.radical} • {r.hanViet}
              </span>
              <span className="text-[11px] font-bold text-[var(--color-text-secondary)]">
                {r.nameJa}
              </span>
            </div>
            <p className="font-semibold">{r.meaningVi}</p>
            <p className="font-jp text-[var(--color-brand-primary)]">
              Ví dụ: {r.sampleChars.join('・')}
            </p>
            <p className="text-[11px] text-[var(--color-text-secondary)]">{r.tipVi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LookalikeSection() {
  return (
    <section className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2.5">
      <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-amber-800 dark:text-amber-300">
        <AlertTriangle className="h-4 w-4" /> Chữ Hán dễ nhầm lẫn (Bài Tập Chữ Hán)
      </h2>
      <div className="space-y-2">
        {KANJI_LOOKALIKE_TRAPS.map((g) => (
          <div key={g.id} className="rounded-xl bg-[var(--color-bg-surface)] p-3 text-xs space-y-1">
            <p className="font-jp text-sm font-extrabold text-[var(--color-brand-primary)]">
              {g.chars.join(' ・ ')} —{' '}
              <span className="font-sans text-xs font-bold text-[var(--color-text-primary)]">
                {g.trapSummaryVi}
              </span>
            </p>
            <ul className="list-disc pl-4 text-[11px] text-[var(--color-text-secondary)]">
              {g.distinguishTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Displays the 9 core Kanji radicals (部首) and confusing lookalike character pairs from Bài Tập Chữ Hán / Kanji I.
 */
export function KanjiRadicalsPanel() {
  return (
    <div className="space-y-4">
      <RadicalGridSection />
      <LookalikeSection />
    </div>
  );
}
