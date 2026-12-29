import type { ExamPaper, ExamQuestion } from '../../types/exam';
import { GWB_REVIEW_100_P1 } from './gwb-review-100-p1';
import { GWB_REVIEW_100_P2 } from './gwb-review-100-p2';

const GWB_REVIEW_100_QUESTIONS: readonly ExamQuestion[] = [
  ...GWB_REVIEW_100_P1,
  ...GWB_REVIEW_100_P2
];

/**
 * Complete 100-point official review test "標準問題集 復習（1〜25課）" (PDF pp. 61-64).
 */
export const GWB_REVIEW_100_EXAM: ExamPaper = {
  id: 'exam-gwb-review-100',
  lessonId: 103,
  category: 'mock-jlpt-n5',
  title: 'Tổng Ôn Ngữ Pháp 100 Điểm (標準問題集 復習 1〜25課)',
  subtitle:
    'Nguyên bản 7 phần (100/100 điểm) từ Sách Bài tập ngữ pháp trang 61–64: Số/giờ, Từ để hỏi, Trợ từ, Chia thể, Giao tiếp, Từ vựng & Phó từ',
  maxScore: GWB_REVIEW_100_QUESTIONS.length,
  passScore: 80,
  timeLimitMinutes: 50,
  proctored: false,
  questions: GWB_REVIEW_100_QUESTIONS
};
