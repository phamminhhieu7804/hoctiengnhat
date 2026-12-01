import type { StudyDatabaseState } from '../types/progress';
import { DEFAULT_SETTINGS } from './defaults';

export interface BackupPayload {
  readonly version: 1;
  readonly exportedAt: string;
  readonly state: StudyDatabaseState;
}

/**
 * Serializes study progress and settings into a formatted JSON backup string.
 */
export function serializeBackup(state: StudyDatabaseState): string {
  const payload: BackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    state
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Parses and validates an imported JSON backup file string.
 */
export function parseBackup(jsonText: string): StudyDatabaseState {
  const parsed = JSON.parse(jsonText) as Partial<BackupPayload>;
  if (!parsed || parsed.version !== 1 || !parsed.state) {
    throw new Error('File sao lưu không hợp lệ hoặc sai định dạng phiên bản.');
  }
  return {
    vocabProgress: parsed.state.vocabProgress ?? {},
    kanjiProgress: parsed.state.kanjiProgress ?? {},
    lessonProgress: parsed.state.lessonProgress ?? {},
    settings: { ...DEFAULT_SETTINGS, ...(parsed.state.settings ?? {}) }
  };
}
