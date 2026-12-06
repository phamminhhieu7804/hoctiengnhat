import { openDB, type IDBPDatabase } from 'idb';
import type { StudyDatabaseState } from '../types/progress';
import {
  createDefaultScheduleConfig,
  createInitialDatabaseState,
  DEFAULT_AI_CONFIG,
  DEFAULT_SETTINGS
} from './defaults';

const DB_NAME = 'minna-n5-flashcard-db';
const DB_VERSION = 1;
const STORE_NAME = 'app-state';
const STATE_KEY = 'study-state';
const FALLBACK_KEY = 'minna-n5-study-state-v1';

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      }
    });
  }
  return dbPromise;
}

/**
 * Safely merges legacy v1 data or partial backups with new v2 planner/notes/exam defaults.
 */
export function mergeStudyStateWithDefaults(
  raw: Partial<StudyDatabaseState> | undefined
): StudyDatabaseState {
  const empty = createInitialDatabaseState();
  if (!raw) return empty;
  const defaultSched = createDefaultScheduleConfig();
  return {
    vocabProgress: raw.vocabProgress ?? empty.vocabProgress,
    kanjiProgress: raw.kanjiProgress ?? empty.kanjiProgress,
    lessonProgress: raw.lessonProgress ?? empty.lessonProgress,
    settings: { ...DEFAULT_SETTINGS, ...(raw.settings ?? {}) },
    scheduleConfig: {
      ...defaultSched,
      ...(raw.scheduleConfig ?? {}),
      weeklyRules: {
        ...defaultSched.weeklyRules,
        ...(raw.scheduleConfig?.weeklyRules ?? {})
      },
      dateOverrides: raw.scheduleConfig?.dateOverrides ?? {}
    },
    completedUnitIds: raw.completedUnitIds ?? [],
    learnedGrammarIds: raw.learnedGrammarIds ?? [],
    passedGrammarCheckpointIds: raw.passedGrammarCheckpointIds ?? [],
    dailyLogs: raw.dailyLogs ?? {},
    bonusFreezeTokens: raw.bonusFreezeTokens ?? empty.bonusFreezeTokens,
    notes: raw.notes ?? [],
    examAttempts: raw.examAttempts ?? [],
    mistakeLogs: raw.mistakeLogs ?? [],
    aiConfig: { ...DEFAULT_AI_CONFIG, ...(raw.aiConfig ?? {}) },
    masteredVerbLessons: raw.masteredVerbLessons ?? [],
    completedReadingIds: raw.completedReadingIds ?? [],
    passedTrapDrillIds: raw.passedTrapDrillIds ?? [],
    passedLessonTestIds: raw.passedLessonTestIds ?? [],
    activeStartLesson: raw.activeStartLesson ?? empty.activeStartLesson,
    unlockedUpToLesson: raw.unlockedUpToLesson ?? empty.unlockedUpToLesson
  };
}

/**
 * Loads the persisted study database from IndexedDB (falling back to localStorage).
 */
export async function loadStudyDatabase(): Promise<StudyDatabaseState> {
  try {
    if (typeof indexedDB !== 'undefined') {
      const db = await getDb();
      const stored = (await db.get(STORE_NAME, STATE_KEY)) as
        Partial<StudyDatabaseState> | undefined;
      if (stored) return mergeStudyStateWithDefaults(stored);
    }
  } catch {
    // Fall back to localStorage when IndexedDB is unavailable.
  }

  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    if (raw) return mergeStudyStateWithDefaults(JSON.parse(raw) as Partial<StudyDatabaseState>);
  } catch {
    // Ignore storage read errors in restricted environments.
  }
  return createInitialDatabaseState();
}

/**
 * Persists the entire study database state to IndexedDB and localStorage mirror.
 */
export async function saveStudyDatabase(state: StudyDatabaseState): Promise<void> {
  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors on fallback storage.
  }
  try {
    if (typeof indexedDB !== 'undefined') {
      const db = await getDb();
      await db.put(STORE_NAME, state, STATE_KEY);
    }
  } catch {
    // Fallback already persisted above.
  }
}
