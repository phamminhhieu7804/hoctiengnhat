import type { StudyDatabaseState } from '../types/progress';
import { mergeStudyStateWithDefaults } from './progress-repo';

export interface BackupPayload {
  readonly version: 1 | 2;
  readonly exportedAt: string;
  readonly state: StudyDatabaseState;
}

/**
 * Serializes study progress, schedule, notes, exams, and settings into JSON.
 */
export function serializeBackup(state: StudyDatabaseState): string {
  const payload: BackupPayload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    state
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Parses and validates an imported JSON backup file string (v1 or v2 compatible).
 */
export function parseBackup(jsonText: string): StudyDatabaseState {
  const parsed = JSON.parse(jsonText) as Partial<BackupPayload>;
  if (!parsed || (parsed.version !== 1 && parsed.version !== 2) || !parsed.state) {
    throw new Error('File sao lưu không hợp lệ hoặc sai định dạng phiên bản.');
  }
  return mergeStudyStateWithDefaults(parsed.state);
}
