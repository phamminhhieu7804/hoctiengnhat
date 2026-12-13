import { useState } from 'react';
import { BookCheck, Languages, PenTool } from 'lucide-react';
import { buildVocabChunks, type VocabChunk } from '../../core/session/chunk-builder';
import { getN5KanjiByLesson } from '../../data/kanji';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { ChunkCard } from './ChunkCard';
import { LessonKanjiInlinePanel } from './LessonKanjiInlinePanel';
import { LessonSentencesInlinePanel } from './LessonSentencesInlinePanel';
import { LessonVocabKanjiPreview } from './LessonVocabKanjiPreview';
import { StudyConfigBar } from './StudyConfigBar';

type Step1Section = 'all' | 'vocab' | 'kanji' | 'sentences';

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
  readonly onOpenKanji: (lessonId: number, mode?: 'study' | 'exercise') => void;
  readonly onOpenSentences: (lessonId: number) => void;
  readonly onRecordKanji?: (char: string, isCorrect: boolean) => void;
  readonly onLessonKanjiPassed?: (lessonId: number) => void;
  readonly onPassedSentence?: (lessonId: number, sentenceId: string) => void;
  readonly onQuickNote?: (t: ActiveNoteTarget) => void;
}

function Step1FilterBar({
  section,
  kanjiCount,
  passedSentences,
  onSelect
}: {
  section: Step1Section;
  kanjiCount: number;
  passedSentences: number;
  onSelect: (s: Step1Section) => void;
}) {
  const pills: ReadonlyArray<{ id: Step1Section; label: string }> = [
    { id: 'all', label: 'Tất cả Bước 1' },
    { id: 'vocab', label: 'Từ vựng & Nhóm 10 từ' },
    { id: 'kanji', label: `Kanji & BT Kanji (${kanjiCount})` },
    { id: 'sentences', label: `15 Câu dịch (${passedSentences}/15)` }
  ];
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
      {pills.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onSelect(p.id)}
          className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
            section === p.id
              ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
              : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

function VocabQuickLinks({
  passedFull,
  count,
  onFull,
  onFocusKanji,
  onFocusSentences
}: {
  passedFull: boolean;
  count: number;
  onFull: () => void;
  onFocusKanji: () => void;
  onFocusSentences: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onFull}
        className="flex min-h-12 w-full items-center justify-between rounded-2xl bg-[var(--ux-accent)] px-4 py-3 text-left text-[var(--ux-accent-ink)]"
      >
        <span className="flex items-center gap-2 text-sm font-extrabold">
          <BookCheck className="h-4 w-4" /> Ôn {count} từ
        </span>
        <span className="text-xs font-bold">{passedFull ? '✓ Đạt' : 'Bắt đầu →'}</span>
      </button>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onFocusKanji}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold hover:border-[var(--ux-accent)]"
        >
          <PenTool className="h-4 w-4 text-[var(--ux-accent)]" /> Bài tập Kanji
        </button>
        <button
          type="button"
          onClick={onFocusSentences}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold hover:border-[var(--ux-accent)]"
        >
          <Languages className="h-4 w-4 text-[var(--ux-accent)]" /> 15 Câu dịch
        </button>
      </div>
    </>
  );
}

function VocabOnlyBlock({
  p,
  onSelectSection
}: {
  p: LessonVocabStepProps;
  onSelectSection: (s: Step1Section) => void;
}) {
  const chunks = buildVocabChunks(p.vocab);
  const passedJa = new Set(p.progress?.passedChunksJaToVi ?? []);
  const passedVi = new Set(p.progress?.passedChunksViToJa ?? []);
  return (
    <>
      <LessonVocabKanjiPreview
        lessonId={p.lessonId}
        vocab={p.vocab}
        showKanji={p.showKanji}
        showFurigana={p.db.settings.defaultShowFurigana}
        onOpenKanji={() => onSelectSection('kanji')}
      />
      <StudyConfigBar
        direction={p.direction}
        shuffle={p.shuffle}
        showKanji={p.showKanji}
        onChangeDirection={p.onChangeDirection}
        onToggleShuffle={p.onToggleShuffle}
        onToggleKanji={p.onToggleKanji}
      />
      <VocabQuickLinks
        passedFull={p.progress?.passedFullLesson ?? false}
        count={p.vocab.length}
        onFull={p.onStartFullLesson}
        onFocusKanji={() => onSelectSection('kanji')}
        onFocusSentences={() => onSelectSection('sentences')}
      />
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
    </>
  );
}

/**
 * Step 1 container combining Vocab flashcards, inline Lesson Kanji + Workbook exercises, and 15 translation sentences.
 */
export function LessonVocabStepPanel(p: LessonVocabStepProps) {
  const [section, setSection] = useState<Step1Section>('all');
  const kanjiCount = getN5KanjiByLesson(p.lessonId).length;
  const passedSentences = p.progress?.passedSentenceIds ?? [];
  return (
    <div className="space-y-4">
      <Step1FilterBar
        section={section}
        kanjiCount={kanjiCount}
        passedSentences={passedSentences.length}
        onSelect={setSection}
      />
      {(section === 'all' || section === 'vocab') && (
        <VocabOnlyBlock p={p} onSelectSection={setSection} />
      )}
      {(section === 'all' || section === 'kanji') && (
        <LessonKanjiInlinePanel
          lessonId={p.lessonId}
          romajiEnabled={p.db.settings.romajiImeEnabled}
          isKanjiPassed={Boolean(p.progress?.passedKanji)}
          onRecordKanji={p.onRecordKanji ?? (() => {})}
          onLessonKanjiPassed={p.onLessonKanjiPassed ?? (() => {})}
          onOpenFullKanjiHub={() => p.onOpenKanji(p.lessonId, 'exercise')}
        />
      )}
      {(section === 'all' || section === 'sentences') && (
        <LessonSentencesInlinePanel
          lessonId={p.lessonId}
          romajiEnabled={p.db.settings.romajiImeEnabled}
          passedSentenceIds={passedSentences}
          onPassedSentence={p.onPassedSentence ?? (() => {})}
          onOpenFullTranslateHub={() => p.onOpenSentences(p.lessonId)}
        />
      )}
    </div>
  );
}
