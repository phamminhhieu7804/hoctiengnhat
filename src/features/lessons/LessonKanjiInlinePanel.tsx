import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ExternalLink, PenTool } from 'lucide-react';
import { getBookQuizByLesson, getN5KanjiByLesson } from '../../data/kanji';
import type { KanjiEntry } from '../../types/kanji';
import { KanjiDetailCard } from '../kanji/KanjiDetailCard';
import { KanjiExercisePanel } from '../kanji/KanjiExercisePanel';

interface LessonKanjiInlinePanelProps {
  readonly lessonId: number;
  readonly mode?: 'cards' | 'exercise';
  readonly romajiEnabled: boolean;
  readonly isKanjiPassed: boolean;
  readonly onRecordKanji: (char: string, isCorrect: boolean) => void;
  readonly onLessonKanjiPassed: (lessonId: number) => void;
  readonly onOpenFullKanjiHub: () => void;
}

function InlineKanjiHeader({
  lessonId,
  entryCount,
  wbCount,
  isPassed,
  onOpenFull
}: {
  lessonId: number;
  entryCount: number;
  wbCount: number;
  isPassed: boolean;
  onOpenFull: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
          <PenTool className="h-3 w-3" /> Kanji Bài {lessonId} ({entryCount} chữ N5 • {wbCount} câu
          sách BT)
        </span>
        <h3 className="mt-1 text-sm font-extrabold">
          Ôn mặt chữ, Âm On/Kun/Hán Việt & Làm bài tập Chữ Hán tại chỗ
        </h3>
      </div>
      <div className="flex items-center gap-2">
        {isPassed && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-mint)]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-mint)]">
            <CheckCircle2 className="h-3 w-3" /> Đã đạt Kanji
          </span>
        )}
        <button
          type="button"
          onClick={onOpenFull}
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-2.5 py-1 text-[11px] font-bold text-[var(--ux-ink-2)] hover:text-[var(--ux-accent)]"
        >
          Kho 220 Kanji <ExternalLink className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

function InlineKanjiCardsStage({ entries }: { entries: readonly KanjiEntry[] }) {
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const current = entries[Math.min(cardIdx, Math.max(0, entries.length - 1))];
  if (!current) return null;
  return (
    <div className="space-y-2.5">
      <KanjiDetailCard
        entry={current}
        revealed={revealed}
        onToggleReveal={() => setRevealed((r) => !r)}
      />
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={cardIdx <= 0}
          onClick={() => setCardIdx((i) => Math.max(0, i - 1))}
          className="min-h-10 flex-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-xs font-bold disabled:opacity-40"
        >
          ← Chữ trước
        </button>
        <span className="px-2 text-xs font-bold text-[var(--ux-ink-2)]">
          {cardIdx + 1} / {entries.length}
        </span>
        <button
          type="button"
          disabled={cardIdx >= entries.length - 1}
          onClick={() => setCardIdx((i) => Math.min(entries.length - 1, i + 1))}
          className="min-h-10 flex-1 rounded-xl bg-[var(--ux-accent)] text-xs font-bold text-[var(--ux-accent-ink)] disabled:opacity-40"
        >
          Chữ tiếp →
        </button>
      </div>
    </div>
  );
}

const kanjiTabCls = (active: boolean) =>
  `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold ${
    active
      ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
      : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
  }`;

function KanjiBodySwitch({
  activeTab,
  p,
  entries
}: {
  activeTab: 'exercise' | 'cards';
  p: LessonKanjiInlinePanelProps;
  entries: readonly KanjiEntry[];
}) {
  if (activeTab === 'cards') {
    if (entries.length === 0) {
      return (
        <p className="rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs text-[var(--ux-ink-2)]">
          Bài {p.lessonId} tập trung ôn câu bài tập đọc viết Chữ Hán ở mục{' '}
          <strong>6. Bài tập Kanji</strong> hoặc mở Kho 220 Kanji ở góc phải.
        </p>
      );
    }
    return <InlineKanjiCardsStage entries={entries} />;
  }
  return (
    <KanjiExercisePanel
      key={`inline-kj-${p.lessonId}`}
      lesson={p.lessonId}
      isBookScope={false}
      entries={entries}
      romajiEnabled={p.romajiEnabled}
      isLessonPassed={p.isKanjiPassed}
      onRecordKanji={p.onRecordKanji}
      onPassedAll={() => p.onLessonKanjiPassed(p.lessonId)}
    />
  );
}

/**
 * Interactive Kanji study cards + textbook Kanji exercises embedded inside each lesson.
 */
export function LessonKanjiInlinePanel(p: LessonKanjiInlinePanelProps) {
  const entries = useMemo(() => getN5KanjiByLesson(p.lessonId), [p.lessonId]);
  const wbCount = useMemo(() => getBookQuizByLesson(p.lessonId).length, [p.lessonId]);
  const [tab, setTab] = useState<'exercise' | 'cards'>(p.mode ?? 'exercise');
  const activeTab = p.mode ?? tab;
  if (entries.length === 0 && wbCount === 0) return null;

  return (
    <section className="space-y-3 rounded-2xl border border-[var(--ux-accent)]/30 bg-[var(--ux-surface)] p-4">
      <InlineKanjiHeader
        lessonId={p.lessonId}
        entryCount={entries.length}
        wbCount={wbCount}
        isPassed={p.isKanjiPassed}
        onOpenFull={p.onOpenFullKanjiHub}
      />
      {!p.mode && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('exercise')}
            className={kanjiTabCls(activeTab === 'exercise')}
          >
            <PenTool className="h-3.5 w-3.5" /> Bài tập Kanji Bài {p.lessonId}
          </button>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={() => setTab('cards')}
              className={kanjiTabCls(activeTab === 'cards')}
            >
              <BookOpen className="h-3.5 w-3.5" /> Thẻ On/Kun/Hán Việt ({entries.length})
            </button>
          )}
        </div>
      )}
      <KanjiBodySwitch activeTab={activeTab} p={p} entries={entries} />
    </section>
  );
}
