import { groupLessonVerbs } from '../../core/conjugation/lesson-verb-drill';
import { buildLessonTrapQuiz } from '../../core/grammar/grammar-practice-engine';
import { getLessonUnitIds } from '../../core/planner/progress-sync';
import { getGrammarWorkbookByLesson } from '../../data/grammar/grammar-workbook';
import { getLessonGuide } from '../../data/guides';
import { getBookQuizByLesson, getN5KanjiByLesson } from '../../data/kanji';
import { getReadingByLesson } from '../../data/reading';
import { getSentencesByLesson } from '../../data/sentences';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';

export type LessonSectionId =
  'vocab' | 'kanji' | 'sentences' | 'verbs' | 'grammar' | 'workbook' | 'reading' | 'pass';

export interface LessonSectionMeta {
  readonly id: LessonSectionId;
  readonly stepNum: number;
  readonly shortLabel: string;
  readonly title: string;
  readonly done: boolean;
}

const SECTION_UNIT_SUFFIX: Partial<Record<LessonSectionId, readonly string[]>> = {
  vocab: ['vocab'],
  kanji: ['kanji'],
  grammar: ['grammar'],
  workbook: ['trap']
};

/** Returns planner unit IDs corresponding to a separated lesson section. */
export function getSectionUnitIds(lessonId: number, sectionId: LessonSectionId): string[] {
  if (sectionId === 'pass') return getLessonUnitIds(lessonId);
  const suffixes = SECTION_UNIT_SUFFIX[sectionId] ?? [];
  return suffixes.map((s) => `u-${lessonId}-${s}`);
}

function isSectionDone(
  sectionId: LessonSectionId,
  lessonId: number,
  db: StudyDatabaseState,
  progress: LessonProgress | undefined,
  completedSet: ReadonlySet<string>,
  manualDoneSet: ReadonlySet<LessonSectionId>,
  sentencesTotal: number,
  grammarIds: readonly string[],
  readingId: string | undefined
): boolean {
  if (manualDoneSet.has(sectionId)) return true;
  const hasUnit = (suffix: string) => completedSet.has(`u-${lessonId}-${suffix}`);
  if (sectionId === 'vocab') return Boolean(progress?.passedFullLesson) || hasUnit('vocab');
  if (sectionId === 'kanji') return Boolean(progress?.passedKanji) || hasUnit('kanji');
  if (sectionId === 'sentences') {
    return sentencesTotal > 0 && (progress?.passedSentenceIds?.length ?? 0) >= sentencesTotal;
  }
  if (sectionId === 'verbs') return (db.masteredVerbLessons ?? []).includes(lessonId);
  if (sectionId === 'grammar') {
    const allLearned =
      grammarIds.length > 0 && grammarIds.every((id) => db.learnedGrammarIds.includes(id));
    return allLearned || hasUnit('grammar');
  }
  if (sectionId === 'workbook') {
    const trapDone = (db.passedTrapDrillIds ?? []).some((id) => id.includes(`l${lessonId}`));
    return trapDone || hasUnit('trap');
  }
  if (sectionId === 'reading') {
    return Boolean(readingId && (db.completedReadingIds ?? []).includes(readingId));
  }
  return (
    (db.passedLessonTestIds ?? []).includes(lessonId) ||
    ((progress?.exam1BestScore ?? 0) >= 8 && (progress?.exam2BestScore ?? 0) >= 8)
  );
}

function collectRawSections(lessonId: number) {
  const guide = getLessonGuide(lessonId);
  const reading = getReadingByLesson(lessonId);
  const hasKanji =
    getN5KanjiByLesson(lessonId).length > 0 || getBookQuizByLesson(lessonId).length > 0;
  const hasSentences = getSentencesByLesson(lessonId).length > 0;
  const hasVerbs = groupLessonVerbs(lessonId).all.length > 0;
  const hasWb =
    getGrammarWorkbookByLesson(lessonId).length + buildLessonTrapQuiz(lessonId).length > 0;

  return [
    { id: 'vocab' as const, shortLabel: 'Từ vựng', title: 'Từ vựng & Nhóm 10 từ' },
    ...(hasKanji
      ? [{ id: 'kanji' as const, shortLabel: 'Kanji', title: 'Chữ Hán & Bài tập Kanji' }]
      : []),
    ...(hasSentences
      ? [{ id: 'sentences' as const, shortLabel: 'Câu dịch', title: 'Luyện dịch câu' }]
      : []),
    ...(hasVerbs
      ? [{ id: 'verbs' as const, shortLabel: 'Động từ', title: 'Động từ & Chia thể' }]
      : []),
    ...(guide ? [{ id: 'grammar' as const, shortLabel: 'Ngữ pháp', title: 'Ngữ pháp & Bẫy' }] : []),
    ...(hasWb
      ? [
          {
            id: 'workbook' as const,
            shortLabel: 'BT Ngữ pháp',
            title: 'Bài tập Ngữ pháp Sách BT'
          }
        ]
      : []),
    ...(reading
      ? [{ id: 'reading' as const, shortLabel: 'Đọc hiểu', title: 'Đọc hiểu 読解' }]
      : []),
    { id: 'pass' as const, shortLabel: 'Pass Bài', title: 'Kiểm tra Pass Bài' }
  ];
}

/** Builds ordered separated sections for a lesson, omitting optional sections when not applicable. */
export function buildLessonSections(
  lessonId: number,
  db: StudyDatabaseState,
  progress: LessonProgress | undefined,
  completedUnitIds: readonly string[],
  manualDoneSet: ReadonlySet<LessonSectionId>
): LessonSectionMeta[] {
  const completedSet = new Set(completedUnitIds);
  const guide = getLessonGuide(lessonId);
  const reading = getReadingByLesson(lessonId);
  const sentencesCount = getSentencesByLesson(lessonId).length;
  const grammarIds = guide?.grammarPoints.map((g) => g.id) ?? [];

  return collectRawSections(lessonId).map((item, idx) => ({
    ...item,
    stepNum: idx + 1,
    done: isSectionDone(
      item.id,
      lessonId,
      db,
      progress,
      completedSet,
      manualDoneSet,
      sentencesCount,
      grammarIds,
      reading?.id
    )
  }));
}
