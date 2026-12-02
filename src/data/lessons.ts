import type { LessonMeta } from '../types/vocab';
import { GRAMMAR_BY_LESSON } from './grammar';

export type { LessonMeta };

const patternsOf = (lessonId: number): readonly string[] =>
  (GRAMMAR_BY_LESSON[lessonId] ?? []).map((g) => g.pattern);

export const LESSONS: readonly LessonMeta[] = [
  {
    id: 1,
    title: 'Bài 1',
    topic: 'Tự giới thiệu & Câu danh từ cơ bản',
    vocabCount: 28,
    grammarSummary: patternsOf(1)
  },
  {
    id: 2,
    title: 'Bài 2',
    topic: 'Chỉ thị từ đồ vật (これ・それ・あれ) & Sở hữu',
    vocabCount: 37,
    grammarSummary: patternsOf(2)
  },
  {
    id: 3,
    title: 'Bài 3',
    topic: 'Chỉ thị từ địa điểm (ここ・そこ・あそこ) & Mua sắm',
    vocabCount: 37,
    grammarSummary: patternsOf(3)
  },
  {
    id: 4,
    title: 'Bài 4',
    topic: 'Thời gian, Thứ trong tuần & Động từ thể ます',
    vocabCount: 48,
    grammarSummary: patternsOf(4)
  },
  {
    id: 5,
    title: 'Bài 5',
    topic: 'Động từ di chuyển & Ngày tháng',
    vocabCount: 50,
    grammarSummary: patternsOf(5)
  },
  {
    id: 6,
    title: 'Bài 6',
    topic: 'Ngoại động từ (を), Địa điểm hành động (で) & Rủ rê',
    vocabCount: 48,
    grammarSummary: patternsOf(6)
  },
  {
    id: 7,
    title: 'Bài 7',
    topic: 'Công cụ/Phương tiện (で) & Động từ Cho - Nhận',
    vocabCount: 38,
    grammarSummary: patternsOf(7)
  },
  {
    id: 8,
    title: 'Bài 8',
    topic: 'Tính từ đuôi い và Tính từ đuôi な',
    vocabCount: 48,
    grammarSummary: patternsOf(8)
  },
  {
    id: 9,
    title: 'Bài 9',
    topic: 'Sở thích, Năng lực (が) & Nêu lý do (から)',
    vocabCount: 44,
    grammarSummary: patternsOf(9)
  },
  {
    id: 10,
    title: 'Bài 10',
    topic: 'Sự tồn tại (あります・います) & Danh từ chỉ vị trí',
    vocabCount: 43,
    grammarSummary: patternsOf(10)
  },
  {
    id: 11,
    title: 'Bài 11',
    topic: 'Số lượng từ, Trợ số từ & Khoảng thời gian',
    vocabCount: 51,
    grammarSummary: patternsOf(11)
  },
  {
    id: 12,
    title: 'Bài 12',
    topic: 'Quá khứ Danh từ/Tính từ & Các mẫu câu So sánh',
    vocabCount: 44,
    grammarSummary: patternsOf(12)
  },
  {
    id: 13,
    title: 'Bài 13',
    topic: 'Biểu thị mong muốn (欲しい・〜たい) & Mục đích di chuyển',
    vocabCount: 31,
    grammarSummary: patternsOf(13)
  },
  {
    id: 14,
    title: 'Bài 14',
    topic: 'Phân loại 3 nhóm động từ, Thể て, Yêu cầu & Đang diễn ra',
    vocabCount: 45,
    grammarSummary: patternsOf(14)
  },
  {
    id: 15,
    title: 'Bài 15',
    topic: 'Xin phép (てもいい), Cấm đoán (てはいけません) & Trạng thái',
    vocabCount: 22,
    grammarSummary: patternsOf(15)
  },
  {
    id: 16,
    title: 'Bài 16',
    topic: 'Nối câu bằng Thể て, Tính từ/Danh từ & Trình tự (てから)',
    vocabCount: 51,
    grammarSummary: patternsOf(16)
  },
  {
    id: 17,
    title: 'Bài 17',
    topic: 'Thể ない (Vない), Xin đừng, Nghĩa vụ & Thời hạn (までに)',
    vocabCount: 34,
    grammarSummary: patternsOf(17)
  },
  {
    id: 18,
    title: 'Bài 18',
    topic: 'Thể Từ điển (Vる), Khả năng, Sở thích & Trước khi (前に)',
    vocabCount: 27,
    grammarSummary: patternsOf(18)
  },
  {
    id: 19,
    title: 'Bài 19',
    topic: 'Thể た (Vた), Trải nghiệm, Liệt kê (たり) & Biến đổi (なります)',
    vocabCount: 24,
    grammarSummary: patternsOf(19)
  },
  {
    id: 20,
    title: 'Bài 20',
    topic: 'Thể Lịch sự (丁寧形) & Thể Thông thường (普通形)',
    vocabCount: 22,
    grammarSummary: patternsOf(20)
  },
  {
    id: 21,
    title: 'Bài 21',
    topic: 'Nêu ý kiến (と思います), Trích dẫn (と言います) & Xác nhận',
    vocabCount: 40,
    grammarSummary: patternsOf(21)
  },
  {
    id: 22,
    title: 'Bài 22',
    topic: 'Mệnh đề bổ nghĩa Danh từ (Định ngữ) & Thời gian/Cuộc hẹn làm V',
    vocabCount: 28,
    grammarSummary: patternsOf(22)
  },
  {
    id: 23,
    title: 'Bài 23',
    topic: 'Mệnh đề thời gian (とき), Điều kiện tất yếu (と) & Chỉ đường',
    vocabCount: 23,
    grammarSummary: patternsOf(23)
  },
  {
    id: 24,
    title: 'Bài 24',
    topic: 'Động từ Cho - Nhận mở rộng (くれます) & Làm giúp ai',
    vocabCount: 17,
    grammarSummary: patternsOf(24)
  },
  {
    id: 25,
    title: 'Bài 25',
    topic: 'Câu điều kiện (たら) & Câu nhượng bộ (ても) — Về đích N5',
    vocabCount: 16,
    grammarSummary: patternsOf(25)
  }
];
