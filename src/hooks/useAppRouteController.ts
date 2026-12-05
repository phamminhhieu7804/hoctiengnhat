import { useMemo, useState } from 'react';
import { getTodayDateKey } from '../core/planner/date-utils';
import { mergeSyncedCompletedUnits } from '../core/planner/progress-sync';
import { generateStudySchedule } from '../core/planner/schedule-engine';
import { buildCurriculumCatalog } from '../core/planner/unit-catalog';
import { isVocabDueForReview } from '../core/srs/srs-scheduler';
import { calculateStreakSummary } from '../core/streak/streak-engine';
import { ALL_VOCAB } from '../data/vocab';
import type { ActiveSessionConfig, MainRouteProps, PracticeRouteState } from '../AppRoutes';
import type { ActiveNoteTarget, AppTab } from '../types/navigation';
import type { ExamPaper } from '../types/exam';
import type { StudyNote } from '../types/notes';
import type { StudySessionState } from '../types/session';
import type { StudyDirection } from '../types/vocab';
import { useStudyStore } from './useStudyStore';

function handleSessionDone(
  store: ReturnType<typeof useStudyStore>,
  s: StudySessionState,
  dir: StudyDirection,
  todayKey: string,
  dayTarget: number
) {
  if (s.lessonId !== null && s.chunkIndex !== null)
    store.markChunkPassed(s.lessonId, s.chunkIndex, dir === 'vi-to-ja' ? 'vi-to-ja' : 'ja-to-vi');
  else if (s.lessonId !== null && s.mode === 'full-lesson') store.markFullLessonPassed(s.lessonId);
  store.logStudyMinutes(
    Math.max(5, Math.round(s.queue.length * 0.6)),
    s.mode === 'srs-review' ? s.queue.length : 0,
    todayKey,
    dayTarget
  );
}

function useAppWorkspace(todayKey: string) {
  const store = useStudyStore();
  const { state } = store;
  const dueVocab = useMemo(
    () => ALL_VOCAB.filter((v) => isVocabDueForReview(state.vocabProgress[v.id], Date.now())),
    [state.vocabProgress]
  );
  const catalog = useMemo(
    () => buildCurriculumCatalog(state.scheduleConfig.includeIntroLesson, state.lessonProgress),
    [state.scheduleConfig.includeIntroLesson, state.lessonProgress]
  );
  const syncedCompletedUnitIds = useMemo(() => mergeSyncedCompletedUnits(state), [state]);
  const plan = useMemo(
    () =>
      generateStudySchedule(
        catalog,
        syncedCompletedUnitIds,
        dueVocab.length,
        state.scheduleConfig,
        todayKey
      ),
    [catalog, syncedCompletedUnitIds, dueVocab.length, state.scheduleConfig, todayKey]
  );
  const streak = useMemo(
    () =>
      calculateStreakSummary(
        state.dailyLogs,
        state.scheduleConfig,
        state.bonusFreezeTokens,
        todayKey
      ),
    [state.dailyLogs, state.scheduleConfig, state.bonusFreezeTokens, todayKey]
  );
  return { store, dueVocab, syncedCompletedUnitIds, plan, streak };
}

function useNavUiState() {
  const [activeTab, setActiveTab] = useState<AppTab>('today');
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
  const [introOpen, setIntroOpen] = useState(false);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [activeExamPaper, setActiveExamPaper] = useState<ExamPaper | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveSessionConfig | null>(null);
  const [practiceRoute, setPracticeRoute] = useState<PracticeRouteState>({ subTab: 'srs' });
  const [direction, setDirection] = useState<StudyDirection>('mixed');
  const [shuffle, setShuffle] = useState(true);
  const [showKanji, setShowKanji] = useState(true);
  const [noteState, setNoteState] = useState<{
    open: boolean;
    target: ActiveNoteTarget | null;
    editing: StudyNote | null;
  }>({ open: false, target: null, editing: null });
  return {
    activeTab,
    setActiveTab,
    selectedLessonId,
    setSelectedLessonId,
    introOpen,
    setIntroOpen,
    activeExamId,
    setActiveExamId,
    activeExamPaper,
    setActiveExamPaper,
    activeSession,
    setActiveSession,
    practiceRoute,
    setPracticeRoute,
    direction,
    setDirection,
    shuffle,
    setShuffle,
    showKanji,
    setShowKanji,
    noteState,
    setNoteState
  };
}

type WorkspaceState = ReturnType<typeof useAppWorkspace>;
type NavUi = ReturnType<typeof useNavUiState>;

function buildRouteHandlers(ws: WorkspaceState, ui: NavUi, todayKey: string) {
  return {
    onSetTab: ui.setActiveTab,
    onSetLesson: ui.setSelectedLessonId,
    onSetIntro: ui.setIntroOpen,
    onSetExam: ui.setActiveExamId,
    onStartExamPaper: ui.setActiveExamPaper,
    onSetSession: ui.setActiveSession,
    onSetPracticeRoute: ui.setPracticeRoute,
    onSetDirection: ui.setDirection,
    onToggleShuffle: () => ui.setShuffle((s) => !s),
    onToggleKanji: () => ui.setShowKanji((k) => !k),
    onOpenNote: (t?: ActiveNoteTarget, ex?: StudyNote) =>
      ui.setNoteState({
        open: true,
        target: t ?? { anchorType: 'general', anchorId: 'general', lessonId: ui.selectedLessonId },
        editing: ex ?? null
      }),
    onSessionCompleted: (s: StudySessionState) =>
      handleSessionDone(
        ws.store,
        s,
        ui.direction,
        todayKey,
        ws.plan.days[todayKey]?.availableMinutes ?? 60
      )
  };
}

function buildRouteProps(ws: WorkspaceState, ui: NavUi, todayKey: string): MainRouteProps {
  return {
    store: ws.store,
    activeTab: ui.activeTab,
    selectedLessonId: ui.selectedLessonId,
    introOpen: ui.introOpen,
    activeExamId: ui.activeExamId,
    activeExamPaper: ui.activeExamPaper,
    activeSession: ui.activeSession,
    practiceRoute: ui.practiceRoute,
    direction: ui.direction,
    shuffle: ui.shuffle,
    showKanji: ui.showKanji,
    todayKey,
    dueVocab: ws.dueVocab,
    syncedCompletedUnitIds: ws.syncedCompletedUnitIds,
    plan: ws.plan,
    streak: ws.streak,
    ...buildRouteHandlers(ws, ui, todayKey)
  };
}

export function useAppRouteController() {
  const todayKey = getTodayDateKey();
  const ws = useAppWorkspace(todayKey);
  const ui = useNavUiState();
  const resetOverlays = () => {
    ui.setSelectedLessonId(null);
    ui.setIntroOpen(false);
    ui.setActiveExamId(null);
    ui.setActiveExamPaper(null);
    ui.setActiveSession(null);
  };
  return {
    ...ws,
    routeProps: buildRouteProps(ws, ui, todayKey),
    noteState: ui.noteState,
    setNoteState: ui.setNoteState,
    resetOverlays
  };
}
