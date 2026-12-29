import { buildJlptMockPapers } from './core/exam/jlpt-n5-generator';
import {
  buildCumulativePlacementExam,
  buildLessonPlacementExam,
  getPlacementChecklist
} from './core/exam/jlpt-placement-builder';
import type { VocabChunk } from './core/session/chunk-builder';
import type { CreateSessionOptions } from './core/session/session-machine';
import { EXAM_MAP } from './data/exams';
import { JLPT_2024_07_REFERENCE_EXAM } from './data/exams/jlpt-2024-reference';
import { ALL_VOCAB, getVocabByLesson } from './data/vocab';
import { LessonDetailScreen } from './features/lessons/LessonDetailScreen';
import { LessonIntroScreen } from './features/lessons/LessonIntroScreen';
import { ExamRunnerScreen } from './features/practice/ExamRunnerScreen';
import { StudySessionScreen } from './features/study/StudySessionScreen';
import type { useStudyStore } from './hooks/useStudyStore';
import type { ExamPaper } from './types/exam';
import type { ActiveNoteTarget, AppTab } from './types/navigation';
import type { StudyNote } from './types/notes';
import type { SchedulePlanResult } from './types/planner';
import type { StudySessionState } from './types/session';
import type { StreakSummary } from './types/streak';
import type { StudyDirection } from './types/vocab';

export { TabContentView } from './AppTabRoutes';

export interface ActiveSessionConfig {
  readonly title: string;
  readonly options: CreateSessionOptions;
}
export interface PracticeRouteState {
  readonly subTab: 'srs' | 'kanji' | 'translate' | 'conjugate' | 'kaiwa' | 'exams';
  readonly lessonId?: number;
  readonly kanjiMode?: 'study' | 'exercise' | 'quiz' | 'radicals';
}
export interface MainRouteProps {
  store: ReturnType<typeof useStudyStore>;
  activeTab: AppTab;
  selectedLessonId: number | null;
  introOpen: boolean;
  activeExamId: string | null;
  activeExamPaper: ExamPaper | null;
  activeSession: ActiveSessionConfig | null;
  practiceRoute: PracticeRouteState;
  direction: StudyDirection;
  shuffle: boolean;
  showKanji: boolean;
  todayKey: string;
  dueVocab: typeof ALL_VOCAB;
  syncedCompletedUnitIds: readonly string[];
  plan: SchedulePlanResult;
  streak: StreakSummary;
  onSetTab: (t: AppTab) => void;
  onSetLesson: (id: number | null) => void;
  onSetIntro: (open: boolean) => void;
  onSetExam: (id: string | null) => void;
  onStartExamPaper: (paper: ExamPaper | null) => void;
  onSetSession: (s: ActiveSessionConfig | null) => void;
  onSetPracticeRoute: (r: PracticeRouteState) => void;
  onSetDirection: (d: StudyDirection) => void;
  onToggleShuffle: () => void;
  onToggleKanji: () => void;
  onOpenNote: (target?: ActiveNoteTarget, existing?: StudyNote) => void;
  onSessionCompleted: (s: StudySessionState) => void;
}

function makeLessonActions(p: MainRouteProps, lid: number) {
  const { state } = p.store;
  const openPr = (
    subTab: 'kanji' | 'translate',
    kanjiMode?: 'study' | 'exercise' | 'quiz' | 'radicals'
  ) => {
    p.onSetLesson(null);
    p.onSetPracticeRoute({ subTab, lessonId: lid, kanjiMode });
    p.onSetTab('practice');
  };
  const makeSession = (
    title: string,
    mode: 'chunk' | 'full-lesson',
    chunkIndex: number | null,
    items: typeof ALL_VOCAB
  ) =>
    p.onSetSession({
      title,
      options: {
        lessonId: lid,
        chunkIndex,
        mode,
        direction: p.direction,
        shuffle: p.shuffle,
        showKanji: p.showKanji,
        items
      }
    });
  return {
    openPr,
    onChunk: (c: VocabChunk) =>
      makeSession(
        c.chunkIndex < 0 ? `Bài ${lid} • ${c.label}` : `Bài ${lid} • Nhóm ${c.chunkIndex + 1}`,
        'chunk',
        c.chunkIndex < 0 ? null : c.chunkIndex,
        c.items
      ),
    onFull: () => makeSession(`Bài ${lid} • Tổng hợp`, 'full-lesson', null, getVocabByLesson(lid)),
    toggleFuri: () =>
      p.store.updateSettings({ defaultShowFurigana: !state.settings.defaultShowFurigana })
  };
}

function LessonDetailRoute({ p, lid }: { p: MainRouteProps; lid: number }) {
  const { state } = p.store;
  const act = makeLessonActions(p, lid);
  const dayTarget = p.plan.days[p.todayKey]?.availableMinutes ?? 60;
  return (
    <LessonDetailScreen
      lessonId={lid}
      db={state}
      progress={state.lessonProgress[lid]}
      completedUnitIds={p.syncedCompletedUnitIds}
      direction={p.direction}
      shuffle={p.shuffle}
      showKanji={p.showKanji}
      onBack={() => p.onSetLesson(null)}
      onChangeDirection={p.onSetDirection}
      onToggleShuffle={p.onToggleShuffle}
      onToggleKanji={p.onToggleKanji}
      onToggleFurigana={act.toggleFuri}
      onStartChunk={act.onChunk}
      onStartFullLesson={act.onFull}
      onOpenKanji={(_lid, mode) => act.openPr('kanji', mode)}
      onOpenSentences={() => act.openPr('translate')}
      onOpenExam={p.onSetExam}
      onStartPlacementTest={(id) => p.onStartExamPaper(buildLessonPlacementExam(id, id))}
      onQuickNote={p.onOpenNote}
      onToggleUnits={(ids, done, mins) =>
        p.store.toggleUnitsBatch(ids, done, mins, p.todayKey, dayTarget)
      }
      onToggleGrammarLearned={p.store.toggleGrammarLearned}
      onCheckpointPassed={p.store.markGrammarCheckpointPassed}
      onMasterVerbLesson={p.store.markVerbLessonMastered}
      onCompleteReading={p.store.markReadingCompleted}
      onPassTrapDrill={p.store.markTrapDrillPassed}
      onPassLessonTest={p.store.markLessonTestPassed}
      onRecordKanji={p.store.recordKanjiAnswer}
      onLessonKanjiPassed={p.store.markLessonKanjiPassed}
      onPassedSentence={p.store.markSentencePassed}
    />
  );
}

