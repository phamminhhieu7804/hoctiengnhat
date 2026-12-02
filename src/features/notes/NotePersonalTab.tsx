import { useMemo, useState } from 'react';
import { Download, Edit3, Pin, Plus, Search, Trash2 } from 'lucide-react';
import { exportNotesToMarkdown, filterStudyNotes } from '../../core/notes/notes-engine';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { NoteHighlightColor, StudyNote } from '../../types/notes';

const COLOR_RING: Readonly<Record<NoteHighlightColor, string>> = {
  amber: 'border-l-4 border-l-amber-500',
  mint: 'border-l-4 border-l-emerald-500',
  rose: 'border-l-4 border-l-rose-500',
  violet: 'border-l-4 border-l-violet-500',
  neutral: 'border-l-4 border-l-[var(--ux-line-2)]'
};
const COLOR_OPTS = [
  ['all', 'Tất cả màu'],
  ['amber', 'Bẫy vàng'],
  ['mint', 'Mẹo nhớ'],
  ['rose', 'Lỗi sai'],
  ['violet', 'Trọng tâm']
] as const;

function downloadMarkdown(notes: readonly StudyNote[]) {
  const blob = new Blob([exportNotesToMarkdown(notes)], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `minna-n5-notes-${new Date().toISOString().slice(0, 10)}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

function NoteActionButtons({
  isPinned,
  onPin,
  onEdit,
  onDelete
}: {
  isPinned: boolean;
  onPin: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onPin}
        aria-label="Ghim ghi chú"
        className={`rounded-lg p-1.5 ${isPinned ? 'text-[var(--ux-warn)]' : 'text-[var(--ux-ink-3)]'}`}
      >
        <Pin className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onEdit}
        aria-label="Chỉnh sửa"
        className="rounded-lg p-1.5 text-[var(--ux-ink-2)] hover:text-[var(--ux-accent)]"
      >
        <Edit3 className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onDelete}
        aria-label="Xóa"
        className="rounded-lg p-1.5 text-[var(--ux-ink-3)] hover:text-[var(--ux-danger)]"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function NoteItemCard({
  n,
  onEdit,
  onPin,
  onDelete
}: {
  n: StudyNote;
  onEdit: () => void;
  onPin: () => void;
  onDelete: () => void;
}) {
  return (
    <article
      className={`rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 ${COLOR_RING[n.highlightColor]}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase text-[var(--ux-accent)]">
            {n.lessonId ? `Bài ${n.lessonId}` : 'Tổng hợp'} • {n.anchorType}
          </span>
          <h4 className="text-sm font-extrabold">{n.title}</h4>
        </div>
        <NoteActionButtons
          isPinned={n.isPinned}
          onPin={onPin}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
      <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-[var(--ux-ink-2)]">
        {n.content}
      </p>
    </article>
  );
}

function ToolbarButtons({
  color,
  onColor,
  onExport,
  onCreate
}: {
  color: NoteHighlightColor | 'all';
  onColor: (c: NoteHighlightColor | 'all') => void;
  onExport: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={color}
        onChange={(e) => onColor(e.target.value as NoteHighlightColor | 'all')}
        className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-2 text-xs font-semibold"
      >
        {COLOR_OPTS.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={onExport}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-2 text-xs font-bold"
      >
        <Download className="h-3.5 w-3.5" /> .MD
      </button>
      <button
        type="button"
        onClick={onCreate}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-accent)] px-3 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
      >
        <Plus className="h-3.5 w-3.5" /> Mới
      </button>
    </div>
  );
}

function NotesToolbar({
  query,
  color,
  onQuery,
  onColor,
  onExport,
  onCreate
}: {
  query: string;
  color: NoteHighlightColor | 'all';
  onQuery: (q: string) => void;
  onColor: (c: NoteHighlightColor | 'all') => void;
  onExport: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-[180px] flex-1">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-[var(--ux-ink-3)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Tìm nội dung, Kanji..."
          className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] py-2 pl-9 pr-3 text-xs"
        />
      </div>
      <ToolbarButtons color={color} onColor={onColor} onExport={onExport} onCreate={onCreate} />
    </div>
  );
}

export function PersonalNotesTab({
  notes,
  onCreateNote,
  onEditNote,
  onTogglePin,
  onDeleteNote
}: {
  notes: readonly StudyNote[];
  onCreateNote: (t?: ActiveNoteTarget) => void;
  onEditNote: (n: StudyNote) => void;
  onTogglePin: (id: string) => void;
  onDeleteNote: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [color, setColor] = useState<NoteHighlightColor | 'all'>('all');
  const filtered = useMemo(() => filterStudyNotes(notes, { query, color }), [notes, query, color]);

  return (
    <div className="space-y-3">
      <NotesToolbar
        query={query}
        color={color}
        onQuery={setQuery}
        onColor={setColor}
        onExport={() => downloadMarkdown(filtered)}
        onCreate={() => onCreateNote()}
      />
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-6 text-center text-xs text-[var(--ux-ink-2)]">
          Chưa có ghi chú phù hợp.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((n) => (
            <NoteItemCard
              key={n.id}
              n={n}
              onEdit={() => onEditNote(n)}
              onPin={() => onTogglePin(n.id)}
              onDelete={() => onDeleteNote(n.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
