import { useCallback, useEffect, useState } from 'react';
import { createInitialDatabaseState } from '../storage/defaults';
import { loadStudyDatabase, saveStudyDatabase } from '../storage/progress-repo';
import {
  withChunkPassed,
  withFullLessonPassed,
  withGrammarCheckpointPassed,
  withGrammarLearnedToggled,
  withKanjiAnswer,
  withLessonKanjiPassed,
  withLessonReset,
  withLessonTestPassed,
  withReadingCompleted,
  withSentencePassed,
  withTrapDrillPassed,
  withUpdatedSettings,
  withVerbLessonMastered,
  withVocabAnswer,
  withActiveStartLesson,
  withPlacementLessonPassed,
  withPlacementUnlocked
} from '../storage/state-updaters';
import {
  withAiConfigUpdated,
  withDateOverride,
  withExamRecorded,
  withMistakeResolved,
  withNoteDeleted,
  withNotePinToggled,
  withSavedNote,
  withScheduleConfig,
  withStudyMinutesLogged,
  withUnitToggled,
  withUnitsBatchToggled,
  withWeeklyRule
} from '../storage/workspace-updaters';
import type { AiConfig } from '../types/ai';
import type { ExamAttempt, MistakeRecord } from '../types/exam';
import type { NoteDraftInput } from '../types/notes';
import type { DateOverride, StudyScheduleConfig, WeekdayIndex } from '../types/planner';
import type { AppSettings, StudyDatabaseState } from '../types/progress';
import type { CardDirection } from '../types/session';

type StoreCommit = (fn: (prev: StudyDatabaseState) => StudyDatabaseState) => void;

function buildCoreStudyActions(commit: StoreCommit) {
  return {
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
    toggleGrammarLearned: (grammarId: string, forceDone?: boolean) =>
      commit((p) => withGrammarLearnedToggled(p, grammarId, forceDone)),
    markGrammarCheckpointPassed: (checkpointId: string, grammarIds: readonly string[] = []) =>
      commit((p) => withGrammarCheckpointPassed(p, checkpointId, grammarIds)),
    markVerbLessonMastered: (lessonId: number) =>
      commit((p) => withVerbLessonMastered(p, lessonId)),
    markReadingCompleted: (readingId: string) => commit((p) => withReadingCompleted(p, readingId)),
    markTrapDrillPassed: (drillId: string) => commit((p) => withTrapDrillPassed(p, drillId)),
    markLessonTestPassed: (lessonId: number) => commit((p) => withLessonTestPassed(p, lessonId)),
    setActiveStartLesson: (lessonId: number) => commit((p) => withActiveStartLesson(p, lessonId)),
    passPlacementLesson: (sourceLessonId: number, goalTargetLesson?: number) =>
      commit((p) => withPlacementLessonPassed(p, sourceLessonId, goalTargetLesson)),
    unlockLessonViaPlacement: (lessonId: number) =>
      commit((p) => withPlacementUnlocked(p, lessonId))
  };
}

function buildStoreActions(commit: StoreCommit) {
  return {
    ...buildCoreStudyActions(commit),
    updateSettings: (patch: Partial<AppSettings>) => commit((p) => withUpdatedSettings(p, patch)),
    updateScheduleConfig: (patch: Partial<StudyScheduleConfig>) =>
      commit((p) => withScheduleConfig(p, patch)),
    updateWeeklyRule: (w: WeekdayIndex, enabled: boolean, mins: number, start?: string) =>
      commit((p) => withWeeklyRule(p, w, enabled, mins, start)),
    setDateOverride: (override: DateOverride | null, dateKey: string) =>
      commit((p) => withDateOverride(p, override, dateKey)),
    toggleUnitCompleted: (
      unitId: string,
      completed: boolean,
      minutes: number,
      dateKey?: string,
      dayTarget?: number
    ) => commit((p) => withUnitToggled(p, unitId, completed, minutes, dateKey, dayTarget)),
    toggleUnitsBatch: (
      unitIds: readonly string[],
      completed: boolean,
      minutes: number,
      dateKey?: string,
      dayTarget?: number
    ) => commit((p) => withUnitsBatchToggled(p, unitIds, completed, minutes, dateKey, dayTarget)),
    logStudyMinutes: (mins: number, srsCount?: number, dateKey?: string, dayTarget?: number) =>
      commit((p) => withStudyMinutesLogged(p, mins, srsCount, dateKey, dayTarget)),
    saveNote: (draft: NoteDraftInput, existingId?: string) =>
      commit((p) => withSavedNote(p, draft, existingId)),
    toggleNotePin: (noteId: string) => commit((p) => withNotePinToggled(p, noteId)),
    deleteNote: (noteId: string) => commit((p) => withNoteDeleted(p, noteId)),
    recordExamAttempt: (attempt: ExamAttempt, mistakes: readonly MistakeRecord[]) =>
      commit((p) => withExamRecorded(p, attempt, mistakes)),
    toggleMistakeResolved: (mistakeId: string) => commit((p) => withMistakeResolved(p, mistakeId)),
    updateAiConfig: (patch: Partial<AiConfig>) => commit((p) => withAiConfigUpdated(p, patch)),
    replaceDatabase: (nextState: StudyDatabaseState) => commit(() => nextState)
  };
}

/**
 * React hook managing persistent study progress, planner schedule, notes, exams, and settings.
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

  return { state, loaded, ...buildStoreActions(commit) };
}
