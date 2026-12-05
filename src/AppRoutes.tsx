import type { VocabChunk } from './core/session/chunk-builder';
import type { CreateSessionOptions } from './core/session/session-machine';
import { EXAM_MAP } from './data/exams';
import { ALL_VOCAB, getVocabByLesson } from './data/vocab';
import { AnalyticsStreakScreen } from './features/ai-analytics/AnalyticsStreakScreen';
import { HomeScreen } from './features/lessons/HomeScreen';
import { LessonDetailScreen } from './features/lessons/LessonDetailScreen';
import { LessonIntroScreen } from './features/lessons/LessonIntroScreen';
import { NotesHubScreen } from './features/notes/NotesHubScreen';
import { TodayPlannerScreen } from './features/planner/TodayPlannerScreen';
import { ExamRunnerScreen } from './features/practice/ExamRunnerScreen';
import { PracticeHubScreen } from './features/practice/PracticeHubScreen';
import { StudySessionScreen } from './features/study/StudySessionScreen';
import type { useStudyStore } from './hooks/useStudyStore';
import type { ActiveNoteTarget, AppTab } from './types/navigation';
import type { StudyNote } from './types/notes';
import type { SchedulePlanResult } from './types/planner';
import type { StudySessionState } from './types/session';
import type { StreakSummary } from './types/streak';
import type { StudyDirection } from './types/vocab';

export interface ActiveSessionConfig {
  readonly title: string;
  readonly options: CreateSessionOptions;
}
export interface PracticeRouteState {
  readonly subTab: 'srs' | 'kanji' | 'translate' | 'conjugate' | 'kaiwa' | 'exams';
  readonly lessonId?: number;
}
export interface MainRouteProps {
  store: ReturnType<typeof useStudyStore>;
  activeTab: AppTab;
  selectedLessonId: number | null;
  introOpen: boolean;
  activeExamId: string | null;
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
  const openPr = (subTab: 'kanji' | 'translate' | 'kaiwa') => {
    p.onSetLesson(null);
    p.onSetPracticeRoute({ subTab, lessonId: lid });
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
      makeSession(`Bài ${lid} • Nhóm ${c.chunkIndex + 1}`, 'chunk', c.chunkIndex, c.items),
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
      onOpenKanji={() => act.openPr('kanji')}
      onOpenSentences={() => act.openPr('translate')}
      onOpenKaiwa={() => act.openPr('kaiwa')}
      onOpenExam={p.onSetExam}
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

export function ActiveOverlayView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  const exam = p.activeExamId ? EXAM_MAP.get(p.activeExamId) : undefined;
  const dayTarget = p.plan.days[p.todayKey]?.availableMinutes ?? 60;
  if (p.activeSession)
    return (
      <StudySessionScreen
        title={p.activeSession.title}
        options={p.activeSession.options}
        romajiEnabled={state.settings.romajiImeEnabled}
        autoPlayAudio={state.settings.autoPlayAudio}
        strictnessLesson={state.settings.strictnessMode === 'lesson'}
        onExit={() => p.onSetSession(null)}
        onCardGraded={p.store.recordVocabAnswer}
        onLessonMistakeReset={p.store.resetLessonChunks}
        onSessionCompleted={p.onSessionCompleted}
      />
    );
  if (exam)
    return (
      <ExamRunnerScreen
        paper={exam}
        romajiEnabled={state.settings.romajiImeEnabled}
        onBack={() => p.onSetExam(null)}
        onSubmitAttempt={(a, m) => {
          p.store.recordExamAttempt(a, m);
          p.store.logStudyMinutes(
            Math.max(5, Math.round(a.durationSeconds / 60)),
            0,
            p.todayKey,
            dayTarget
          );
        }}
      />
    );
  if (p.introOpen) return <IntroRoute p={p} dayTarget={dayTarget} />;
  if (p.selectedLessonId !== null) return <LessonDetailRoute p={p} lid={p.selectedLessonId} />;
  return null;
}

function PracticeRouteView({ p }: { p: MainRouteProps }) {
  const onDue = () =>
    p.onSetSession({
      title: 'Ôn thẻ SRS đến hạn',
      options: {
        lessonId: null,
        chunkIndex: null,
        mode: 'srs-review',
        direction: p.direction,
        shuffle: p.shuffle,
        showKanji: p.showKanji,
        items: p.dueVocab
      }
    });
  return (
    <PracticeHubScreen
      key={`${p.practiceRoute.subTab}-${p.practiceRoute.lessonId ?? 'all'}`}
      state={p.store.state}
      dueVocabCount={p.dueVocab.length}
      initialSubTab={p.practiceRoute.subTab}
      initialLesson={p.practiceRoute.lessonId}
      onChangeSubTab={(subTab) => p.onSetPracticeRoute({ ...p.practiceRoute, subTab })}
      onStartDueReview={onDue}
      onRecordKanji={p.store.recordKanjiAnswer}
      onLessonKanjiPassed={p.store.markLessonKanjiPassed}
      onPassedSentence={p.store.markSentencePassed}
      onOpenExam={p.onSetExam}
      onUpdateAiConfig={p.store.updateAiConfig}
    />
  );
}

function SecondaryTabView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  if (p.activeTab === 'practice') return <PracticeRouteView p={p} />;
  if (p.activeTab === 'notes')
    return (
      <NotesHubScreen
        notes={state.notes}
        mistakes={state.mistakeLogs}
        onCreateNote={p.onOpenNote}
        onEditNote={(n) => p.onOpenNote(undefined, n)}
        onTogglePin={p.store.toggleNotePin}
        onDeleteNote={p.store.deleteNote}
        onToggleMistakeResolved={p.store.toggleMistakeResolved}
        onOpenExam={p.onSetExam}
      />
    );
  const toggleSetting = (key: 'defaultShowFurigana' | 'romajiImeEnabled') =>
    p.store.updateSettings({ [key]: !state.settings[key] });
  return (
    <AnalyticsStreakScreen
      db={state}
      streak={p.streak}
      totalEstimatedMinutes={p.plan.totalEstimatedMinutes}
      totalRemainingMinutes={p.plan.totalRemainingMinutes}
      onUpdateAiConfig={p.store.updateAiConfig}
      onToggleShowFurigana={() => toggleSetting('defaultShowFurigana')}
      onToggleRomaji={() => toggleSetting('romajiImeEnabled')}
      onImportBackup={p.store.replaceDatabase}
    />
  );
}

