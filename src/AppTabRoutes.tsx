import {
  buildCumulativePlacementExam,
  buildLessonPlacementExam
} from './core/exam/jlpt-placement-builder';
import { AnalyticsStreakScreen } from './features/ai-analytics/AnalyticsStreakScreen';
import { JlptExamHubScreen } from './features/exams/JlptExamHubScreen';
import { HomeScreen } from './features/lessons/HomeScreen';
import { NotesHubScreen } from './features/notes/NotesHubScreen';
import { TodayPlannerScreen } from './features/planner/TodayPlannerScreen';
import { PracticeHubScreen } from './features/practice/PracticeHubScreen';
import type { MainRouteProps } from './AppRoutes';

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
      key={`${p.practiceRoute.subTab}-${p.practiceRoute.lessonId ?? 'all'}-${p.practiceRoute.kanjiMode ?? 'default'}`}
      state={p.store.state}
      dueVocabCount={p.dueVocab.length}
      initialSubTab={p.practiceRoute.subTab}
      initialLesson={p.practiceRoute.lessonId}
      initialKanjiMode={p.practiceRoute.kanjiMode}
      onChangeSubTab={(subTab) => p.onSetPracticeRoute({ ...p.practiceRoute, subTab })}
      onStartDueReview={onDue}
      onRecordKanji={p.store.recordKanjiAnswer}
      onLessonKanjiPassed={p.store.markLessonKanjiPassed}
      onPassedSentence={p.store.markSentencePassed}
      onOpenExam={p.onSetExam}
    />
  );
}

function InsightsRouteView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  const toggleSetting = (key: 'defaultShowFurigana' | 'romajiImeEnabled') =>
    p.store.updateSettings({ [key]: !state.settings[key] });
  const reviewWeakVocab = () => {
    p.onSetPracticeRoute({ subTab: 'srs' });
    if (p.dueVocab.length === 0) return p.onSetTab('practice');
    p.onSetSession({
      title: 'Ôn từ cần nhớ',
      options: {
        lessonId: null,
        chunkIndex: null,
        mode: 'srs-review',
        direction: p.direction,
        shuffle: true,
        showKanji: p.showKanji,
        items: p.dueVocab
      }
    });
  };
  return (
    <AnalyticsStreakScreen
      db={state}
      streak={p.streak}
      totalEstimatedMinutes={p.plan.totalEstimatedMinutes}
      totalRemainingMinutes={p.plan.totalRemainingMinutes}
      onUpdateSettings={p.store.updateSettings}
      onToggleShowFurigana={() => toggleSetting('defaultShowFurigana')}
      onToggleRomaji={() => toggleSetting('romajiImeEnabled')}
      onOpenNotes={() => p.onSetTab('notes')}
      onReviewMistakes={reviewWeakVocab}
      onImportDatabase={p.store.replaceDatabase}
    />
  );
}

function SecondaryTabView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  if (p.activeTab === 'exams')
    return <JlptExamHubScreen db={state} onStartPaper={p.onStartExamPaper} />;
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
  return <InsightsRouteView p={p} />;
}

function RoadmapTabView({ p }: { p: MainRouteProps }) {
  const { state } = p.store;
  return (
    <HomeScreen
      lessonProgress={state.lessonProgress}
      completedUnitIds={p.syncedCompletedUnitIds}
      activeStartLesson={state.activeStartLesson ?? 1}
      unlockedUpToLesson={state.unlockedUpToLesson ?? 1}
      passedLessonTestIds={state.passedLessonTestIds ?? []}
      onOpenIntro={() => p.onSetIntro(true)}
      onSelectLesson={p.onSetLesson}
      onOpenExam={p.onSetExam}
      onSelectStartLesson={p.store.setActiveStartLesson}
      onStartPlacementForLesson={(src, goal, variant) =>
        p.onStartExamPaper(buildLessonPlacementExam(src, goal, variant))
      }
      onStartCumulativePlacement={(from, goal, variant) =>
        p.onStartExamPaper(buildCumulativePlacementExam(from, goal, variant))
      }
      onOpenKaiwa={() => {
        p.onSetPracticeRoute({ subTab: 'kaiwa' });
        p.onSetTab('practice');
      }}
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
  if (p.activeTab === 'roadmap') return <RoadmapTabView p={p} />;
  return <SecondaryTabView p={p} />;
}
