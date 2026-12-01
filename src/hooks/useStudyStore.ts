import { useCallback, useEffect, useState } from 'react';
import { createInitialDatabaseState } from '../storage/defaults';
import { loadStudyDatabase, saveStudyDatabase } from '../storage/progress-repo';
import {
  withChunkPassed,
  withFullLessonPassed,
  withKanjiAnswer,
  withLessonKanjiPassed,
  withLessonReset,
  withSentencePassed,
  withUpdatedSettings,
  withVocabAnswer
} from '../storage/state-updaters';
import type { AppSettings, StudyDatabaseState } from '../types/progress';
import type { CardDirection } from '../types/session';

/**
 * React hook managing persistent study progress and settings backed by IndexedDB.
 */
export function useStudyStore() {
  const [state, setState] = useState<StudyDatabaseState>(createInitialDatabaseState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    loadStudyDatabase().then((dbState) => {
      if (active) {
        setState(dbState);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const commit = useCallback((fn: (prev: StudyDatabaseState) => StudyDatabaseState) => {
    setState((prev) => {
      const next = fn(prev);
      void saveStudyDatabase(next);
      return next;
    });
  }, []);

  return {
    state,
    loaded,
    recordVocabAnswer: (id: string, ok: boolean, dir: CardDirection) =>
      commit((p) => withVocabAnswer(p, id, ok, dir)),
    resetLessonChunks: (lessonId: number) => commit((p) => withLessonReset(p, lessonId)),
    markChunkPassed: (lessonId: number, idx: number, dir: CardDirection) =>
      commit((p) => withChunkPassed(p, lessonId, idx, dir)),
    markFullLessonPassed: (lessonId: number) => commit((p) => withFullLessonPassed(p, lessonId)),
    recordKanjiAnswer: (char: string, ok: boolean) => commit((p) => withKanjiAnswer(p, char, ok)),
    markLessonKanjiPassed: (lessonId: number) => commit((p) => withLessonKanjiPassed(p, lessonId)),
    markSentencePassed: (lessonId: number, sid: string) =>
      commit((p) => withSentencePassed(p, lessonId, sid)),
    updateSettings: (patch: Partial<AppSettings>) => commit((p) => withUpdatedSettings(p, patch)),
    replaceDatabase: (nextState: StudyDatabaseState) => commit(() => nextState)
  };
}
