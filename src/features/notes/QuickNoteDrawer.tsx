import { useState } from 'react';
import { Keyboard, Pin, X } from 'lucide-react';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { NoteDraftInput, NoteHighlightColor, StudyNote } from '../../types/notes';

interface QuickNoteDrawerProps {
  readonly open: boolean;
  readonly target: ActiveNoteTarget | null;
  readonly editingNote?: StudyNote | null;
  readonly defaultImeEnabled: boolean;
  readonly onClose: () => void;
  readonly onSave: (draft: NoteDraftInput, existingId?: string) => void;
}

const COLOR_OPTIONS: ReadonlyArray<{
  readonly id: NoteHighlightColor;
  readonly label: string;
  readonly cls: string;
}> = [
  {
    id: 'amber',
    label: 'Bẫy vàng',
    cls: 'bg-amber-400/25 border-amber-500 text-amber-700 dark:text-amber-300'
  },
  {
    id: 'mint',
    label: 'Mẹo nhớ',
    cls: 'bg-emerald-400/25 border-emerald-500 text-emerald-700 dark:text-emerald-300'
  },
  {
    id: 'rose',
    label: 'Lỗi hay sai',
    cls: 'bg-rose-400/25 border-rose-500 text-rose-700 dark:text-rose-300'
  },
  {
    id: 'violet',
    label: 'Trọng tâm',
    cls: 'bg-violet-400/25 border-violet-500 text-violet-700 dark:text-violet-300'
  },
  {
    id: 'neutral',
    label: 'Thường',
    cls: 'bg-[var(--ux-surface-2)] border-[var(--ux-line-2)] text-[var(--ux-ink)]'
  }
];

function NoteImeBar({
  imeOn,
  onToggleIme,
  onInsert
}: {
  imeOn: boolean;
  onToggleIme: () => void;
  onInsert: (kana: string) => void;
}) {
  const [scratch, setScratch] = useState('');
  const apply = () => {
    if (!scratch.trim()) return;
    onInsert(romajiToHiragana(scratch));
    setScratch('');
  };
  return (
    <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-2">
      <button
        type="button"
        onClick={onToggleIme}
        className={`mb-1.5 inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold ${imeOn ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'text-[var(--ux-ink-3)]'}`}
      >
        <Keyboard className="h-3.5 w-3.5" /> Romaji → Kana: {imeOn ? 'Bật' : 'Tắt'}
      </button>
      {imeOn && (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={scratch}
            onChange={(e) => setScratch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), apply())}
            placeholder="Gõ romaji..."
            className="flex-1 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1 text-xs"
          />
          <span className="font-jp rounded-lg bg-[var(--ux-surface)] px-2 py-1 text-xs font-bold text-[var(--ux-accent)]">
            {scratch ? romajiToHiragana(scratch) : 'あ'}
          </span>
          <button
            type="button"
            onClick={apply}
            className="rounded-lg bg-[var(--ux-accent)] px-2.5 py-1 text-[11px] font-bold text-[var(--ux-accent-ink)]"
          >
            Chèn
          </button>
        </div>
      )}
    </div>
  );
}

