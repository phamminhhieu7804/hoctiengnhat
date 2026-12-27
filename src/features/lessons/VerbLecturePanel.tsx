import { useState } from 'react';
import { BookOpenCheck, ChevronDown, ChevronUp } from 'lucide-react';
import {
  TYPING_FORM_LECTURES,
  type TypingVerbForm
} from '../../core/conjugation/verb-typing-engine';

/** Collapsible group I/II/III conjugation rule summary for the selected verb form. */
export function LecturePanel({ form }: { readonly form: TypingVerbForm }) {
  const [open, setOpen] = useState(false);
  const meta = TYPING_FORM_LECTURES[form];
  return (
    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs space-y-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left font-extrabold text-amber-800 dark:text-amber-300"
      >
        <span className="flex items-center gap-1.5">
          <BookOpenCheck className="h-3.5 w-3.5 shrink-0" /> Bài giảng trước khi làm: Nhóm I / II /
          III → {meta.label}
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {open && (
        <ul className="space-y-1.5 text-[var(--ux-ink-2)] leading-relaxed">
          <li>
            <strong className="text-[var(--ux-ink)]">Nhóm I:</strong> {meta.group1Rule}
          </li>
          <li>
            <strong className="text-[var(--ux-ink)]">Nhóm II (gồm Ngoại lệ cột い):</strong>{' '}
            {meta.group2Rule}
          </li>
          <li>
            <strong className="text-[var(--ux-ink)]">Nhóm III:</strong> {meta.group3Rule}
          </li>
        </ul>
      )}
    </div>
  );
}
