import { getTodayDateKey } from '../core/planner/date-utils';
import { mergeSyncedCompletedUnits } from '../core/planner/progress-sync';
import type { AiConfig } from '../types/ai';
import type { ExamAttempt, MistakeRecord } from '../types/exam';
import type { NoteDraftInput, StudyNote } from '../types/notes';
import type { DateOverride, StudyScheduleConfig, WeekdayIndex } from '../types/planner';
import type { StudyDatabaseState } from '../types/progress';
import { createEmptyLessonProgress } from './defaults';

export function withScheduleConfig(
  prev: StudyDatabaseState,
  patch: Partial<StudyScheduleConfig>
): StudyDatabaseState {
  return {
    ...prev,
    scheduleConfig: { ...prev.scheduleConfig, ...patch }
  };
}

export function withWeeklyRule(
  prev: StudyDatabaseState,
  weekday: WeekdayIndex,
  enabled: boolean,
  targetMinutes: number,
  preferredStartTime?: string
): StudyDatabaseState {
  const safeMinutes = Math.max(0, Math.min(720, Math.round(targetMinutes)));
  return {
    ...prev,
    scheduleConfig: {
      ...prev.scheduleConfig,
      weeklyRules: {
        ...prev.scheduleConfig.weeklyRules,
        [weekday]: {
          enabled: enabled && safeMinutes > 0,
          targetMinutes: enabled ? safeMinutes : 0,
          preferredStartTime:
            preferredStartTime ?? prev.scheduleConfig.weeklyRules[weekday].preferredStartTime
        }
      }
    }
  };
}

export function withDateOverride(
  prev: StudyDatabaseState,
  override: DateOverride | null,
  dateKey: string
): StudyDatabaseState {
  const nextOverrides = { ...prev.scheduleConfig.dateOverrides };
  if (override === null) {
    delete nextOverrides[dateKey];
  } else {
    nextOverrides[dateKey] = {
      ...override,
      targetMinutes: Math.max(0, Math.min(720, Math.round(override.targetMinutes)))
    };
  }
  return {
    ...prev,
    scheduleConfig: { ...prev.scheduleConfig, dateOverrides: nextOverrides }
  };
}

function syncUnitToLessonProgress(
  lessonProgress: StudyDatabaseState['lessonProgress'],
  unitId: string,
  completed: boolean
): StudyDatabaseState['lessonProgress'] {
  const m = /^u-(\d+)-(vocab|kanji)$/.exec(unitId);
  if (!m) return lessonProgress;
  const lessonId = Number(m[1]);
  const kind = m[2];
  const cur = lessonProgress[lessonId] ?? createEmptyLessonProgress(lessonId);
  const patched =
    kind === 'vocab' ? { ...cur, passedFullLesson: completed } : { ...cur, passedKanji: completed };
  return { ...lessonProgress, [lessonId]: patched };
}

export function withUnitsBatchToggled(
  prev: StudyDatabaseState,
  unitIds: readonly string[],
  completed: boolean,
  minutesEarned: number,
  dateKey: string = getTodayDateKey(),
  targetMinutesForDay: number = 60
): StudyDatabaseState {
  const idSet = new Set(unitIds);
  const nextCompleted = completed
    ? [...new Set([...prev.completedUnitIds, ...unitIds])]
    : prev.completedUnitIds.filter((id) => !idSet.has(id));
  let nextLessonProg = prev.lessonProgress;
  for (const id of unitIds)
    nextLessonProg = syncUnitToLessonProgress(nextLessonProg, id, completed);

  const curLog = prev.dailyLogs[dateKey] ?? {
    dateKey,
    targetMinutes: targetMinutesForDay,
    studiedMinutes: 0,
    completedUnitIds: [],
    srsReviewedCount: 0
  };
  const nextMinutes = completed
    ? curLog.studiedMinutes + Math.max(0, minutesEarned)
    : Math.max(0, curLog.studiedMinutes - Math.max(0, minutesEarned));
  const dayUnitIds = completed
    ? [...new Set([...curLog.completedUnitIds, ...unitIds])]
    : curLog.completedUnitIds.filter((id) => !idSet.has(id));

  return {
    ...prev,
    completedUnitIds: nextCompleted,
    lessonProgress: nextLessonProg,
    dailyLogs: {
      ...prev.dailyLogs,
      [dateKey]: {
        ...curLog,
        targetMinutes: targetMinutesForDay,
        studiedMinutes: nextMinutes,
        completedUnitIds: dayUnitIds
      }
    }
  };
}

