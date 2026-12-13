import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Languages, Shuffle } from 'lucide-react';
import { shuffleArray } from '../../core/session/shuffle';
import { getSentencesByLesson } from '../../data/sentences';
import { SentenceDrillCard } from '../translation/SentenceDrillCard';

interface LessonSentencesInlinePanelProps {
  readonly lessonId: number;
  readonly romajiEnabled: boolean;
  readonly passedSentenceIds: readonly string[];
  readonly onPassedSentence: (lessonId: number, sentenceId: string) => void;
  readonly onOpenFullTranslateHub: () => void;
}

function SentencesHeader({
  lessonId,
  passedCount,
  total,
  shuffleMode,
  onToggleShuffle,
  onOpenFull
}: {
  lessonId: number;
  passedCount: number;
  total: number;
  shuffleMode: boolean;
  onToggleShuffle: () => void;
  onOpenFull: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
          <Languages className="h-3 w-3" /> Luyện viết câu Bài {lessonId} ({passedCount}/{total}{' '}
          đạt)
        </span>
        <h3 className="mt-1 text-sm font-extrabold">
          Dịch Việt → Nhật trực tiếp theo ngữ pháp Bài {lessonId}
        </h3>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleShuffle}
          className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-bold ${shuffleMode ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
        >
          <Shuffle className="h-3 w-3" /> Xáo câu
        </button>
        <button
          type="button"
          onClick={onOpenFull}
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-2.5 py-1 text-[11px] font-bold text-[var(--ux-ink-2)] hover:text-[var(--ux-accent)]"
        >
          195 câu <ExternalLink className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

function SentencesPager({
  safeIdx,
  total,
  onPrev,
  onNext
}: {
  safeIdx: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={safeIdx <= 0}
        onClick={onPrev}
        className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-xs font-bold disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" /> Câu trước
      </button>
      <span className="px-2 text-xs font-bold text-[var(--ux-ink-2)]">
        {safeIdx + 1} / {total}
      </span>
      <button
        type="button"
        disabled={safeIdx >= total - 1}
        onClick={onNext}
        className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl bg-[var(--ux-accent)] text-xs font-bold text-[var(--ux-accent-ink)] disabled:opacity-40"
      >
        Câu tiếp <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

/**
 * Inline 15-sentence translation drill embedded inside each Lesson screen.
 */
export function LessonSentencesInlinePanel(p: LessonSentencesInlinePanelProps) {
  const rawSentences = useMemo(() => getSentencesByLesson(p.lessonId), [p.lessonId]);
  const [shuffleMode, setShuffleMode] = useState(false);
  const [idx, setIdx] = useState(0);
  const sentences = useMemo(
    () => (shuffleMode ? shuffleArray(rawSentences) : rawSentences),
    [rawSentences, shuffleMode]
  );
  if (sentences.length === 0) return null;
  const passedSet = new Set(p.passedSentenceIds);
  const safeIdx = Math.min(idx, sentences.length - 1);
  const current = sentences[safeIdx];

  return (
    <section className="space-y-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
      <SentencesHeader
        lessonId={p.lessonId}
        passedCount={passedSet.size}
        total={sentences.length}
        shuffleMode={shuffleMode}
        onToggleShuffle={() => {
          setShuffleMode((s) => !s);
          setIdx(0);
        }}
        onOpenFull={p.onOpenFullTranslateHub}
      />
      <SentenceDrillCard
        key={current.id}
        sentence={current}
        isAlreadyPassed={passedSet.has(current.id)}
        romajiEnabled={p.romajiEnabled}
        onPassed={(sid) => p.onPassedSentence(p.lessonId, sid)}
        onNext={() => setIdx((i) => Math.min(sentences.length - 1, i + 1))}
      />
      <SentencesPager
        safeIdx={safeIdx}
        total={sentences.length}
        onPrev={() => setIdx((i) => Math.max(0, i - 1))}
        onNext={() => setIdx((i) => Math.min(sentences.length - 1, i + 1))}
      />
    </section>
  );
}
