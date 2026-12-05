import { useState } from 'react';
import { BookCheck, Languages, PenTool } from 'lucide-react';
import { buildVocabChunks, type VocabChunk } from '../../core/session/chunk-builder';
import { getLessonGuide } from '../../data/guides';
import { LESSONS, type LessonMeta } from '../../data/lessons';
import { getVocabByLesson } from '../../data/vocab';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { ChunkCard } from './ChunkCard';
import { LessonHeaderBar } from './LessonHeaderBar';
import { GrammarAndTrapsStep, LessonPassStep } from './LessonStepTabs';
import { LessonSyncBar } from './LessonSyncBar';
import { LessonVocabKanjiPreview } from './LessonVocabKanjiPreview';
import { StudyConfigBar } from './StudyConfigBar';

interface LessonDetailScreenProps {
  readonly lessonId: number;
  readonly db: StudyDatabaseState;
  readonly progress: LessonProgress | undefined;
  readonly completedUnitIds: readonly string[];
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly onBack: () => void;
  readonly onChangeDirection: (dir: StudyDirection) => void;
  readonly onToggleShuffle: () => void;
  readonly onToggleKanji: () => void;
  readonly onToggleFurigana: () => void;
  readonly onStartChunk: (chunk: VocabChunk) => void;
  readonly onStartFullLesson: () => void;
  readonly onOpenKanji: (lessonId: number) => void;
  readonly onOpenSentences: (lessonId: number) => void;
  readonly onOpenKaiwa: (lessonId: number) => void;
  readonly onOpenExam: (examId: string) => void;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
  readonly onToggleUnits: (unitIds: readonly string[], done: boolean, mins: number) => void;
  readonly onToggleGrammarLearned: (grammarId: string) => void;
  readonly onCheckpointPassed: (checkpointId: string, grammarIds: readonly string[]) => void;
  readonly onMasterVerbLesson: (lessonId: number) => void;
  readonly onCompleteReading: (readingId: string) => void;
  readonly onPassTrapDrill: (drillId: string) => void;
  readonly onPassLessonTest: (lessonId: number) => void;
}

const STEP_TABS = [
  { id: 1 as const, label: '1. Từ vựng & Kanji' },
  { id: 2 as const, label: '2. Động từ, Ngữ pháp & Đọc hiểu' },
  { id: 3 as const, label: '3. Kiểm tra Pass Bài' }
];

