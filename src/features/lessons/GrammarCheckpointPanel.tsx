import { useMemo, useState } from 'react';
import { CheckCircle2, Dumbbell, Sparkles } from 'lucide-react';
import {
  getCheckpointVocabPreview,
  type GrammarCheckpoint
} from '../../core/grammar/grammar-practice-engine';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { VocabItem } from '../../types/vocab';
import { ActiveQuizRunner } from './GrammarCheckpointRunner';

interface GrammarCheckpointPanelProps {
  readonly checkpoint: GrammarCheckpoint;
  readonly learnedGrammarIds: readonly string[];
  readonly isPassed: boolean;
  readonly onPassed: (checkpointId: string, grammarIds: readonly string[]) => void;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
}

interface CheckpointHeaderProps {
  checkpoint: GrammarCheckpoint;
  learnedCount: number;
  isPassed: boolean;
  isOpen: boolean;
  onToggleOpen: () => void;
}

function CheckpointSummaryHeader({
  checkpoint,
  learnedCount,
  isPassed,
  isOpen,
  onToggleOpen
}: CheckpointHeaderProps) {
  const ready = learnedCount === checkpoint.items.length;
  const totalQ = checkpoint.items.length + 7;
  const btnText = isOpen
    ? 'Thu gọn bài tập'
    : isPassed
      ? `Luyện lại (${totalQ} câu)`
      : `Làm bài tập (${totalQ} câu)`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent-ink)]">
            <Dumbbell className="h-3 w-3" /> Tổng hợp Bài {checkpoint.anchorLessonId}
          </span>
          <span className="rounded-full bg-[var(--ux-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--ux-ink-2)]">
            {checkpoint.items.length} mẫu ngữ pháp đúng trọng tâm Bài {checkpoint.anchorLessonId}
          </span>
          {isPassed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-mint)]/15 px-2 py-0.5 text-[11px] font-extrabold text-[var(--ux-mint)]">
              <CheckCircle2 className="h-3 w-3" /> Đã đạt
            </span>
          )}
        </div>
        <p className="text-xs font-bold">
          {ready
            ? `Bạn đã học xong cả ${checkpoint.items.length} mẫu Bài ${checkpoint.anchorLessonId}! Luyện ngay ${totalQ} câu trọng tâm.`
            : `Đã đánh dấu ${learnedCount}/${checkpoint.items.length} mẫu Bài ${checkpoint.anchorLessonId} • Chỉ ôn đúng bài đang học`}
        </p>
      </div>
      <button
        type="button"
        onClick={onToggleOpen}
        className="rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)] hover:opacity-95"
      >
        {btnText}
      </button>
    </div>
  );
}

function VocabPreviewStrip({ vocabPreview }: { vocabPreview: readonly VocabItem[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--ux-ink-2)]">
        <Sparkles className="h-3 w-3 text-[var(--ux-accent)]" /> Từ vựng luyện kèm:
      </span>
      {vocabPreview.map((v) => (
        <span
          key={v.id}
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface)] px-2 py-0.5 text-[11px]"
        >
          <span className="font-jp font-bold">{v.kanji ?? v.kana}</span>
          <span className="text-[var(--ux-ink-3)]">({v.meaningVi})</span>
        </span>
      ))}
    </div>
  );
}

export function GrammarCheckpointPanel({
  checkpoint,
  learnedGrammarIds,
  isPassed,
  onPassed,
  onQuickNote
}: GrammarCheckpointPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [roundSeed, setRoundSeed] = useState(0);
  const learnedSet = new Set(learnedGrammarIds);
  const learnedCount = checkpoint.items.filter((i) => learnedSet.has(i.point.id)).length;
  const vocabPreview = useMemo(
    () => getCheckpointVocabPreview(checkpoint, roundSeed),
    [checkpoint, roundSeed]
  );

  return (
    <section className="rounded-2xl border-2 border-[var(--ux-accent)]/35 bg-[var(--ux-accent-soft)] p-4 space-y-3">
      <CheckpointSummaryHeader
        checkpoint={checkpoint}
        learnedCount={learnedCount}
        isPassed={isPassed}
        isOpen={isOpen}
        onToggleOpen={() => setIsOpen((v) => !v)}
      />
      <VocabPreviewStrip vocabPreview={vocabPreview} />
      {isOpen && (
        <ActiveQuizRunner
          key={`${checkpoint.id}-${roundSeed}`}
          checkpoint={checkpoint}
          roundSeed={roundSeed}
          onCompleted={(score) => {
            if (score >= Math.ceil((checkpoint.items.length + 7) * 0.7)) {
              onPassed(
                checkpoint.id,
                checkpoint.items.map((item) => item.point.id)
              );
            }
          }}
          onRetryNewVocab={() => setRoundSeed((s) => s + 1)}
          onClose={() => setIsOpen(false)}
          onQuickNote={onQuickNote}
        />
      )}
    </section>
  );
}
