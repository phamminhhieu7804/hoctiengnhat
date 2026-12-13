import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  KANJI_DICTIONARY,
  N5_CORE_KANJI,
  getKanjiByLesson,
  getN5KanjiByLesson,
  getSampleVocabForKanji
} from '../../data/kanji';
import type { KanjiEntry } from '../../types/kanji';
import type { LessonProgress } from '../../types/progress';
import { KanjiDetailCard } from './KanjiDetailCard';
import { KanjiExercisePanel } from './KanjiExercisePanel';
import { KanjiQuizPanel } from './KanjiQuizPanel';
import { KanjiRadicalsPanel } from './KanjiRadicalsPanel';
import {
  KanjiHeader,
  KanjiSearchInput,
  LessonFilterChips,
  type KanjiScope,
  type KanjiScreenMode
} from './KanjiScreenControls';

export type { KanjiScreenMode };

interface KanjiScreenProps {
  readonly initialLesson: number | 'all';
  readonly initialMode?: KanjiScreenMode;
  readonly romajiEnabled: boolean;
  readonly lessonProgress?: Readonly<Record<number, LessonProgress>>;
  readonly onRecordKanji: (char: string, isCorrect: boolean) => void;
  readonly onLessonKanjiPassed: (lessonId: number) => void;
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

function filterEntries(lesson: number | 'all', scope: KanjiScope, query: string): KanjiEntry[] {
  const base =
    scope === 'n5'
      ? lesson === 'all'
        ? [...N5_CORE_KANJI]
        : getN5KanjiByLesson(lesson)
      : lesson === 'all'
        ? [...KANJI_DICTIONARY]
        : getKanjiByLesson(lesson);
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

interface KanjiBodyProps {
  mode: KanjiScreenMode;
  lesson: number | 'all';
  scope: KanjiScope;
  query: string;
  list: KanjiEntry[];
  idx: number;
  revealed: boolean;
  romajiEnabled: boolean;
  lessonProgress?: Readonly<Record<number, LessonProgress>>;
  setIdx: (fn: (n: number) => number) => void;
  setRevealed: (fn: (r: boolean) => boolean) => void;
  onSelectLesson: (v: number | 'all') => void;
  onRecordKanji: (char: string, ok: boolean) => void;
  onPassedAll: () => void;
}

function KanjiBodyStage(p: KanjiBodyProps) {
  if (p.mode === 'radicals') return <KanjiRadicalsPanel />;
  if (p.mode === 'study') {
    return (
      <KanjiStudyStage
        list={p.list}
        idx={p.idx}
        setIdx={p.setIdx}
        revealed={p.revealed}
        setRevealed={p.setRevealed}
      />
    );
  }
  if (p.mode === 'exercise') {
    const passed =
      typeof p.lesson === 'number' && Boolean(p.lessonProgress?.[p.lesson]?.passedKanji);
    return (
      <KanjiExercisePanel
        key={`ex-${p.lesson}-${p.scope}-${p.query}`}
        lesson={p.lesson}
        entries={p.list}
        romajiEnabled={p.romajiEnabled}
        isLessonPassed={passed}
        onRecordKanji={p.onRecordKanji}
        onPassedAll={p.onPassedAll}
        onGoNextLesson={() => {
          if (typeof p.lesson === 'number' && p.lesson < 25) p.onSelectLesson(p.lesson + 1);
        }}
      />
    );
  }
  return (
    <KanjiQuizPanel
      key={`qz-${p.lesson}-${p.scope}-${p.query}`}
      entries={p.list}
      romajiEnabled={p.romajiEnabled}
      onRecordKanji={p.onRecordKanji}
      onPassedAll={p.onPassedAll}
    />
  );
}

function useKanjiScreenState(props: KanjiScreenProps) {
  const [lesson, setLesson] = useState<number | 'all'>(props.initialLesson);
  const [scope, setScope] = useState<KanjiScope>('n5');
  const [mode, setMode] = useState<KanjiScreenMode>(props.initialMode ?? 'study');
  const [query, setQuery] = useState('');
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const list = useMemo(() => filterEntries(lesson, scope, query), [lesson, scope, query]);
  const selectLesson = (v: number | 'all') => {
    setLesson(v);
    setIdx(0);
  };
  const bodyProps: KanjiBodyProps = {
    mode,
    lesson,
    scope,
    query,
    list,
    idx,
    revealed,
    romajiEnabled: props.romajiEnabled,
    lessonProgress: props.lessonProgress,
    setIdx,
    setRevealed,
    onSelectLesson: selectLesson,
    onRecordKanji: props.onRecordKanji,
    onPassedAll: () => typeof lesson === 'number' && props.onLessonKanjiPassed(lesson)
  };
  return {
    lesson,
    scope,
    mode,
    query,
    list,
    bodyProps,
    setMode,
    selectLesson,
    changeScope: (s: KanjiScope) => {
      setScope(s);
      setIdx(0);
    },
    changeQuery: (v: string) => {
      setQuery(v);
      setIdx(0);
    }
  };
}

/**
 * Kanji training workspace featuring 214 core N5 Kanji, per-lesson exercises, and strict testing.
 */
export function KanjiScreen(props: KanjiScreenProps) {
  const st = useKanjiScreenState(props);
  return (
    <div className="space-y-3.5">
      <KanjiHeader
        count={st.list.length}
        scope={st.scope}
        mode={st.mode}
        onScope={st.changeScope}
        onChangeMode={st.setMode}
      />
      <LessonFilterChips
        selected={st.lesson}
        scope={st.scope}
        lessonProgress={props.lessonProgress}
        onSelect={st.selectLesson}
      />
      <KanjiSearchInput value={st.query} onChange={st.changeQuery} />
      <KanjiBodyStage {...st.bodyProps} />
    </div>
  );
}