function StepTabStrip({ step, onStep }: { step: 1 | 2 | 3; onStep: (s: 1 | 2 | 3) => void }) {
  return (
    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
      {STEP_TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onStep(t.id)}
          className={`rounded-xl px-3 py-2 text-xs font-bold ${step === t.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function VocabQuickLinks({
  lessonId,
  passedFull,
  count,
  onFull,
  onOpenKanji,
  onOpenSentences
}: {
  lessonId: number;
  passedFull: boolean;
  count: number;
  onFull: () => void;
  onOpenKanji: (id: number) => void;
  onOpenSentences: (id: number) => void;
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
          onClick={() => onOpenKanji(lessonId)}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold"
        >
          <PenTool className="h-4 w-4 text-[var(--ux-accent)]" /> Kanji
        </button>
        <button
          type="button"
          onClick={() => onOpenSentences(lessonId)}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold"
        >
          <Languages className="h-4 w-4 text-[var(--ux-accent)]" /> 15 Câu dịch
        </button>
      </div>
    </>
  );
}

function ChunkListPanel({
  chunks,
  passedJa,
  passedVi,
  onStart
}: {
  chunks: readonly VocabChunk[];
  passedJa: ReadonlySet<number>;
  passedVi: ReadonlySet<number>;
  onStart: (chunk: VocabChunk) => void;
}) {
  return (
    <div className="space-y-2">
      {chunks.map((c) => (
        <ChunkCard
          key={c.chunkIndex}
          chunk={c}
          passedJaToVi={passedJa.has(c.chunkIndex)}
          passedViToJa={passedVi.has(c.chunkIndex)}
          onStart={onStart}
        />
      ))}
    </div>
  );
}

function VocabStepPanel({
  lesson,
  vocab,
  props
}: {
  lesson: LessonMeta;
  vocab: readonly VocabItem[];
  props: LessonDetailScreenProps;
}) {
  const chunks = buildVocabChunks(vocab);
  const passedJa = new Set(props.progress?.passedChunksJaToVi ?? []);
  const passedVi = new Set(props.progress?.passedChunksViToJa ?? []);
  return (
    <div className="space-y-4">
      <LessonVocabKanjiPreview
        lessonId={lesson.id}
        vocab={vocab}
        showKanji={props.showKanji}
        showFurigana={props.db.settings.defaultShowFurigana}
        onOpenKanji={() => props.onOpenKanji(lesson.id)}
      />
      <StudyConfigBar
        direction={props.direction}
        shuffle={props.shuffle}
        showKanji={props.showKanji}
        onChangeDirection={props.onChangeDirection}
        onToggleShuffle={props.onToggleShuffle}
        onToggleKanji={props.onToggleKanji}
      />
      <VocabQuickLinks
        lessonId={lesson.id}
        passedFull={props.progress?.passedFullLesson ?? false}
        count={vocab.length}
        onFull={props.onStartFullLesson}
        onOpenKanji={props.onOpenKanji}
        onOpenSentences={props.onOpenSentences}
      />
      <ChunkListPanel
        chunks={chunks}
        passedJa={passedJa}
        passedVi={passedVi}
        onStart={props.onStartChunk}
      />
    </div>
  );
}

function StepContent({
  step,
  lesson,
  vocab,
  props
}: {
  step: 1 | 2 | 3;
  lesson: LessonMeta;
  vocab: readonly VocabItem[];
  props: LessonDetailScreenProps;
}) {
  const guide = getLessonGuide(lesson.id);
  const showFuri = props.db.settings.defaultShowFurigana;
  if (step === 1) return <VocabStepPanel lesson={lesson} vocab={vocab} props={props} />;
  if (step === 2 && guide)
    return (
      <GrammarAndTrapsStep
        guide={guide}
        showFurigana={showFuri}
        learnedGrammarIds={props.db.learnedGrammarIds}
        passedCheckpointIds={props.db.passedGrammarCheckpointIds}
        masteredVerbLessons={props.db.masteredVerbLessons}
        completedReadingIds={props.db.completedReadingIds}
        passedTrapDrillIds={props.db.passedTrapDrillIds}
        onToggleGrammarLearned={props.onToggleGrammarLearned}
        onCheckpointPassed={props.onCheckpointPassed}
        onMasterVerbLesson={props.onMasterVerbLesson}
        onCompleteReading={props.onCompleteReading}
        onPassTrapDrill={props.onPassTrapDrill}
        onQuickNote={props.onQuickNote}
      />
    );
  return (
    <LessonPassStep
      lessonId={lesson.id}
      db={props.db}
      progress={props.progress}
      onOpenExam={props.onOpenExam}
      onPassLessonTest={props.onPassLessonTest}
    />
  );
}

export function LessonDetailScreen(props: LessonDetailScreenProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const lesson = LESSONS.find((l) => l.id === props.lessonId) ?? LESSONS[0];
  const guide = getLessonGuide(lesson.id);
  const vocab = getVocabByLesson(lesson.id);
  const openNote = () =>
    props.onQuickNote({
      anchorType: 'lesson',
      anchorId: `lesson-${lesson.id}`,
      lessonId: lesson.id,
      defaultTitle: `Ghi chú ${lesson.title}`
    });

  return (
    <div className="space-y-4">
      <header className="space-y-2.5">
        <LessonHeaderBar
          lesson={lesson}
          hoursLabel={guide?.estimatedHoursLabel ?? '3–5g'}
          showFurigana={props.db.settings.defaultShowFurigana}
          onBack={props.onBack}
          onToggleFurigana={props.onToggleFurigana}
          onQuickNote={openNote}
          onOpenKaiwa={() => props.onOpenKaiwa(lesson.id)}
        />
        <StepTabStrip step={step} onStep={setStep} />
        <LessonSyncBar
          lessonId={lesson.id}
          step={step}
          progress={props.progress}
          completedUnitIds={props.completedUnitIds}
          onToggleUnits={props.onToggleUnits}
        />
      </header>
      <StepContent step={step} lesson={lesson} vocab={vocab} props={props} />
    </div>
  );
}
