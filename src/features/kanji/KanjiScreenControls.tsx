import { Search } from 'lucide-react';
import { KANJI_DICTIONARY, N5_CORE_KANJI } from '../../data/kanji';
import type { LessonProgress } from '../../types/progress';

export type KanjiScreenMode = 'study' | 'exercise' | 'quiz' | 'radicals';
export type KanjiScope = 'n5' | 'all';

const MODE_TABS: ReadonlyArray<{ id: KanjiScreenMode; label: string }> = [
  { id: 'study', label: 'Thẻ học' },
  { id: 'exercise', label: 'Bài tập' },
  { id: 'quiz', label: 'Kiểm tra gắt' },
  { id: 'radicals', label: 'Bộ thủ & Bẫy' }
];

function ScopeToggle({ scope, onScope }: { scope: KanjiScope; onScope: (s: KanjiScope) => void }) {
  return (
    <div className="flex shrink-0 rounded-xl bg-[var(--ux-surface-2)] p-0.5 text-[11px] font-bold">
      <button
        type="button"
        onClick={() => onScope('n5')}
        className={`rounded-lg px-2.5 py-1 ${scope === 'n5' ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'text-[var(--ux-ink-2)]'}`}
      >
        Chuẩn N5 ({N5_CORE_KANJI.length})
      </button>
      <button
        type="button"
        onClick={() => onScope('all')}
        className={`rounded-lg px-2.5 py-1 ${scope === 'all' ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'text-[var(--ux-ink-2)]'}`}
      >
        Mở rộng ({KANJI_DICTIONARY.length})
      </button>
    </div>
  );
}

export function KanjiHeader({
  count,
  scope,
  mode,
  onScope,
  onChangeMode
}: {
  count: number;
  scope: KanjiScope;
  mode: KanjiScreenMode;
  onScope: (s: KanjiScope) => void;
  onChangeMode: (m: KanjiScreenMode) => void;
}) {
  return (
    <header className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-[var(--color-text-primary)]">Luyện Chữ Hán</h1>
          <p className="text-xs text-[var(--color-text-secondary)]">
            {count} chữ Hán {scope === 'n5' ? 'chuẩn N5' : 'mở rộng'} • On, Kun & Hán Việt
          </p>
        </div>
        <ScopeToggle scope={scope} onScope={onScope} />
      </div>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl bg-[var(--color-bg-subtle)] p-1">
        {MODE_TABS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChangeMode(m.id)}
            className={`min-h-8 flex-1 whitespace-nowrap rounded-lg px-2.5 text-xs font-bold ${mode === m.id ? 'bg-[var(--color-bg-surface)] text-[var(--color-brand-primary)] shadow-xs' : 'text-[var(--color-text-secondary)]'}`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </header>
  );
}

export function LessonFilterChips({
  selected,
  scope,
  lessonProgress,
  onSelect
}: {
  selected: number | 'all';
  scope: KanjiScope;
  lessonProgress?: Readonly<Record<number, LessonProgress>>;
  onSelect: (v: number | 'all') => void;
}) {
  const options: (number | 'all')[] = ['all', ...Array.from({ length: 25 }, (_, i) => i + 1)];
  const totalCount = scope === 'n5' ? N5_CORE_KANJI.length : KANJI_DICTIONARY.length;
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {options.map((opt) => {
        const done = typeof opt === 'number' && Boolean(lessonProgress?.[opt]?.passedKanji);
        const label = opt === 'all' ? `Tất cả (${totalCount})` : `Bài ${opt}${done ? ' ✓' : ''}`;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onSelect(opt)}
            className={`min-h-9 shrink-0 rounded-xl px-3 text-xs font-bold ${selected === opt ? 'bg-[var(--color-brand-primary)] text-[var(--color-text-on-primary)]' : 'border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function KanjiSearchInput({
  value,
  onChange
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--color-text-secondary)]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tìm Kanji, âm Hán Việt hoặc nghĩa..."
        className="min-h-10 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] pl-9 pr-3 text-xs"
      />
    </div>
  );
}