function IntroRoute({ p, dayTarget }: { p: MainRouteProps; dayTarget: number }) {
  const doneIds = p.syncedCompletedUnitIds;
  const introIds = ['u-0-kana', 'u-0-mora', 'u-0-pitch'];
  const isDone = introIds.every((id) => doneIds.includes(id));
  const markAll = () => {
    const missing = introIds.filter((id) => !doneIds.includes(id));
    p.store.toggleUnitsBatch(
      missing.length ? missing : introIds,
      missing.length > 0,
      60,
      p.todayKey,
      dayTarget
    );
  };
  return (
    <LessonIntroScreen
      isCompleted={isDone}
      onBack={() => p.onSetIntro(false)}
      onMarkComplete={markAll}
    />
  );
}

function buildReshuffledRetryPaper(exam: ExamPaper): ExamPaper | null {
  if (exam.placementSourceLesson) {
    return buildLessonPlacementExam(
      exam.placementSourceLesson,
      exam.placementGoalLesson,
      (exam.placementVariant ?? 0) + 1
    );
  }
  const jm = exam.id.match(/^exam-jump-(\d+)-to-(\d+)-v(\d+)/);
  if (jm) {
    return buildCumulativePlacementExam(Number(jm[1]), Number(jm[2]), Number(jm[3]) + 1);
  }
  const m = exam.id.match(/^exam-jlpt-gen-(\d+)-set-(\d+)/);
  if (exam.category === 'mock-jlpt-n5' && m) {
    const scope = Number(m[1]);
    const setIdx = Number(m[2]);
    return buildJlptMockPapers(scope, (exam.mockMixSeed ?? 0) + 1)[setIdx - 1] ?? null;
  }
  return null;
}

function ExamOverlayRoute({
  p,
  exam,
  dayTarget
}: {
  p: MainRouteProps;
  exam: ExamPaper;
  dayTarget: number;
}) {
  const { state } = p.store;
  const nextId =
    exam.placementGoalLesson !== undefined
      ? getPlacementChecklist(
          state.passedLessonTestIds ?? [],
          state.lessonProgress,
          exam.placementGoalLesson
        ).nextLessonId
      : null;
  const retryFresh = buildReshuffledRetryPaper(exam);
  return (
    <ExamRunnerScreen
      key={exam.id}
      paper={exam}
      romajiEnabled={state.settings.romajiImeEnabled}
      nextPlacementLessonId={nextId}
      onStartNextPlacement={() => {
        if (nextId) p.onStartExamPaper(buildLessonPlacementExam(nextId, exam.placementGoalLesson));
      }}
      onRetryFresh={retryFresh ? () => p.onStartExamPaper(retryFresh) : undefined}
      onBack={() => {
        p.onSetExam(null);
        p.onStartExamPaper(null);
      }}
      onSubmitAttempt={(a, m) => {
        p.store.recordExamAttempt(a, m);
        if (a.passed && exam.placementSourceLesson) {
          p.store.passPlacementLesson(exam.placementSourceLesson, exam.placementGoalLesson);
        } else if (a.passed && exam.targetUnlockLesson) {
          p.store.unlockLessonViaPlacement(exam.targetUnlockLesson);
        }
        p.store.logStudyMinutes(
          Math.max(5, Math.round(a.durationSeconds / 60)),
          0,
          p.todayKey,
          dayTarget
        );
      }}
    />
  );
}

export function ActiveOverlayView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  const byId =
    p.activeExamId === JLPT_2024_07_REFERENCE_EXAM.id
      ? JLPT_2024_07_REFERENCE_EXAM
      : p.activeExamId
        ? EXAM_MAP.get(p.activeExamId)
        : undefined;
  const exam = p.activeExamPaper ?? byId;
  const dayTarget = p.plan.days[p.todayKey]?.availableMinutes ?? 60;
  if (p.activeSession)
    return (
      <StudySessionScreen
        title={p.activeSession.title}
        options={p.activeSession.options}
        romajiEnabled={state.settings.romajiImeEnabled}
        autoPlayAudio={state.settings.autoPlayAudio}
        strictnessLesson={state.settings.strictnessMode === 'lesson'}
        onToggleStrictness={() =>
          p.store.updateSettings({
            strictnessMode: state.settings.strictnessMode === 'lesson' ? 'group' : 'lesson'
          })
        }
        onExit={() => p.onSetSession(null)}
        onCardGraded={p.store.recordVocabAnswer}
        onLessonMistakeReset={p.store.resetLessonChunks}
        onSessionCompleted={p.onSessionCompleted}
      />
    );
  if (exam) return <ExamOverlayRoute p={p} exam={exam} dayTarget={dayTarget} />;
  if (p.introOpen) return <IntroRoute p={p} dayTarget={dayTarget} />;
  if (p.selectedLessonId !== null) return <LessonDetailRoute p={p} lid={p.selectedLessonId} />;
  return null;
}
