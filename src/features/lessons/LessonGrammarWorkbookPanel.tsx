import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardList, PenSquare, RotateCcw, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { ChoiceOrVietnameseTyping } from '../../components/ChoiceOrVietnameseTyping';
import {
  getGrammarWorkbookByLesson,
  type GrammarWorkbookItem,
  type GrammarWorkbookKind
} from '../../data/grammar/grammar-workbook';
import type { ActiveNoteTarget } from '../../types/navigation';

type KindFilter = 'all' | GrammarWorkbookKind;

const KIND_TABS: ReadonlyArray<{ id: KindFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'particle', label: 'Trợ từ' },
  { id: 'choice', label: 'Chọn từ' },
  { id: 'conjugation', label: 'Biến đổi' },
  { id: 'qa', label: 'Hỏi–Đáp' },
  { id: 'order', label: 'Ghép câu' }
];

function WorkbookFeedback({
  item,
  ok,
  onQuickNote
}: {
  item: GrammarWorkbookItem;
  ok: boolean;
  onQuickNote: (t: ActiveNoteTarget) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--ux-surface)] p-2 text-[11px]">
      <span
        className={`flex items-start gap-1 font-bold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}
      >
        {ok ? (
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        ) : (
          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        )}
        <span>{item.explanationVi}</span>
      </span>
      <button
        type="button"
        onClick={() =>
          onQuickNote({
            anchorType: 'grammar',
            anchorId: item.id,
            lessonId: item.lessonId,
            defaultTitle: `BT Ngữ pháp Bài ${item.lessonId}: ${item.promptJa.slice(0, 28)}`
          })
        }
        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--ux-accent-soft)] px-2 py-1 font-bold text-[var(--ux-accent)]"
      >
        <PenSquare className="h-3 w-3" /> Note lại
      </button>
    </div>
  );
}

function WorkbookQuestionCard({
  item,
  index,
  picked,
  onPick,
  onQuickNote
}: {
  item: GrammarWorkbookItem;
  index: number;
  picked: number | undefined;
  onPick: (optIdx: number) => void;
  onQuickNote: (t: ActiveNoteTarget) => void;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--ux-accent)]">
          Câu {index + 1} • {item.kindLabel}
        </span>
        <AudioButton
          text={item.promptJa.replace(/（[^）]*）|［[^］]*］/g, ' ')}
          size="sm"
          label=""
        />
      </div>
      <p className="font-jp text-xs font-extrabold leading-relaxed">{item.promptJa}</p>
      <p className="text-[11px] text-[var(--ux-ink-2)]">{item.promptVi}</p>
      <ChoiceOrVietnameseTyping
        questionKey={item.id}
        options={item.options}
        correctIndex={item.correctIndex}
        selected={picked ?? null}
        onChooseIndex={onPick}
      />
      {picked !== undefined && (
        <WorkbookFeedback item={item} ok={picked === item.correctIndex} onQuickNote={onQuickNote} />
      )}
    </div>
  );
}

function WorkbookHeader({
  lessonId,
  doneCount,
  total,
  onReset
}: {
  lessonId: number;
  doneCount: number;
  total: number;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
          <ClipboardList className="h-3 w-3" /> Bài tập Ngữ pháp Sách Bài Tập ({doneCount}/{total})
        </span>
        <h3 className="mt-1 text-sm font-extrabold">
          Luyện tập Trợ từ, Chia thể, Hỏi–Đáp & Ghép câu (Bài {lessonId})
        </h3>
      </div>
      <div className="flex items-center gap-2">
        {doneCount === total && (
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--ux-mint)]">
            <Award className="h-4 w-4" /> Xong sạch BT!
          </span>
        )}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-2.5 py-1 text-[11px] font-bold text-[var(--ux-ink-2)]"
        >
          <RotateCcw className="h-3 w-3" /> Làm lại
        </button>
      </div>
    </div>
  );
}

/**
 * Interactive grammar workbook exercises (標準問題集) embedded directly inside each Lesson.
 */
export function LessonGrammarWorkbookPanel({
  lessonId,
  onQuickNote
}: {
  readonly lessonId: number;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  const allItems = useMemo(() => getGrammarWorkbookByLesson(lessonId), [lessonId]);
  const [filter, setFilter] = useState<KindFilter>('all');
  const [picks, setPicks] = useState<Record<string, number>>({});
  if (allItems.length === 0) return null;
  const kinds = new Set(allItems.map((i) => i.kind));
  const shown = filter === 'all' ? allItems : allItems.filter((i) => i.kind === filter);
  const doneCount = allItems.filter((i) => picks[i.id] === i.correctIndex).length;

  return (
    <section className="space-y-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
      <WorkbookHeader
        lessonId={lessonId}
        doneCount={doneCount}
        total={allItems.length}
        onReset={() => setPicks({})}
      />
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {KIND_TABS.filter((t) => t.id === 'all' || kinds.has(t.id)).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-bold ${filter === t.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="space-y-2.5">
        {shown.map((item, i) => (
          <WorkbookQuestionCard
            key={item.id}
            item={item}
            index={i}
            picked={picks[item.id]}
            onPick={(opt) => setPicks((prev) => ({ ...prev, [item.id]: opt }))}
            onQuickNote={onQuickNote}
          />
        ))}
      </div>
    </section>
  );
}