export function TabContentView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  const dayTarget = p.plan.days[p.todayKey]?.availableMinutes ?? 60;
  if (p.activeTab === 'today')
    return (
      <TodayPlannerScreen
        plan={p.plan}
        streak={p.streak}
        todayDateKey={p.todayKey}
        config={state.scheduleConfig}
        completedUnitIds={p.syncedCompletedUnitIds}
        dailyLogs={state.dailyLogs}
        loggedMinutesToday={state.dailyLogs[p.todayKey]?.studiedMinutes ?? 0}
        onUpdateWeeklyRule={p.store.updateWeeklyRule}
        onSetDateOverride={p.store.setDateOverride}
        onUpdateScheduleConfig={p.store.updateScheduleConfig}
        onToggleUnitCompleted={p.store.toggleUnitCompleted}
        onLogMinutes={(m) => p.store.logStudyMinutes(m, 0, p.todayKey, dayTarget)}
        onOpenLesson={(id) => (id === 0 ? p.onSetIntro(true) : p.onSetLesson(id))}
        onOpenExam={p.onSetExam}
        onOpenSrs={() => {
          p.onSetPracticeRoute({ subTab: 'srs' });
          p.onSetTab('practice');
        }}
      />
    );
  if (p.activeTab === 'roadmap')
    return (
      <HomeScreen
        lessonProgress={state.lessonProgress}
        completedUnitIds={p.syncedCompletedUnitIds}
        onOpenIntro={() => p.onSetIntro(true)}
        onSelectLesson={p.onSetLesson}
        onOpenExam={p.onSetExam}
        onOpenKaiwa={() => {
          p.onSetPracticeRoute({ subTab: 'kaiwa' });
          p.onSetTab('practice');
        }}
      />
    );
  return <SecondaryTabView p={p} />;
}
