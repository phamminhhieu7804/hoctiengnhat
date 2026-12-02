import type { ExamPaper } from '../../types/exam';
import { MOCK_N5_PART_1 } from './exams-milestone-n5-p1';
import { MOCK_N5_PART_2 } from './exams-milestone-n5-p2';

export const MOCK_JLPT_N5_FINAL: ExamPaper = {
  id: 'exam-mock-n5',
  lessonId: 102,
  category: 'mock-jlpt-n5',
  title: 'Đề Thi Thử Tổng Hợp JLPT N5 (40 Câu)',
  subtitle: 'Bao phủ toàn bộ Chặng 1 & Chặng 2 (Bài 1–25): Kanji, Từ vựng, Ngữ pháp & Đọc hiểu',
  maxScore: 40,
  passScore: 32,
  timeLimitMinutes: 45,
  questions: [...MOCK_N5_PART_1, ...MOCK_N5_PART_2]
};
