import { getLessonUnitIds } from '../../core/planner/progress-sync';
import { getLessonGuide } from '../../data/guides';
import { getReadingByLesson } from '../../data/reading';
import { getSentencesByLesson } from '../../data/sentences';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';

export type LessonSectionId =
  'vocab' | 'grammar' | 'grammar-ex' | 'reading' | 'kanji-study' | 'kanji-ex' | 'pass';

export interface LessonSectionMeta {
  readonly id: LessonSectionId;
  readonly stepNum: number;
  readonly shortLabel: string;
  readonly title: string;
  readonly done: boolean;
}

const SECTION_UNIT_SUFFIX: Partial<Record<LessonSectionId, readonly string[]>> = {
  vocab: ['vocab'],
  grammar: ['grammar'],
  'grammar-ex': ['trap'],
  'kanji-ex': ['kanji']
};

/** Returns planner unit IDs corresponding to one of the 7 separated lesson tabs. */
export function getSectionUnitIds(lessonId: number, sectionId: LessonSectionId): string[] {
  if (sectionId === 'pass') return getLessonUnitIds(lessonId);
  const suffixes = SECTION_UNIT_SUFFIX[sectionId] ?? [];
  return suffixes.map((s) => `u-${lessonId}-${s}`);
}

function isGrammarExDone(
  lessonId: number,
  db: StudyDatabaseState,
  progress: LessonProgress | undefined,
  completedSet: ReadonlySet<string>,
  sentencesTotal: number
): boolean {
  const trapDone = (db.passedTrapDrillIds ?? []).some((id) => id.includes(`l${lessonId}`));
  const sentDone =
    sentencesTotal > 0 && (progress?.passedSentenceIds?.length ?? 0) >= sentencesTotal;
  return trapDone || sentDone || completedSet.has(`u-${lessonId}-trap`);
}

function isSectionDone(
  sectionId: LessonSectionId,
  lessonId: number,
  db: StudyDatabaseState,
  progress: LessonProgress | undefined,
  completedSet: ReadonlySet<string>,
  manualDoneSet: ReadonlySet<LessonSectionId>
): boolean {
  if (manualDoneSet.has(sectionId)) return true;
  if (sectionId === 'vocab') {
    return Boolean(progress?.passedFullLesson) || completedSet.has(`u-${lessonId}-vocab`);
  }
  if (sectionId === 'grammar') {
    const grammarIds = getLessonGuide(lessonId)?.grammarPoints.map((g) => g.id) ?? [];
    const allLearned =
      grammarIds.length > 0 && grammarIds.every((id) => db.learnedGrammarIds.includes(id));
    return allLearned || completedSet.has(`u-${lessonId}-grammar`);
  }
  if (sectionId === 'grammar-ex') {
    return isGrammarExDone(
      lessonId,
      db,
      progress,
      completedSet,
      getSentencesByLesson(lessonId).length
    );
  }
  if (sectionId === 'reading') {
    const readingId = getReadingByLesson(lessonId)?.id;
    return Boolean(readingId && (db.completedReadingIds ?? []).includes(readingId));
  }
  if (sectionId === 'kanji-study') return Boolean(progress?.passedKanji);
  if (sectionId === 'kanji-ex') {
    return Boolean(progress?.passedKanji) || completedSet.has(`u-${lessonId}-kanji`);
  }
  return (
    (db.passedLessonTestIds ?? []).includes(lessonId) ||
    ((progress?.exam1BestScore ?? 0) >= 8 && (progress?.exam2BestScore ?? 0) >= 8)
  );
}

const ORDERED_SECTIONS: ReadonlyArray<Omit<LessonSectionMeta, 'stepNum' | 'done'>> = [
  { id: 'vocab', shortLabel: 'Từ vựng', title: 'Từ vựng & Nhóm 10 từ' },
  { id: 'grammar', shortLabel: 'Học ngữ pháp', title: 'Học Ngữ pháp & Động từ' },
  { id: 'grammar-ex', shortLabel: 'Bài tập ngữ pháp', title: 'Bài tập Ngữ pháp & 15 Câu dịch' },
  { id: 'reading', shortLabel: 'Bài đọc', title: 'Đọc hiểu 読解' },
  { id: 'kanji-study', shortLabel: 'Kanji', title: 'Học Kanji (On/Kun/Hán Việt)' },
  { id: 'kanji-ex', shortLabel: 'Bài tập Kanji', title: 'Bài tập Chữ Hán (Sách BT)' },
  { id: 'pass', shortLabel: 'Kiểm tra Pass Bài', title: 'Kiểm tra Pass Bài' }
];

/** Builds the 7 ordered separated tabs for every Lesson (1..25). */
export function buildLessonSections(
  lessonId: number,
  db: StudyDatabaseState,
  progress: LessonProgress | undefined,
  completedUnitIds: readonly string[],
  manualDoneSet: ReadonlySet<LessonSectionId>
): LessonSectionMeta[] {
  const completedSet = new Set(completedUnitIds);
  return ORDERED_SECTIONS.map((item, idx) => ({
    ...item,
    stepNum: idx + 1,
    done: isSectionDone(item.id, lessonId, db, progress, completedSet, manualDoneSet)
  }));
}
