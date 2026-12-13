import { BookOpen, BookOpenText, ClipboardList, Dumbbell } from 'lucide-react';

export type Step2Section = 'all' | 'grammar' | 'workbook' | 'reading' | 'verbs';

interface GrammarSectionFilterBarProps {
  readonly section: Step2Section;
  readonly grammarCount: number;
  readonly verbCount: number;
  readonly workbookCount: number;
  readonly readingQuestionCount: number;
  readonly isReadingDone: boolean;
  readonly onSelect: (s: Step2Section) => void;
}

/**
 * Sticky sub-tab filter strip for Step 2 (Grammar, Workbook Exercises, Reading, and Verbs).
 */
export function GrammarSectionFilterBar(p: GrammarSectionFilterBarProps) {
  const pills: Array<{ id: Step2Section; label: string; icon: typeof BookOpen }> = [
    { id: 'all', label: 'Tất cả Bước 2', icon: BookOpen },
    ...(p.verbCount > 0
      ? [{ id: 'verbs' as const, label: `Động từ (${p.verbCount})`, icon: Dumbbell }]
      : []),
    { id: 'grammar', label: `Ngữ pháp (${p.grammarCount})`, icon: BookOpen },
    { id: 'workbook', label: `Bài tập Ngữ pháp (${p.workbookCount})`, icon: ClipboardList },
    {
      id: 'reading',
      label: `Đọc hiểu (${p.readingQuestionCount} câu)${p.isReadingDone ? ' ✓' : ''}`,
      icon: BookOpenText
    }
  ];
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {pills.map((item) => {
        const Icon = item.icon;
        const active = p.section === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => p.onSelect(item.id)}
            className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              active
                ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
                : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" /> {item.label}
          </button>
        );
      })}
    </div>
  );
}
