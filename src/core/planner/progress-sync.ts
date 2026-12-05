import { getVocabByLesson } from '../../data/vocab';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import { buildVocabChunks } from '../session/chunk-builder';

const LESSON_SUFFIXES = [
  'vocab',
  'kanji',
  'grammar',
  'trap',
  'kaiwa',
  'ai',
  'exam1',
  'exam2'
] as const;

export interface LessonSyncSummary {
  readonly doneCount: number;
  readonly totalCount: number;
  readonly percent: number;
  readonly isComplete: boolean;
  readonly stepDone: Readonly<Record<1 | 2 | 3 | 4, boolean>>;
}

/** Returns the 8 curriculum unit IDs belonging to a lesson (1..25). */
export function getLessonUnitIds(lessonId: number): string[] {
  return LESSON_SUFFIXES.map((s) => `u-${lessonId}-${s}`);
}

function isVocabMastered(lessonId: number, prog?: LessonProgress): boolean {
  if (!prog) return false;
  if (prog.passedFullLesson) return true;
  const chunkCount = buildVocabChunks(getVocabByLesson(lessonId)).length;
  return (
    chunkCount > 0 &&
    (prog.passedChunksJaToVi.length >= chunkCount || prog.passedChunksViToJa.length >= chunkCount)
  );
}

function collectLessonDerivedIds(lessonId: number, prog: LessonProgress | undefined): string[] {
  if (!prog) return [];
  const ids: string[] = [];
  if (isVocabMastered(lessonId, prog)) ids.push(`u-${lessonId}-vocab`);
  if (prog.passedKanji) ids.push(`u-${lessonId}-kanji`);
  const ok1 = (prog.exam1BestScore ?? 0) >= 8;
  const ok2 = (prog.exam2BestScore ?? 0) >= 8;
  if (ok1) ids.push(`u-${lessonId}-exam1`);
  if (ok2) ids.push(`u-${lessonId}-exam2`);
  if (ok1 && ok2) ids.push(`u-${lessonId}-remediation`);
  return ids;
}

/** Derives planner unit IDs automatically satisfied by lesson/exam progress or active start lesson. */
export function getDerivedCompletedUnits(state: StudyDatabaseState): string[] {
  const out: string[] = [];
  const startFloor = Math.max(1, state.activeStartLesson ?? 1);
  if (startFloor > 1) {
    out.push('u-0-kana', 'u-0-mora', 'u-0-pitch');
    if (startFloor > 13) out.push('u-milestone-c1-review', 'u-milestone-c1-exam');
  }
  for (let id = 1; id <= 25; id++) {
    if (id < startFloor) out.push(...getLessonUnitIds(id));
    else out.push(...collectLessonDerivedIds(id, state.lessonProgress[id]));
  }
  if (state.examAttempts.some((a) => a.examId === 'exam-mini-c1' && a.passed)) {
    out.push('u-milestone-c1-exam');
  }
  if (state.examAttempts.some((a) => a.examId === 'exam-mock-n5' && a.passed)) {
    out.push('u-milestone-n5-exam');
  }
  return out;
}

/** Returns deduplicated completed unit IDs synced with lesson and exam progress. */
export function mergeSyncedCompletedUnits(state: StudyDatabaseState): string[] {
  const seen = new Set(state.completedUnitIds);
  for (const id of getDerivedCompletedUnits(state)) {
    seen.add(id);
  }
  return [...seen];
}

/** Computes synchronized lesson completion metrics from both planner units and lessonProgress. */
export function getLessonCompletionSummary(
  lessonId: number,
  prog: LessonProgress | undefined,
  completedSet: ReadonlySet<string>
): LessonSyncSummary {
  const derived = new Set(collectLessonDerivedIds(lessonId, prog));
  const has = (suffix: string) =>
    completedSet.has(`u-${lessonId}-${suffix}`) || derived.has(`u-${lessonId}-${suffix}`);
  const flags = LESSON_SUFFIXES.map((s) => has(s));
  const doneCount = flags.filter(Boolean).length;
  const totalCount = LESSON_SUFFIXES.length;
  const isComplete =
    doneCount === totalCount ||
    Boolean(prog?.passedFullLesson) ||
    ((prog?.exam1BestScore ?? 0) >= 8 && (prog?.exam2BestScore ?? 0) >= 8);

  return {
    doneCount,
    totalCount,
    percent: Math.round((doneCount / totalCount) * 100),
    isComplete,
    stepDone: {
      1: has('vocab') && has('kanji'),
      2: has('grammar') && has('trap'),
      3: has('kaiwa') && has('ai'),
      4: has('exam1') && has('exam2')
    }
  };
}
