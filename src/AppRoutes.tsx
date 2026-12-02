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
  readonly subTab: 'srs' | 'kanji' | 'translate' | 'conjugate' | 'exams';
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
  return {
    openPr: (subTab: 'kanji' | 'translate') => {
      p.onSetLesson(null);
      p.onSetPracticeRoute({ subTab, lessonId: lid });
      p.onSetTab('practice');
    },
    onChunk: (c: VocabChunk) =>
      p.onSetSession({
        title: `Bài ${lid} • Nhóm ${c.chunkIndex + 1}`,
        options: {
          lessonId: lid,
          chunkIndex: c.chunkIndex,
          mode: 'chunk',
          direction: p.direction,
          shuffle: p.shuffle,
          showKanji: p.showKanji,
          items: c.items
        }
      }),
    onFull: () =>
      p.onSetSession({
        title: `Bài ${lid} • Tổng hợp`,
        options: {
          lessonId: lid,
          chunkIndex: null,
          mode: 'full-lesson',
          direction: p.direction,
          shuffle: p.shuffle,
          showKanji: p.showKanji,
          items: getVocabByLesson(lid)
        }
      }),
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
      onOpenExam={p.onSetExam}
      onQuickNote={p.onOpenNote}
      onUpdateAiConfig={p.store.updateAiConfig}
      onToggleUnits={(ids, done, mins) =>
        p.store.toggleUnitsBatch(ids, done, mins, p.todayKey, dayTarget)
      }
      onToggleGrammarLearned={p.store.toggleGrammarLearned}
      onCheckpointPassed={p.store.markGrammarCheckpointPassed}
    />
  );
}

function IntroRoute({ p, dayTarget }: { p: MainRouteProps; dayTarget: number }) {
  const doneIds = p.syncedCompletedUnitIds;
  const isDone = ['u-0-kana', 'u-0-mora', 'u-0-pitch'].every((id) => doneIds.includes(id));
  const markAll = () => {
    const missing = ['u-0-kana', 'u-0-mora', 'u-0-pitch'].filter((id) => !doneIds.includes(id));
    if (missing.length > 0) p.store.toggleUnitsBatch(missing, true, 60, p.todayKey, dayTarget);
    else
      p.store.toggleUnitsBatch(
        ['u-0-kana', 'u-0-mora', 'u-0-pitch'],
        false,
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
  const { state } = p.store;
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
      state={state}
      dueVocabCount={p.dueVocab.length}
      initialSubTab={p.practiceRoute.subTab}
      initialLesson={p.practiceRoute.lessonId}
      onStartDueReview={onDue}
      onRecordKanji={p.store.recordKanjiAnswer}
      onLessonKanjiPassed={p.store.markLessonKanjiPassed}
      onPassedSentence={p.store.markSentencePassed}
      onOpenExam={p.onSetExam}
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
        onCreateNote={(t) => p.onOpenNote(t)}
        onEditNote={(n) => p.onOpenNote(undefined, n)}
        onTogglePin={p.store.toggleNotePin}
        onDeleteNote={p.store.deleteNote}
        onToggleMistakeResolved={p.store.toggleMistakeResolved}
        onOpenExam={p.onSetExam}
      />
    );
  return (
    <AnalyticsStreakScreen
      db={state}
      streak={p.streak}
      totalEstimatedMinutes={p.plan.totalEstimatedMinutes}
      totalRemainingMinutes={p.plan.totalRemainingMinutes}
      onUpdateAiConfig={p.store.updateAiConfig}
      onToggleShowFurigana={() =>
        p.store.updateSettings({ defaultShowFurigana: !state.settings.defaultShowFurigana })
      }
      onToggleRomaji={() =>
        p.store.updateSettings({ romajiImeEnabled: !state.settings.romajiImeEnabled })
      }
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
      />
    );
  return <SecondaryTabView p={p} />;
}
