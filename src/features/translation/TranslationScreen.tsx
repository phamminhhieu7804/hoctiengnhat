import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { shuffleArray } from '../../core/session/shuffle';
import { getSentencesByLesson } from '../../data/sentences';
import type { LessonProgress } from '../../types/progress';
import { SentenceDrillCard } from './SentenceDrillCard';

interface TranslationScreenProps {
  readonly initialLesson: number;
  readonly romajiEnabled: boolean;
  readonly lessonProgress: Record<number, LessonProgress>;
  readonly onPassedSentence: (lessonId: number, sentenceId: string) => void;
}

function LessonStrip({ lessonId, onSelect }: { lessonId: number; onSelect: (id: number) => void }) {
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {Array.from({ length: 25 }, (_, i) => i + 1).map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          className={`min-h-9 shrink-0 rounded-xl px-3 text-xs font-bold ${lessonId === id ? 'bg-[var(--color-brand-primary)] text-[var(--color-text-on-primary)]' : 'border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'}`}
        >
          Bài {id}
        </button>
      ))}
    </div>
  );
}

function TranslationHeader({
  lessonId,
  passedCount,
  totalCount,
  shuffleMode,
  onToggleShuffle
}: {
  lessonId: number;
  passedCount: number;
  totalCount: number;
  shuffleMode: boolean;
  onToggleShuffle: () => void;
}) {
  return (
    <header className="flex items-center justify-between gap-2">
      <div>
        <h1 className="text-xl font-extrabold">Luyện Dịch 195 Câu</h1>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Bài {lessonId}: Đã đạt {passedCount}/{totalCount} câu ngữ pháp N5
        </p>
      </div>
      <button
        type="button"
        onClick={onToggleShuffle}
        className={`inline-flex min-h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-bold ${shuffleMode ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary-soft)] text-[var(--color-brand-primary)]' : 'border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'}`}
      >
        <Shuffle className="h-3.5 w-3.5" /> Xáo câu
      </button>
    </header>
  );
}

function SentencePager({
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
        <ChevronLeft className="h-4 w-4" /> Câu trước
      </button>
      <span className="font-mono-num px-2 text-xs font-bold text-[var(--color-text-secondary)]">
        {index + 1} / {total}
      </span>
      <button
        type="button"
        disabled={index >= total - 1}
        onClick={onNext}
        className="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-xs font-bold disabled:opacity-40"
      >
        Câu sau <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

/**
 * Grammar translation workspace containing 195 Vietnamese-to-Japanese exercises across 13 lessons.
 */
function useSentenceList(initialLesson: number) {
  const [lessonId, setLessonId] = useState(initialLesson);
  const [shuffleMode, setShuffleMode] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const list = useMemo(
    () =>
      shuffleMode ? shuffleArray(getSentencesByLesson(lessonId)) : getSentencesByLesson(lessonId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lessonId, shuffleMode, shuffleSeed]
  );
  const selectLesson = (id: number) => {
    setLessonId(id);
    setIdx(0);
  };
  const toggleShuffle = () => {
    setShuffleMode((s) => !s);
    setShuffleSeed((n) => n + 1);
    setIdx(0);
  };
  return { lessonId, selectLesson, shuffleMode, toggleShuffle, idx, setIdx, list };
}

/**
 * Grammar translation workspace containing 195 Vietnamese-to-Japanese exercises across 13 lessons.
 */
export function TranslationScreen(props: TranslationScreenProps) {
  const st = useSentenceList(props.initialLesson);
  const safeIdx = Math.min(st.idx, Math.max(0, st.list.length - 1));
  const current = st.list[safeIdx];
  const passedIds = new Set(props.lessonProgress[st.lessonId]?.passedSentenceIds ?? []);

  return (
    <div className="space-y-3.5">
      <TranslationHeader
        lessonId={st.lessonId}
        passedCount={passedIds.size}
        totalCount={st.list.length}
        shuffleMode={st.shuffleMode}
        onToggleShuffle={st.toggleShuffle}
      />
      <LessonStrip lessonId={st.lessonId} onSelect={st.selectLesson} />
      {current && (
        <SentenceDrillCard
          key={current.id}
          sentence={current}
          isAlreadyPassed={passedIds.has(current.id)}
          romajiEnabled={props.romajiEnabled}
          onPassed={(sid) => props.onPassedSentence(st.lessonId, sid)}
          onNext={() => st.setIdx((i) => (i + 1) % st.list.length)}
        />
      )}
      <SentencePager
        index={safeIdx}
        total={st.list.length}
        onPrev={() => st.setIdx((i) => Math.max(0, i - 1))}
        onNext={() => st.setIdx((i) => Math.min(st.list.length - 1, i + 1))}
      />
    </div>
  );
}