export function withUnitToggled(
  prev: StudyDatabaseState,
  unitId: string,
  completed: boolean,
  minutesEarned: number,
  dateKey: string = getTodayDateKey(),
  targetMinutesForDay: number = 60
): StudyDatabaseState {
  return withUnitsBatchToggled(
    prev,
    [unitId],
    completed,
    minutesEarned,
    dateKey,
    targetMinutesForDay
  );
}

export function withStudyMinutesLogged(
  prev: StudyDatabaseState,
  minutes: number,
  srsReviewedDelta: number = 0,
  dateKey: string = getTodayDateKey(),
  targetMinutesForDay: number = 60
): StudyDatabaseState {
  const curLog = prev.dailyLogs[dateKey] ?? {
    dateKey,
    targetMinutes: targetMinutesForDay,
    studiedMinutes: 0,
    completedUnitIds: [],
    srsReviewedCount: 0
  };
  return {
    ...prev,
    dailyLogs: {
      ...prev.dailyLogs,
      [dateKey]: {
        ...curLog,
        targetMinutes: targetMinutesForDay,
        studiedMinutes: curLog.studiedMinutes + Math.max(0, minutes),
        srsReviewedCount: curLog.srsReviewedCount + Math.max(0, srsReviewedDelta)
      }
    }
  };
}

export function withSavedNote(
  prev: StudyDatabaseState,
  draft: NoteDraftInput,
  existingId?: string
): StudyDatabaseState {
  const now = Date.now();
  if (existingId) {
    const updated = prev.notes.map((n) =>
      n.id === existingId ? { ...n, ...draft, updatedAt: now } : n
    );
    return { ...prev, notes: updated };
  }
  const created: StudyNote = {
    id: `note-${now}-${Math.random().toString(36).slice(2, 7)}`,
    ...draft,
    isPinned: false,
    createdAt: now,
    updatedAt: now
  };
  return { ...prev, notes: [created, ...prev.notes] };
}

export function withNotePinToggled(prev: StudyDatabaseState, noteId: string): StudyDatabaseState {
  return {
    ...prev,
    notes: prev.notes.map((n) =>
      n.id === noteId ? { ...n, isPinned: !n.isPinned, updatedAt: Date.now() } : n
    )
  };
}

export function withNoteDeleted(prev: StudyDatabaseState, noteId: string): StudyDatabaseState {
  return { ...prev, notes: prev.notes.filter((n) => n.id !== noteId) };
}

export function withExamRecorded(
  prev: StudyDatabaseState,
  attempt: ExamAttempt,
  mistakes: readonly MistakeRecord[]
): StudyDatabaseState {
  const curLesson =
    prev.lessonProgress[attempt.lessonId] ?? createEmptyLessonProgress(attempt.lessonId);
  const updatedLesson =
    attempt.category === 'lesson-grammar'
      ? { ...curLesson, exam1BestScore: Math.max(curLesson.exam1BestScore ?? 0, attempt.score) }
      : attempt.category === 'lesson-vocab-kanji'
        ? { ...curLesson, exam2BestScore: Math.max(curLesson.exam2BestScore ?? 0, attempt.score) }
        : curLesson;

  const existingIds = new Set(prev.mistakeLogs.map((m) => `${m.examId}:${m.questionId}`));
  const freshMistakes = mistakes.filter((m) => !existingIds.has(`${m.examId}:${m.questionId}`));

  const nextState: StudyDatabaseState = {
    ...prev,
    examAttempts: [attempt, ...prev.examAttempts],
    mistakeLogs: [...freshMistakes, ...prev.mistakeLogs],
    lessonProgress: { ...prev.lessonProgress, [attempt.lessonId]: updatedLesson }
  };
  return { ...nextState, completedUnitIds: mergeSyncedCompletedUnits(nextState) };
}

export function withMistakeResolved(
  prev: StudyDatabaseState,
  mistakeId: string
): StudyDatabaseState {
  return {
    ...prev,
    mistakeLogs: prev.mistakeLogs.map((m) =>
      m.id === mistakeId ? { ...m, resolved: !m.resolved } : m
    )
  };
}

export function withAiConfigUpdated(
  prev: StudyDatabaseState,
  patch: Partial<AiConfig>
): StudyDatabaseState {
  return { ...prev, aiConfig: { ...prev.aiConfig, ...patch } };
}
