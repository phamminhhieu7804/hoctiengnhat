import { useState } from 'react';
import { ArrowLeft, BookCheck, Eye, EyeOff, Languages, PenSquare, PenTool } from 'lucide-react';
import { buildVocabChunks, type VocabChunk } from '../../core/session/chunk-builder';
import { getLessonGuide } from '../../data/guides';
import { LESSONS, type LessonMeta } from '../../data/lessons';
import { getVocabByLesson } from '../../data/vocab';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { ChunkCard } from './ChunkCard';
import { DialogueCultureAiStep, GrammarAndTrapsStep, LessonExamsStep } from './LessonStepTabs';
import { LessonSyncBar } from './LessonSyncBar';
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
  readonly onOpenExam: (examId: string) => void;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
  readonly onUpdateAiConfig: (patch: Partial<StudyDatabaseState['aiConfig']>) => void;
  readonly onToggleUnits: (unitIds: readonly string[], done: boolean, mins: number) => void;
}

const STEP_TABS = [
  { id: 1 as const, label: '1. Từ vựng & Kanji' },
  { id: 2 as const, label: '2. Ngữ pháp & Bẫy' },
  { id: 3 as const, label: '3. Kaiwa & AI' },
  { id: 4 as const, label: '4. Kiểm tra (2 đề)' }
];

function HeaderActions({
  showFurigana,
  onToggleFurigana,
  onQuickNote
}: {
  showFurigana: boolean;
  onToggleFurigana: () => void;
  onQuickNote: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleFurigana}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-1.5 text-xs font-bold"
      >
        {showFurigana ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}{' '}
        Furigana
      </button>
      <button
        type="button"
        onClick={onQuickNote}
        className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent-soft)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent)]"
      >
        <PenSquare className="h-3.5 w-3.5" /> Ghi chú
      </button>
    </div>
  );
}

function HeaderTopBar({
  lesson,
  hoursLabel,
  showFurigana,
  onBack,
  onToggleFurigana,
  onQuickNote
}: {
  lesson: LessonMeta;
  hoursLabel: string;
  showFurigana: boolean;
  onBack: () => void;
  onToggleFurigana: () => void;
  onQuickNote: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại lộ trình"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <p className="text-[11px] font-bold uppercase text-[var(--ux-accent)]">
            {lesson.title} • {hoursLabel}
          </p>
          <h1 className="font-jp text-lg font-extrabold">{lesson.topic}</h1>
        </div>
      </div>
      <HeaderActions
        showFurigana={showFurigana}
        onToggleFurigana={onToggleFurigana}
        onQuickNote={onQuickNote}
      />
    </div>
  );
}

function StepTabStrip({
  step,
  onStep
}: {
  step: 1 | 2 | 3 | 4;
  onStep: (s: 1 | 2 | 3 | 4) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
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
      <div className="space-y-2">
        {chunks.map((c) => (
          <ChunkCard
            key={c.chunkIndex}
            chunk={c}
            passedJaToVi={passedJa.has(c.chunkIndex)}
            passedViToJa={passedVi.has(c.chunkIndex)}
            onStart={props.onStartChunk}
          />
        ))}
      </div>
    </div>
  );
}

function StepContent({
  step,
  lesson,
  vocab,
  props
}: {
  step: 1 | 2 | 3 | 4;
  lesson: LessonMeta;
  vocab: readonly VocabItem[];
  props: LessonDetailScreenProps;
}) {
  const guide = getLessonGuide(lesson.id);
  const showFuri = props.db.settings.defaultShowFurigana;
  if (step === 1) return <VocabStepPanel lesson={lesson} vocab={vocab} props={props} />;
  if (step === 2 && guide)
    return (
      <GrammarAndTrapsStep guide={guide} showFurigana={showFuri} onQuickNote={props.onQuickNote} />
    );
  if (step === 3 && guide)
    return (
      <DialogueCultureAiStep
        guide={guide}
        db={props.db}
        onUpdateAiConfig={props.onUpdateAiConfig}
      />
    );
  return (
    <LessonExamsStep lessonId={lesson.id} progress={props.progress} onOpenExam={props.onOpenExam} />
  );
}

export function LessonDetailScreen(props: LessonDetailScreenProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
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
        <HeaderTopBar
          lesson={lesson}
          hoursLabel={guide?.estimatedHoursLabel ?? '3–5g'}
          showFurigana={props.db.settings.defaultShowFurigana}
          onBack={props.onBack}
          onToggleFurigana={props.onToggleFurigana}
          onQuickNote={openNote}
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
