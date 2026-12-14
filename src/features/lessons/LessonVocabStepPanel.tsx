import { BookCheck } from 'lucide-react';
import { buildVocabChunks, type VocabChunk } from '../../core/session/chunk-builder';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { ChunkCard } from './ChunkCard';
import { LessonVocabKanjiPreview } from './LessonVocabKanjiPreview';
import { StudyConfigBar } from './StudyConfigBar';

interface LessonVocabStepProps {
  readonly lessonId: number;
  readonly db: StudyDatabaseState;
  readonly progress: LessonProgress | undefined;
  readonly vocab: readonly VocabItem[];
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly onChangeDirection: (dir: StudyDirection) => void;
  readonly onToggleShuffle: () => void;
  readonly onToggleKanji: () => void;
  readonly onStartChunk: (chunk: VocabChunk) => void;
  readonly onStartFullLesson: () => void;
  readonly onJumpKanjiSection: () => void;
}

/**
 * Pure Vocab tab panel: overview banner, study direction/kanji toggles, full-lesson review, and 10-word chunks.
 */
export function LessonVocabStepPanel(p: LessonVocabStepProps) {
  const chunks = buildVocabChunks(p.vocab);
  const passedJa = new Set(p.progress?.passedChunksJaToVi ?? []);
  const passedVi = new Set(p.progress?.passedChunksViToJa ?? []);

  return (
    <div className="space-y-4">
      <LessonVocabKanjiPreview
        lessonId={p.lessonId}
        vocab={p.vocab}
        showKanji={p.showKanji}
        showFurigana={p.db.settings.defaultShowFurigana}
        onOpenKanji={p.onJumpKanjiSection}
      />
      <StudyConfigBar
        direction={p.direction}
        shuffle={p.shuffle}
        showKanji={p.showKanji}
        onChangeDirection={p.onChangeDirection}
        onToggleShuffle={p.onToggleShuffle}
        onToggleKanji={p.onToggleKanji}
      />
      <button
        type="button"
        onClick={p.onStartFullLesson}
        className="flex min-h-12 w-full items-center justify-between rounded-2xl bg-[var(--ux-accent)] px-4 py-3 text-left text-[var(--ux-accent-ink)]"
      >
        <span className="flex items-center gap-2 text-sm font-extrabold">
          <BookCheck className="h-4 w-4" /> Ôn {p.vocab.length} từ
        </span>
        <span className="text-xs font-bold">
          {p.progress?.passedFullLesson ? '✓ Đạt' : 'Bắt đầu →'}
        </span>
      </button>
      <div className="space-y-2">
        {chunks.map((c) => (
          <ChunkCard
            key={c.chunkIndex}
            chunk={c}
            passedJaToVi={passedJa.has(c.chunkIndex)}
            passedViToJa={passedVi.has(c.chunkIndex)}
            onStart={p.onStartChunk}
          />
        ))}
      </div>
    </div>
  );
}
