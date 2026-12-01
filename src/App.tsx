import { useEffect, useState } from 'react';
import { BottomNav, type MainTab } from './components/BottomNav';
import type { CreateSessionOptions } from './core/session/session-machine';
import { isVocabDueForReview } from './core/srs/srs-scheduler';
import { ALL_VOCAB, getVocabByLesson } from './data/vocab';
import { KanjiScreen } from './features/kanji/KanjiScreen';
import { HomeScreen } from './features/lessons/HomeScreen';
import { LessonDetailScreen } from './features/lessons/LessonDetailScreen';
import { StatsSettingsScreen } from './features/settings/StatsSettingsScreen';
import { StudySessionScreen } from './features/study/StudySessionScreen';
import { TranslationScreen } from './features/translation/TranslationScreen';
import { useStudyStore } from './hooks/useStudyStore';
import type { StudySessionState } from './types/session';
import type { StudyDirection, VocabItem } from './types/vocab';

interface ActiveSessionConfig {
  readonly title: string;
  readonly options: CreateSessionOptions;
}

function handleSessionCompletion(
  done: StudySessionState,
  markChunk: (lessonId: number, idx: number, dir: 'ja-to-vi' | 'vi-to-ja') => void,
  markFull: (lessonId: number) => void
) {
  if (done.lessonId === null) return;
  if (done.mode === 'chunk' && done.chunkIndex !== null) {
    if (done.directionSetting !== 'vi-to-ja') markChunk(done.lessonId, done.chunkIndex, 'ja-to-vi');
    if (done.directionSetting !== 'ja-to-vi') markChunk(done.lessonId, done.chunkIndex, 'vi-to-ja');
  } else if (done.mode === 'full-lesson') {
    markFull(done.lessonId);
  }
}

function syncDocumentTheme(theme: 'light' | 'dark') {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#07080D' : '#2B4C7E');
}

function buildLaunchConfig(
  title: string,
  mode: CreateSessionOptions['mode'],
  lessonId: number | null,
  chunkIndex: number | null,
  items: readonly VocabItem[],
  direction: StudyDirection,
  settings: { shuffleEnabled: boolean; defaultShowKanji: boolean }
): ActiveSessionConfig {
  return {
    title,
    options: {
      lessonId,
      chunkIndex,
      mode,
      direction,
      shuffle: settings.shuffleEnabled,
      showKanji: settings.defaultShowKanji,
      items
    }
  };
}

function useAppState() {
  const store = useStudyStore();
  const [tab, setTab] = useState<MainTab>('learn');
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [kanjiFilter, setKanjiFilter] = useState<number | 'all'>('all');
  const [translateLesson, setTranslateLesson] = useState(1);
  const [direction, setDirection] = useState<StudyDirection>('ja-to-vi');
  const [activeSession, setActiveSession] = useState<ActiveSessionConfig | null>(null);

  useEffect(() => {
    syncDocumentTheme(store.state.settings.theme);
  }, [store.state.settings.theme]);

  const launch = (
    title: string,
    mode: CreateSessionOptions['mode'],
    lessonId: number | null,
    chunkIndex: number | null,
    items: readonly VocabItem[]
  ) => {
    setActiveSession(
      buildLaunchConfig(title, mode, lessonId, chunkIndex, items, direction, store.state.settings)
    );
  };

  return {
    store,
    tab,
    setTab,
    selectedLesson,
    setSelectedLesson,
    kanjiFilter,
    setKanjiFilter,
    translateLesson,
    setTranslateLesson,
    direction,
    setDirection,
    activeSession,
    setActiveSession,
    launch
  };
}

function LessonDetailContainer({ app }: { app: ReturnType<typeof useAppState> }) {
  const lid = app.selectedLesson!;
  const { settings, lessonProgress } = app.store.state;
  const { updateSettings } = app.store;
  return (
    <LessonDetailScreen
      lessonId={lid}
      progress={lessonProgress[lid]}
      direction={app.direction}
      shuffle={settings.shuffleEnabled}
      showKanji={settings.defaultShowKanji}
      onBack={() => app.setSelectedLesson(null)}
      onChangeDirection={app.setDirection}
      onToggleShuffle={() => updateSettings({ shuffleEnabled: !settings.shuffleEnabled })}
      onToggleKanji={() => updateSettings({ defaultShowKanji: !settings.defaultShowKanji })}
      onStartChunk={(c) =>
        app.launch(`Bài ${lid} • ${c.label}`, 'chunk', lid, c.chunkIndex, c.items)
      }
      onStartFullLesson={() =>
        app.launch(`Tổng hợp Bài ${lid}`, 'full-lesson', lid, null, getVocabByLesson(lid))
      }
      onOpenKanji={(id) => {
        app.setKanjiFilter(id);
        app.setTab('kanji');
      }}
      onOpenSentences={(id) => {
        app.setTranslateLesson(id);
        app.setTab('translate');
      }}
    />
  );
}

