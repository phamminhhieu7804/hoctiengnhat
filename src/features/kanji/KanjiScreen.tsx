import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { KANJI_DICTIONARY, getKanjiByLesson, getSampleVocabForKanji } from '../../data/kanji';
import type { KanjiEntry } from '../../types/kanji';
import { KanjiDetailCard } from './KanjiDetailCard';
import { KanjiQuizPanel } from './KanjiQuizPanel';
import { KanjiRadicalsPanel } from './KanjiRadicalsPanel';

interface KanjiScreenProps {
  readonly initialLesson: number | 'all';
  readonly romajiEnabled: boolean;
  readonly onRecordKanji: (char: string, isCorrect: boolean) => void;
  readonly onLessonKanjiPassed: (lessonId: number) => void;
}

function LessonFilterChips({
  selected,
  onSelect
}: {
  selected: number | 'all';
  onSelect: (v: number | 'all') => void;
}) {
  const options: (number | 'all')[] = ['all', ...Array.from({ length: 25 }, (_, i) => i + 1)];
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onSelect(opt)}
          className={`min-h-9 shrink-0 rounded-xl px-3 text-xs font-bold ${selected === opt ? 'bg-[var(--color-brand-primary)] text-[var(--color-text-on-primary)]' : 'border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'}`}
        >
          {opt === 'all' ? `Tất cả (${KANJI_DICTIONARY.length})` : `Bài ${opt}`}
        </button>
      ))}
    </div>
  );
}

function KanjiHeader({
  count,
  mode,
  onChangeMode
}: {
  count: number;
  mode: 'study' | 'quiz' | 'radicals';
  onChangeMode: (m: 'study' | 'quiz' | 'radicals') => void;
}) {
  return (
    <header className="flex items-center justify-between gap-2">
      <div className="min-w-0">
        <h1 className="text-xl font-extrabold text-[var(--color-text-primary)]">Luyện Chữ Hán</h1>
        <p className="text-xs text-[var(--color-text-secondary)]">
          {count} chữ Hán • On, Kun & Hán Việt
        </p>
      </div>
      <div className="flex shrink-0 rounded-xl bg-[var(--color-bg-subtle)] p-1">
        {(
          [
            { id: 'study', label: 'Thẻ học' },
            { id: 'radicals', label: 'Bộ thủ & Bẫy' },
            { id: 'quiz', label: 'Kiểm tra' }
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChangeMode(m.id)}
            className={`min-h-8 whitespace-nowrap rounded-lg px-2.5 text-xs font-bold ${mode === m.id ? 'bg-[var(--color-bg-surface)] text-[var(--color-brand-primary)] shadow-xs' : 'text-[var(--color-text-secondary)]'}`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </header>
  );
}

function KanjiSearchInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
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

function KanjiPager({
  index,
  total,
  onPrev,
  onNext
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={index <= 0}
        onClick={onPrev}
        className="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-xs font-bold disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" /> Trước
      </button>
      <span className="font-mono-num px-2 text-xs font-bold text-[var(--color-text-secondary)]">
        {index + 1} / {total}
      </span>
      <button
        type="button"
        disabled={index >= total - 1}
        onClick={onNext}
        className="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl bg-[var(--color-brand-primary)] text-xs font-bold text-[var(--color-text-on-primary)] disabled:opacity-40"
      >
        Tiếp <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function filterEntries(lesson: number | 'all', query: string): KanjiEntry[] {
  const base = lesson === 'all' ? [...KANJI_DICTIONARY] : getKanjiByLesson(lesson);
  const raw = query.trim();
  const q = raw.toLowerCase();
  if (!q) return base;
  return base.filter(
    (k) =>
      k.char.includes(raw) ||
      raw.includes(k.char) ||
      k.hanViet.toLowerCase().includes(q) ||
      k.meaningVi.toLowerCase().includes(q) ||
      getSampleVocabForKanji(k.char, 6).some(
        (v) => (v.kanji?.includes(raw) ?? false) || v.kana.includes(q)
      )
  );
}

function KanjiStudyStage({
  list,
  idx,
  setIdx,
  revealed,
  setRevealed
}: {
  list: KanjiEntry[];
  idx: number;
  setIdx: (fn: (n: number) => number) => void;
  revealed: boolean;
  setRevealed: (fn: (r: boolean) => boolean) => void;
}) {
  const safeIdx = Math.min(idx, Math.max(0, list.length - 1));
  const current = list[safeIdx];
  if (!current) return null;
  return (
    <>
      <KanjiDetailCard
        entry={current}
        revealed={revealed}
        onToggleReveal={() => setRevealed((r) => !r)}
      />
      <KanjiPager
        index={safeIdx}
        total={list.length}
        onPrev={() => setIdx((i) => Math.max(0, i - 1))}
        onNext={() => setIdx((i) => Math.min(list.length - 1, i + 1))}
      />
    </>
  );
}

/**
 * Kanji training workspace featuring flashcard study, lookup, and On/Kun/Han-Viet testing.
 */
export function KanjiScreen(props: KanjiScreenProps) {
  const [lesson, setLesson] = useState<number | 'all'>(props.initialLesson);
  const [mode, setMode] = useState<'study' | 'quiz' | 'radicals'>('study');
  const [query, setQuery] = useState('');
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const list = useMemo(() => filterEntries(lesson, query), [lesson, query]);
  const selectLesson = (v: number | 'all') => {
    setLesson(v);
    setIdx(0);
  };
  const changeQuery = (v: string) => {
    setQuery(v);
    setIdx(0);
  };
  const passLesson = () => {
    if (typeof lesson === 'number') props.onLessonKanjiPassed(lesson);
  };

  return (
    <div className="space-y-3.5">
      <KanjiHeader count={list.length} mode={mode} onChangeMode={setMode} />
      <LessonFilterChips selected={lesson} onSelect={selectLesson} />
      <KanjiSearchInput value={query} onChange={changeQuery} />
      {mode === 'radicals' ? (
        <KanjiRadicalsPanel />
      ) : mode === 'study' ? (
        <KanjiStudyStage
          list={list}
          idx={idx}
          setIdx={setIdx}
          revealed={revealed}
          setRevealed={setRevealed}
        />
      ) : (
        <KanjiQuizPanel
          key={`${lesson}-${query}`}
          entries={list}
          romajiEnabled={props.romajiEnabled}
          onRecordKanji={props.onRecordKanji}
          onPassedAll={passLesson}
        />
      )}
    </div>
  );
}
