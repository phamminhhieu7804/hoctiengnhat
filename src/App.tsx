import { useEffect } from 'react';
import { ActiveOverlayView, TabContentView } from './AppRoutes';
import { NavShell } from './components/NavShell';
import { getLessonCompletionSummary } from './core/planner/progress-sync';
import { QuickNoteDrawer } from './features/notes/QuickNoteDrawer';
import { useAppRouteController } from './hooks/useAppRouteController';

function syncDocumentTheme(theme: 'light' | 'dark'): void {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#07080d' : '#f5f5f7');
}

type Controller = ReturnType<typeof useAppRouteController>;

function getCompletedLessonsCount(
  lessonProgress: Controller['store']['state']['lessonProgress'],
  syncedCompletedUnitIds: readonly string[]
): number {
  const completedSet = new Set(syncedCompletedUnitIds);
  let count = 0;
  for (let id = 1; id <= 25; id++) {
    if (getLessonCompletionSummary(id, lessonProgress[id], completedSet).isComplete) count++;
  }
  return count;
}

function AppShellView({ app }: { app: Controller }) {
  const { state } = app.store;
  const p = app.routeProps;
  const hasOverlay = Boolean(
    p.activeSession ||
    p.activeExamId ||
    p.activeExamPaper ||
    p.introOpen ||
    p.selectedLessonId !== null
  );
  const isFocusMode = Boolean(p.activeSession || p.activeExamId || p.activeExamPaper);
  const toggleTheme = () =>
    app.store.updateSettings({ theme: state.settings.theme === 'dark' ? 'light' : 'dark' });

  return (
    <>
      <NavShell
        activeTab={p.activeTab}
        onChangeTab={(t) => {
          p.onSetTab(t);
          app.resetOverlays();
        }}
        isDark={state.settings.theme === 'dark'}
        onToggleTheme={toggleTheme}
        currentStreak={app.streak.currentStreak}
        completedLessonsCount={getCompletedLessonsCount(
          state.lessonProgress,
          app.syncedCompletedUnitIds
        )}
        dueCount={app.dueVocab.length}
        mistakeCount={state.mistakeLogs.filter((m) => !m.resolved).length}
        focusMode={isFocusMode}
        onOpenQuickNote={() => p.onOpenNote()}
      >
        {hasOverlay ? <ActiveOverlayView p={p} /> : <TabContentView p={p} />}
      </NavShell>
      <QuickNoteDrawer
        open={app.noteState.open}
        target={app.noteState.target}
        editingNote={app.noteState.editing}
        defaultImeEnabled={state.settings.romajiImeEnabled}
        onClose={() => app.setNoteState((n) => ({ ...n, open: false }))}
        onSave={app.store.saveNote}
      />
    </>
  );
}

export default function App() {
  const app = useAppRouteController();
  const { state, loaded } = app.store;
  useEffect(() => syncDocumentTheme(state.settings.theme), [state.settings.theme]);
  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--ux-page)] text-sm font-bold text-[var(--ux-ink-2)]">
        Đang tải...
      </div>
    );
  }
  return <AppShellView app={app} />;
}