function LearnRoute({
  app,
  due,
  mistakes
}: {
  app: ReturnType<typeof useAppState>;
  due: VocabItem[];
  mistakes: VocabItem[];
}) {
  if (app.selectedLesson !== null) return <LessonDetailContainer app={app} />;
  const { store, setSelectedLesson, launch } = app;
  const s = store.state.settings;
  return (
    <HomeScreen
      db={store.state}
      onOpenLesson={setSelectedLesson}
      onStartDueReview={() => launch('Ôn tập SRS hôm nay', 'srs-review', null, null, due)}
      onStartMistakesReview={() => launch('Ôn tập từ hay sai', 'mistakes', null, null, mistakes)}
      onToggleTheme={() => store.updateSettings({ theme: s.theme === 'dark' ? 'light' : 'dark' })}
    />
  );
}

function MainTabView({
  app,
  due,
  mistakes
}: {
  app: ReturnType<typeof useAppState>;
  due: VocabItem[];
  mistakes: VocabItem[];
}) {
  const { store, tab, kanjiFilter, translateLesson, launch } = app;
  const s = store.state.settings;
  if (tab === 'learn') return <LearnRoute app={app} due={due} mistakes={mistakes} />;
  if (tab === 'kanji') {
    return (
      <KanjiScreen
        initialLesson={kanjiFilter}
        romajiEnabled={s.romajiImeEnabled}
        onRecordKanji={store.recordKanjiAnswer}
        onLessonKanjiPassed={store.markLessonKanjiPassed}
      />
    );
  }
  if (tab === 'translate') {
    return (
      <TranslationScreen
        initialLesson={translateLesson}
        romajiEnabled={s.romajiImeEnabled}
        lessonProgress={store.state.lessonProgress}
        onPassedSentence={store.markSentencePassed}
      />
    );
  }
  return (
    <StatsSettingsScreen
      db={store.state}
      onUpdateSettings={store.updateSettings}
      onImportDb={store.replaceDatabase}
      onReviewMistakes={() => launch('Ôn tập từ hay sai', 'mistakes', null, null, mistakes)}
    />
  );
}

/**
 * Root mobile-first PWA application shell.
 */
export function App() {
  const app = useAppState();
  const { state } = app.store;
  const due = ALL_VOCAB.filter((v) => isVocabDueForReview(state.vocabProgress[v.id], Date.now()));
  const mistakes = ALL_VOCAB.filter((v) => (state.vocabProgress[v.id]?.mistakeCount ?? 0) > 0);
  const { activeSession, setActiveSession, tab, setTab, setSelectedLesson } = app;

  return (
    <div className="min-h-dvh bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)] pt-safe">
      <main className="mx-auto max-w-md px-4 pb-24 pt-3">
        {activeSession ? (
          <StudySessionScreen
            title={activeSession.title}
            options={activeSession.options}
            romajiEnabled={state.settings.romajiImeEnabled}
            autoPlayAudio={state.settings.autoPlayAudio}
            strictnessLesson={state.settings.strictnessMode === 'lesson'}
            onExit={() => setActiveSession(null)}
            onCardGraded={app.store.recordVocabAnswer}
            onLessonMistakeReset={app.store.resetLessonChunks}
            onSessionCompleted={(d) =>
              handleSessionCompletion(d, app.store.markChunkPassed, app.store.markFullLessonPassed)
            }
          />
        ) : (
          <MainTabView app={app} due={due} mistakes={mistakes} />
        )}
      </main>
      {!activeSession && (
        <BottomNav
          activeTab={tab}
          dueCount={due.length}
          onSelect={(t) => {
            setTab(t);
            if (t !== 'learn') setSelectedLesson(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
