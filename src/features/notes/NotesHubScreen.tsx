import { useState } from 'react';
import { ALL_TRAP_NOTES } from '../../data/guides';
import type { MistakeRecord } from '../../types/exam';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { StudyNote } from '../../types/notes';
import { PersonalNotesTab } from './NotePersonalTab';
import { MistakeNotebookTab, TrapCatalogTab } from './NoteTrapsMistakesTabs';

interface NotesHubScreenProps {
  readonly notes: readonly StudyNote[];
  readonly mistakes: readonly MistakeRecord[];
  readonly onCreateNote: (target?: ActiveNoteTarget) => void;
  readonly onEditNote: (note: StudyNote) => void;
  readonly onTogglePin: (noteId: string) => void;
  readonly onDeleteNote: (noteId: string) => void;
  readonly onToggleMistakeResolved: (mistakeId: string) => void;
  readonly onOpenExam: (examId: string) => void;
}

export function NotesHubScreen(props: NotesHubScreenProps) {
  const [subTab, setSubTab] = useState<'notes' | 'traps' | 'mistakes'>('notes');
  const openMistakes = props.mistakes.filter((m) => !m.resolved).length;
  const tabs = [
    { id: 'notes' as const, label: `Ghi chú (${props.notes.length})` },
    { id: 'traps' as const, label: `Bẫy vàng (${ALL_TRAP_NOTES.length})` },
    { id: 'mistakes' as const, label: `Lỗi sai (${openMistakes})` }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`rounded-2xl px-4 py-2 text-xs font-bold ${subTab === t.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {subTab === 'notes' && <PersonalNotesTab {...props} />}
      {subTab === 'traps' && <TrapCatalogTab onCreateNote={props.onCreateNote} />}
      {subTab === 'mistakes' && (
        <MistakeNotebookTab
          mistakes={props.mistakes}
          onToggleResolved={props.onToggleMistakeResolved}
          onOpenExam={props.onOpenExam}
        />
      )}
    </div>
  );
}
