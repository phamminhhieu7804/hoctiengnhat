import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ALL_TRAP_NOTES } from '../../data/guides';
import type { TrapNote } from '../../types/curriculum';
import type { MistakeRecord } from '../../types/exam';
import type { ActiveNoteTarget } from '../../types/navigation';

function TrapItemCard({ t, onNote }: { t: TrapNote; onNote: () => void }) {
  return (
    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-extrabold text-amber-600 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4 shrink-0" /> Bài {t.lessonId}: {t.title}
        </span>
        <button
          type="button"
          onClick={onNote}
          className="rounded-lg bg-[var(--ux-surface)] px-2 py-1 text-[11px] font-bold"
        >
          + Ghi chú
        </button>
      </div>
      <p className="text-xs leading-relaxed">{t.detailVi}</p>
      {(t.wrongExample || t.rightExample) && (
        <div className="font-jp space-y-1 rounded-xl bg-[var(--ux-surface)] p-2.5 text-xs">
          {t.wrongExample && <p className="text-[var(--ux-danger)]">✗ {t.wrongExample}</p>}
          {t.rightExample && <p className="text-[var(--ux-mint)]">✓ {t.rightExample}</p>}
        </div>
      )}
    </div>
  );
}

export function TrapCatalogTab({ onCreateNote }: { onCreateNote: (t: ActiveNoteTarget) => void }) {
  const [lessonFilter, setLessonFilter] = useState(0);
  const items =
    lessonFilter === 0 ? ALL_TRAP_NOTES : ALL_TRAP_NOTES.filter((t) => t.lessonId === lessonFilter);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--ux-ink-2)]">Bẫy dễ mất điểm xuyên suốt 25 bài:</p>
        <select
          value={lessonFilter}
          onChange={(e) => setLessonFilter(Number(e.target.value))}
          className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-1.5 text-xs font-semibold"
        >
          <option value={0}>Tất cả ({ALL_TRAP_NOTES.length} bẫy)</option>
          {Array.from({ length: 25 }, (_, i) => i + 1).map((id) => (
            <option key={id} value={id}>
              Bài {id}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((t) => (
          <TrapItemCard
            key={t.id}
            t={t}
            onNote={() =>
              onCreateNote({
                anchorType: 'grammar',
                anchorId: t.id,
                lessonId: t.lessonId,
                defaultTitle: t.title
              })
            }
          />
        ))}
      </div>
    </div>
  );
}

function MistakeItemCard({
  m,
  onOpenExam,
  onToggle
}: {
  m: MistakeRecord;
  onOpenExam: () => void;
  onToggle: () => void;
}) {
  return (
    <div
      className={`rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 ${m.resolved ? 'opacity-60' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-[var(--ux-accent)]">
          Bài {m.lessonId} • {m.examId}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onOpenExam}
            className="rounded-lg bg-[var(--ux-surface-2)] px-2.5 py-1 text-[11px] font-bold"
          >
            Làm lại đề
          </button>
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--ux-line)] px-2.5 py-1 text-[11px] font-bold"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ux-mint)]" />
            {m.resolved ? 'Đã hiểu' : 'Đánh dấu xong'}
          </button>
        </div>
      </div>
      <p className="mt-1.5 text-sm font-bold">{m.prompt}</p>
      <p className="mt-1 text-xs text-[var(--ux-danger)]">
        Bạn chọn: {m.userAnswer} → Chuẩn:{' '}
        <strong className="text-[var(--ux-mint)]">{m.correctAnswer}</strong>
      </p>
    </div>
  );
}

export function MistakeNotebookTab({
  mistakes,
  onToggleResolved,
  onOpenExam
}: {
  mistakes: readonly MistakeRecord[];
  onToggleResolved: (id: string) => void;
  onOpenExam: (examId: string) => void;
}) {
  if (mistakes.length === 0)
    return (
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-6 text-center text-xs text-[var(--ux-ink-2)]">
        Sổ lỗi sai đang trống.
      </div>
    );
  return (
    <div className="space-y-2.5">
      {mistakes.map((m) => (
        <MistakeItemCard
          key={m.id}
          m={m}
          onOpenExam={() => onOpenExam(m.examId)}
          onToggle={() => onToggleResolved(m.id)}
        />
      ))}
    </div>
  );
}
