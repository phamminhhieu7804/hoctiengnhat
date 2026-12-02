import { useEffect } from 'react';
import { ActiveOverlayView, TabContentView } from './AppRoutes';
import { NavShell } from './components/NavShell';
import { QuickNoteDrawer } from './features/notes/QuickNoteDrawer';
import { useAppRouteController } from './hooks/useAppRouteController';

function syncDocumentTheme(theme: 'light' | 'dark'): void {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#07080D' : '#F4F2EE');
}

type Controller = ReturnType<typeof useAppRouteController>;

function getCompletedLessonsCount(
  lessonProgress: Controller['store']['state']['lessonProgress']
): number {
  return Object.values(lessonProgress).filter(
    (l) => l.passedFullLesson || ((l.exam1BestScore ?? 0) >= 8 && (l.exam2BestScore ?? 0) >= 8)
  ).length;
}

function AppShellView({ app }: { app: Controller }) {
  const { state } = app.store;
  const p = app.routeProps;
  const hasOverlay = Boolean(
    p.activeSession || p.activeExamId || p.introOpen || p.selectedLessonId !== null
  );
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
        completedLessonsCount={getCompletedLessonsCount(state.lessonProgress)}
        dueCount={app.dueVocab.length}
        mistakeCount={state.mistakeLogs.filter((m) => !m.resolved).length}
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