function ColorTitleFields({
  title,
  color,
  onTitle,
  onColor
}: {
  title: string;
  color: NoteHighlightColor;
  onTitle: (v: string) => void;
  onColor: (c: NoteHighlightColor) => void;
}) {
  return (
    <>
      <input
        type="text"
        value={title}
        onChange={(e) => onTitle(e.target.value)}
        placeholder="Tiêu đề ngắn (VD: Bẫy trợ từ に với 乗ります)"
        className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-semibold"
      />
      <div className="flex flex-wrap items-center gap-1.5">
        {COLOR_OPTIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onColor(c.id)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${color === c.id ? `${c.cls} scale-105` : 'border-[var(--ux-line)] text-[var(--ux-ink-2)]'}`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </>
  );
}

function NoteTextAreas({
  content,
  tagsText,
  onContent,
  onTags
}: {
  content: string;
  tagsText: string;
  onContent: (v: string) => void;
  onTags: (v: string) => void;
}) {
  return (
    <>
      <textarea
        rows={4}
        value={content}
        onChange={(e) => onContent(e.target.value)}
        placeholder="Viết quy tắc, câu ví dụ, hoặc mẹo nhớ nhanh..."
        className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3 text-xs"
      />
      <input
        type="text"
        value={tagsText}
        onChange={(e) => onTags(e.target.value)}
        placeholder="Thẻ gắn (phân cách bằng dấu phẩy)"
        className="w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs"
      />
    </>
  );
}

function useNoteDraftForm(props: Omit<QuickNoteDrawerProps, 'open'>) {
  const { target, editingNote, defaultImeEnabled, onClose, onSave } = props;
  const [title, setTitle] = useState(editingNote?.title ?? target?.defaultTitle ?? '');
  const [content, setContent] = useState(editingNote?.content ?? '');
  const [color, setColor] = useState<NoteHighlightColor>(editingNote?.highlightColor ?? 'amber');
  const [tagsText, setTagsText] = useState(editingNote?.tags.join(', ') ?? '');
  const [imeOn, setImeOn] = useState(defaultImeEnabled);
  const lid = editingNote?.lessonId ?? target?.lessonId;
  const submit = () => {
    if (!content.trim() && !title.trim()) return;
    onSave(
      {
        anchorType: editingNote?.anchorType ?? target?.anchorType ?? 'general',
        anchorId: editingNote?.anchorId ?? target?.anchorId ?? 'general',
        lessonId: lid ?? null,
        title: title.trim() || 'Ghi chú nhanh',
        content: content.trim(),
        highlightColor: color,
        tags: tagsText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      },
      editingNote?.id
    );
    onClose();
  };
  return {
    title,
    setTitle,
    content,
    setContent,
    color,
    setColor,
    tagsText,
    setTagsText,
    imeOn,
    setImeOn,
    lid,
    submit
  };
}

function QuickNoteForm(props: Omit<QuickNoteDrawerProps, 'open'>) {
  const f = useNoteDraftForm(props);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-extrabold">
          <Pin className="h-4 w-4 text-[var(--ux-accent)]" />
          {props.editingNote ? 'Sửa ghi chú' : 'Ghi chú ngữ cảnh'}
          {f.lid ? ` • Bài ${f.lid}` : ''}
        </h3>
        <button
          type="button"
          onClick={props.onClose}
          aria-label="Đóng khung ghi chú"
          className="rounded-lg p-1 hover:bg-[var(--ux-surface-2)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <ColorTitleFields title={f.title} color={f.color} onTitle={f.setTitle} onColor={f.setColor} />
      <NoteImeBar
        imeOn={f.imeOn}
        onToggleIme={() => f.setImeOn((v) => !v)}
        onInsert={(k) => f.setContent((p) => `${p}${p && !p.endsWith(' ') ? ' ' : ''}${k}`)}
      />
      <NoteTextAreas
        content={f.content}
        tagsText={f.tagsText}
        onContent={f.setContent}
        onTags={f.setTagsText}
      />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={props.onClose}
          className="rounded-xl border border-[var(--ux-line)] px-4 py-2 text-xs font-semibold"
        >
          Hủy
        </button>
        <button
          type="button"
          onClick={f.submit}
          className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-bold text-[var(--ux-accent-ink)]"
        >
          Lưu ghi chú
        </button>
      </div>
    </div>
  );
}

export function QuickNoteDrawer(props: QuickNoteDrawerProps) {
  if (!props.open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 backdrop-blur-xs sm:items-center">
      <div className="w-full max-w-lg rounded-3xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5 shadow-2xl">
        <QuickNoteForm
          key={`${props.editingNote?.id ?? 'new'}-${props.target?.anchorId ?? 'gen'}`}
          target={props.target}
          editingNote={props.editingNote}
          defaultImeEnabled={props.defaultImeEnabled}
          onClose={props.onClose}
          onSave={props.onSave}
        />
      </div>
    </div>
  );
}
