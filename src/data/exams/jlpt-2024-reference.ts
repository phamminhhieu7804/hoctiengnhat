import type { ExamPaper, ExamQuestion } from '../../types/exam';
import { JUL_2024_VOCAB_ROWS, type JlptRefRow } from './jlpt-2024-ref-p1';
import { JUL_2024_GRAMMAR_READING_ROWS } from './jlpt-2024-ref-p2';

function mapRefRow(r: JlptRefRow): ExamQuestion {
  const opts = [r[3], r[4], r[5], r[6]];
  return {
    id: r[0],
    sectionLabel: r[1],
    format: 'choice',
    prompt: r[2],
    options: opts,
    acceptedAnswers: [opts[r[7]]],
    canonicalDisplay: opts[r[7]],
    explanationVi: r[8]
  };
}

const JUL_2024_QUESTIONS: readonly ExamQuestion[] = [
  ...JUL_2024_VOCAB_ROWS.map(mapRefRow),
  ...JUL_2024_GRAMMAR_READING_ROWS.map(mapRefRow)
];

export const JLPT_2024_07_REFERENCE_EXAM: ExamPaper = {
  id: 'exam-jlpt-2024-07',
  lessonId: 102,
  category: 'mock-jlpt-n5',
  title: 'Đề Tham Khảo Chính Thức JLPT N5 (Tháng 7/2024)',
  subtitle:
    '43 câu chuẩn 100% từ tài liệu PDF T7-2024 (Không Nghe): Từ vựng, Kanji, Ngữ pháp ★ & Đọc hiểu bảng biểu',
  maxScore: JUL_2024_QUESTIONS.length,
  passScore: Math.ceil(JUL_2024_QUESTIONS.length * 0.8),
  timeLimitMinutes: 60,
  proctored: true,
  questions: JUL_2024_QUESTIONS
};
