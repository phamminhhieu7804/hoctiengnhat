import type { ExamPaper } from '../../types/exam';
import { EXAM_L01 } from './exam-l01';
import { EXAM_L02 } from './exam-l02';
import { EXAM_L03 } from './exam-l03';
import { EXAM_L04 } from './exam-l04';
import { EXAM_L05 } from './exam-l05';
import { EXAM_L06 } from './exam-l06';
import { EXAM_L07 } from './exam-l07';
import { EXAM_L08 } from './exam-l08';
import { EXAM_L09 } from './exam-l09';
import { EXAM_L10 } from './exam-l10';
import { EXAM_L11 } from './exam-l11';
import { EXAM_L12 } from './exam-l12';
import { EXAM_L13 } from './exam-l13';
import { EXAM_L14 } from './exam-l14';
import { EXAM_L15 } from './exam-l15';
import { EXAM_L16 } from './exam-l16';
import { EXAM_L17 } from './exam-l17';
import { EXAM_L18 } from './exam-l18';
import { EXAM_L19 } from './exam-l19';
import { EXAM_L20 } from './exam-l20';
import { EXAM_L21 } from './exam-l21';
import { EXAM_L22 } from './exam-l22';
import { EXAM_L23 } from './exam-l23';
import { EXAM_L24 } from './exam-l24';
import { EXAM_L25 } from './exam-l25';
import { GWB_REVIEW_100_EXAM } from './gwb-review-100';
import { MINI_TEST_STAGE_1 } from './exams-milestone-c1';
import { MOCK_JLPT_N5_FINAL } from './exams-milestone-n5';

export const LESSON_EXAMS: readonly ExamPaper[] = [
  ...EXAM_L01,
  ...EXAM_L02,
  ...EXAM_L03,
  ...EXAM_L04,
  ...EXAM_L05,
  ...EXAM_L06,
  ...EXAM_L07,
  ...EXAM_L08,
  ...EXAM_L09,
  ...EXAM_L10,
  ...EXAM_L11,
  ...EXAM_L12,
  ...EXAM_L13,
  ...EXAM_L14,
  ...EXAM_L15,
  ...EXAM_L16,
  ...EXAM_L17,
  ...EXAM_L18,
  ...EXAM_L19,
  ...EXAM_L20,
  ...EXAM_L21,
  ...EXAM_L22,
  ...EXAM_L23,
  ...EXAM_L24,
  ...EXAM_L25
];

export const ALL_EXAMS: readonly ExamPaper[] = [
  ...LESSON_EXAMS,
  MINI_TEST_STAGE_1,
  MOCK_JLPT_N5_FINAL,
  GWB_REVIEW_100_EXAM
];

export const EXAM_MAP: ReadonlyMap<string, ExamPaper> = new Map(
  ALL_EXAMS.map((exam) => [exam.id, exam])
);

export function getExamsByLesson(lessonId: number): readonly ExamPaper[] {
  return ALL_EXAMS.filter((exam) => exam.lessonId === lessonId);
}
