import type { VocabChunk } from '../../core/session/chunk-builder';
import { getLessonGuide } from '../../data/guides';
import type { LessonMeta } from '../../data/lessons';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { GrammarOnlyPanel } from './GrammarTabPanel';
import { LessonGrammarWorkbookPanel } from './LessonGrammarWorkbookPanel';
import { LessonKanjiInlinePanel } from './LessonKanjiInlinePanel';
import { LessonPassStep } from './LessonPassStep';
import { LessonReadingPanel } from './LessonReadingPanel';
import { LessonSentencesInlinePanel } from './LessonSentencesInlinePanel';
import { LessonTrapDrillPanel } from './LessonTrapDrillPanel';
import { LessonVerbTrainer } from './LessonVerbTrainer';
import { LessonVocabStepPanel } from './LessonVocabStepPanel';
import type { LessonSectionId } from './lesson-sections';

export interface LessonDetailScreenProps {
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

function VocabOrKanjiView({
  sectionId,
  lessonId,
  vocab,
  props,
  onSelectSection
}: {
  sectionId: 'vocab' | 'kanji';
  lessonId: number;
  vocab: readonly VocabItem[];
  props: LessonDetailScreenProps;
  onSelectSection: (s: LessonSectionId) => void;
}) {
  const { db, progress } = props;
  if (sectionId === 'vocab') {
    return (
      <LessonVocabStepPanel
        lessonId={lessonId}
        db={db}
        progress={progress}
        vocab={vocab}
        direction={props.direction}
        shuffle={props.shuffle}
        showKanji={props.showKanji}
        onChangeDirection={props.onChangeDirection}
        onToggleShuffle={props.onToggleShuffle}
        onToggleKanji={props.onToggleKanji}
        onStartChunk={props.onStartChunk}
        onStartFullLesson={props.onStartFullLesson}
        onJumpKanjiSection={() => onSelectSection('kanji')}
      />
    );
  }
  return (
    <LessonKanjiInlinePanel
      lessonId={lessonId}
      romajiEnabled={db.settings.romajiImeEnabled}
      isKanjiPassed={Boolean(progress?.passedKanji)}
      onRecordKanji={props.onRecordKanji ?? (() => {})}
      onLessonKanjiPassed={props.onLessonKanjiPassed ?? (() => {})}
      onOpenFullKanjiHub={() => props.onOpenKanji(lessonId, 'exercise')}
    />
  );
}

function GrammarOrWorkbookView({
  sectionId,
  lessonId,
  props
}: {
  sectionId: 'grammar' | 'workbook';
  lessonId: number;
  props: LessonDetailScreenProps;
}) {
  const { db } = props;
  const guide = getLessonGuide(lessonId);
  if (sectionId === 'grammar' && guide) {
    return (
      <GrammarOnlyPanel
        guide={guide}
        showFurigana={db.settings.defaultShowFurigana}
        learnedGrammarIds={db.learnedGrammarIds}
        passedCheckpointIds={db.passedGrammarCheckpointIds}
        onToggleGrammarLearned={props.onToggleGrammarLearned}
        onCheckpointPassed={props.onCheckpointPassed}
        onQuickNote={props.onQuickNote}
      />
    );
  }
  return (
    <div className="space-y-4">
      <LessonGrammarWorkbookPanel lessonId={lessonId} onQuickNote={props.onQuickNote} />
      <LessonTrapDrillPanel
        lessonId={lessonId}
        passedTrapIds={db.passedTrapDrillIds ?? []}
        onPassTrap={props.onPassTrapDrill}
      />
    </div>
  );
}

function PracticeDrillView({
  sectionId,
  lessonId,
  props
}: {
  sectionId: 'sentences' | 'verbs' | 'reading';
  lessonId: number;
  props: LessonDetailScreenProps;
}) {
  const { db, progress } = props;
  if (sectionId === 'sentences') {
    return (
      <LessonSentencesInlinePanel
        lessonId={lessonId}
        romajiEnabled={db.settings.romajiImeEnabled}
        passedSentenceIds={progress?.passedSentenceIds ?? []}
        onPassedSentence={props.onPassedSentence ?? (() => {})}
        onOpenFullTranslateHub={() => props.onOpenSentences(lessonId)}
      />
    );
  }
  if (sectionId === 'verbs') {
    return (
      <LessonVerbTrainer
        lessonId={lessonId}
        isMastered={(db.masteredVerbLessons ?? []).includes(lessonId)}
        onMastered={props.onMasterVerbLesson}
        onQuickNote={props.onQuickNote}
      />
    );
  }
  return (
    <LessonReadingPanel
      lessonId={lessonId}
      showFurigana={db.settings.defaultShowFurigana}
      completedReadingIds={db.completedReadingIds ?? []}
      onCompleteReading={props.onCompleteReading}
      onQuickNote={props.onQuickNote}
    />
  );
}

/**
 * Renders the active separated section inside LessonDetailScreen.
 */
export function LessonSectionContent({
  sectionId,
  lesson,
  vocab,
  props,
  onSelectSection
}: {
  sectionId: LessonSectionId;
  lesson: LessonMeta;
  vocab: readonly VocabItem[];
  props: LessonDetailScreenProps;
  onSelectSection: (s: LessonSectionId) => void;
}) {
  if (sectionId === 'vocab' || sectionId === 'kanji') {
    return (
      <VocabOrKanjiView
        sectionId={sectionId}
        lessonId={lesson.id}
        vocab={vocab}
        props={props}
        onSelectSection={onSelectSection}
      />
    );
  }
  if (sectionId === 'grammar' || sectionId === 'workbook') {
    return <GrammarOrWorkbookView sectionId={sectionId} lessonId={lesson.id} props={props} />;
  }
  if (sectionId === 'pass') {
    return (
      <LessonPassStep {...props} lessonId={lesson.id} db={props.db} progress={props.progress} />
    );
  }
  return <PracticeDrillView sectionId={sectionId} lessonId={lesson.id} props={props} />;
}
