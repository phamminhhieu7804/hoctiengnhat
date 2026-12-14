import { useMemo, useState } from 'react';
import { Award, ClipboardList, RotateCcw } from 'lucide-react';
import {
  getGrammarWorkbookByLesson,
  type GrammarWorkbookItem,
  type GrammarWorkbookKind
} from '../../data/grammar/grammar-workbook';
import type { ActiveNoteTarget } from '../../types/navigation';
import { WorkbookQuestionCard } from './LessonGrammarWorkbookCard';

type KindFilter = 'all' | GrammarWorkbookKind;

const PAGE_SIZE = 10;

const KIND_TABS: ReadonlyArray<{ id: KindFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'particle', label: 'Trợ từ' },
  { id: 'choice', label: 'Chọn từ' },
  { id: 'conjugation', label: 'Biến đổi' },
  { id: 'qa', label: 'Hỏi–Đáp' },
  { id: 'order', label: 'Ghép câu' }
];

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

function WorkbookPager({
  page,
  totalPages,
  totalItems,
  onPage
}: {
  page: number;
  totalPages: number;
  totalItems: number;
  onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  const start = page * PAGE_SIZE + 1;
  const end = Math.min(totalItems, (page + 1) * PAGE_SIZE);
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-[11px] font-bold">
      <button
        type="button"
        disabled={page <= 0}
        onClick={() => onPage(page - 1)}
        className="rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1 disabled:opacity-40"
      >
        ← Câu trước
      </button>
      <span className="text-[var(--ux-ink-2)]">
        Câu {start}–{end} / {totalItems} (Trang {page + 1}/{totalPages})
      </span>
      <button
        type="button"
        disabled={page >= totalPages - 1}
        onClick={() => onPage(page + 1)}
        className="rounded-lg bg-[var(--ux-accent)] px-2.5 py-1 text-[var(--ux-accent-ink)] disabled:opacity-40"
      >
        Trang tiếp →
      </button>
    </div>
  );
}

function WorkbookFilterRow({
  allItems,
  filter,
  onSelect
}: {
  allItems: readonly GrammarWorkbookItem[];
  filter: KindFilter;
  onSelect: (k: KindFilter) => void;
}) {
  const kinds = new Set(allItems.map((i) => i.kind));
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {KIND_TABS.filter((t) => t.id === 'all' || kinds.has(t.id)).map((t) => {
        const count =
          t.id === 'all' ? allItems.length : allItems.filter((i) => i.kind === t.id).length;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelect(t.id)}
            className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-bold ${filter === t.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
          >
            {t.label} ({count})
          </button>
        );
      })}
    </div>
  );
}

function WorkbookPagedBody({
  shown,
  page,
  picks,
  onPage,
  onPick,
  onQuickNote
}: {
  shown: readonly GrammarWorkbookItem[];
  page: number;
  picks: Readonly<Record<string, number>>;
  onPage: (p: number) => void;
  onPick: (id: string, opt: number) => void;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = shown.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);
  return (
    <>
      <WorkbookPager
        page={safePage}
        totalPages={totalPages}
        totalItems={shown.length}
        onPage={onPage}
      />
      <div className="space-y-2.5">
        {slice.map((item, i) => (
          <WorkbookQuestionCard
            key={item.id}
            item={item}
            index={safePage * PAGE_SIZE + i}
            picked={picks[item.id]}
            onPick={(opt) => onPick(item.id, opt)}
            onQuickNote={onQuickNote}
          />
        ))}
      </div>
      <WorkbookPager
        page={safePage}
        totalPages={totalPages}
        totalItems={shown.length}
        onPage={onPage}
      />
    </>
  );
}

/**
 * Interactive grammar workbook exercises (標準問題集 + SGK 問題) embedded with 10-item pagination.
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
  const [page, setPage] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  if (allItems.length === 0) return null;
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
      <WorkbookFilterRow
        allItems={allItems}
        filter={filter}
        onSelect={(k) => {
          setFilter(k);
          setPage(0);
        }}
      />
      <WorkbookPagedBody
        shown={shown}
        page={page}
        picks={picks}
        onPage={setPage}
        onPick={(id, opt) => setPicks((prev) => ({ ...prev, [id]: opt }))}
        onQuickNote={onQuickNote}
      />
    </section>
  );
}
