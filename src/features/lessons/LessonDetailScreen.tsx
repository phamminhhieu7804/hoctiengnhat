import { useState } from 'react';
import type { VocabChunk } from '../../core/session/chunk-builder';
import { getLessonGuide } from '../../data/guides';
import { LESSONS, type LessonMeta } from '../../data/lessons';
import { getVocabByLesson } from '../../data/vocab';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { LessonHeaderBar } from './LessonHeaderBar';
import { GrammarAndTrapsStep, LessonPassStep } from './LessonStepTabs';
import { LessonSyncBar } from './LessonSyncBar';
import { LessonVocabStepPanel } from './LessonVocabStepPanel';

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
  readonly onOpenKanji: (lessonId: number, mode?: 'study' | 'exercise') => void;
  readonly onOpenSentences: (lessonId: number) => void;
  readonly onOpenExam: (examId: string) => void;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
  readonly onToggleUnits: (unitIds: readonly string[], done: boolean, mins: number) => void;
  readonly onToggleGrammarLearned: (grammarId: string) => void;
  readonly onCheckpointPassed: (checkpointId: string, grammarIds: readonly string[]) => void;
  readonly onMasterVerbLesson: (lessonId: number) => void;
  readonly onCompleteReading: (readingId: string) => void;
  readonly onPassTrapDrill: (drillId: string) => void;
  readonly onPassLessonTest: (lessonId: number) => void;
  readonly onRecordKanji?: (char: string, isCorrect: boolean) => void;
  readonly onLessonKanjiPassed?: (lessonId: number) => void;
  readonly onPassedSentence?: (lessonId: number, sentenceId: string) => void;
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
  const { db, progress } = props;
  if (step === 1) {
    return <LessonVocabStepPanel {...props} lessonId={lesson.id} vocab={vocab} />;
  }
  if (step === 2 && guide) {
    return (
      <GrammarAndTrapsStep
        {...props}
        guide={guide}
        showFurigana={db.settings.defaultShowFurigana}
        learnedGrammarIds={db.learnedGrammarIds}
        passedCheckpointIds={db.passedGrammarCheckpointIds}
        masteredVerbLessons={db.masteredVerbLessons}
        completedReadingIds={db.completedReadingIds}
        passedTrapDrillIds={db.passedTrapDrillIds}
      />
    );
  }
  return <LessonPassStep {...props} lessonId={lesson.id} db={db} progress={progress} />;
}

/**
 * Full 3-step Lesson Detail screen with inline Vocab, Kanji drills, Sentences, Grammar workbook, Reading, and Pass test.
 */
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
