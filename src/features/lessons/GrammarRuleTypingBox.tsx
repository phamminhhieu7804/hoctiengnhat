import { useState } from 'react';
import { Keyboard } from 'lucide-react';
import {
  TYPING_FORM_LECTURES,
  type TypingVerbForm
} from '../../core/conjugation/verb-typing-engine';
import type { ActiveNoteTarget } from '../../types/navigation';
import { VerbTypingDrill } from './VerbTypingDrill';

const GRAMMAR_TYPING_FORM_MAP: Readonly<Record<string, TypingVerbForm>> = {
  'g13-2': 'stem',
  'g13-3': 'stem',
  'g14-1': 'te',
  'g14-2': 'te',
  'g15-1': 'te',
  'g15-2': 'te',
  'g16-1': 'te',
  'g16-3': 'te',
  'g17-1': 'nai',
  'g17-2': 'nai',
  'g18-1': 'dict',
  'g19-1': 'ta',
  'g20-1': 'nakatta',
  'g21-1': 'dict',
  'g22-1': 'dict',
  'g23-1': 'dict',
  'g24-2': 'te',
  'g25-1': 'tara',
  'g25-3': 'temo'
};

/**
 * Inline toggleable 2-step verb typing trainer rendered directly inside conjugation-rule GrammarCards.
 */
export function GrammarRuleTypingBox({
  grammarId,
  lessonId,
  onQuickNote
}: {
  readonly grammarId: string;
  readonly lessonId: number;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  const [open, setOpen] = useState(false);
  const form = GRAMMAR_TYPING_FORM_MAP[grammarId];
  if (!form) return null;

  const formLabel = TYPING_FORM_LECTURES[form].label;
  return (
    <div className="space-y-2.5 pt-1">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
          open
            ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
            : 'border border-[var(--ux-accent)]/45 bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
        }`}
      >
        <Keyboard className="h-3.5 w-3.5" />
        {open
          ? `Ẩn bài tập gõ chia ${formLabel}`
          : `Luyện gõ chia ${formLabel} (Giảng 3 Nhóm → Chọn Nhóm → Gõ Romaji/Tiếng Nhật)`}
      </button>
      {open && (
        <VerbTypingDrill
          lessonId={lessonId}
          defaultForm={form}
          defaultScope="lesson-with-exceptions"
          onQuickNote={onQuickNote}
        />
      )}
    </div>
  );
}
