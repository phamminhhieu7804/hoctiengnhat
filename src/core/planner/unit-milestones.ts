import type { AtomicLearningUnit } from '../../types/planner';
import type { LessonProgress } from '../../types/progress';

export function buildIntroUnits(): AtomicLearningUnit[] {
  return [
    {
      id: 'u-0-kana',
      lessonId: 0,
      stage: 'intro',
      step: 1,
      orderIndex: 1,
      type: 'intro-kana',
      title: 'Bài 0.1: Bảng chữ Hiragana & Katakana',
      summary: '46 âm cơ bản, âm đục (゛/゜), âm ghép (ゃゅよ) và quy tắc nét viết.',
      estimatedMinutes: 75,
      splittable: true,
      prerequisiteUnitIds: []
    },
    {
      id: 'u-0-mora',
      lessonId: 0,
      stage: 'intro',
      step: 2,
      orderIndex: 2,
      type: 'intro-kana',
      title: 'Bài 0.2: Trường âm, Xúc âm (っ) & Mora',
      summary: 'Phân biệt trường âm えい/おう, âm ngắt nhỏ っ và quy tắc nhịp phách Mora.',
      estimatedMinutes: 55,
      splittable: true,
      prerequisiteUnitIds: ['u-0-kana']
    },
    {
      id: 'u-0-pitch',
      lessonId: 0,
      stage: 'intro',
      step: 3,
      orderIndex: 3,
      type: 'intro-kana',
      title: 'Bài 0.3: Trọng âm (Pitch Accent) & Câu lớp học',
      summary: '4 kiểu cao độ (0, 1, 2, 3) và 15 mẫu giao tiếp lớp học + hàng ngày.',
      estimatedMinutes: 50,
      splittable: true,
      prerequisiteUnitIds: ['u-0-mora']
    }
  ];
}

export function buildRemediationUnit(
  lessonId: number,
  stage: 'stage-1' | 'stage-2',
  progress: LessonProgress | undefined,
  orderIndex: number
): AtomicLearningUnit | null {
  if (!progress) return null;
  const s1 = progress.exam1BestScore;
  const s2 = progress.exam2BestScore;
  const lowSingle = (s1 !== undefined && s1 < 8) || (s2 !== undefined && s2 < 8);
  const lowTotal = s1 !== undefined && s2 !== undefined && s1 + s2 < 16;
  if (!lowSingle && !lowTotal) return null;
  return {
    id: `u-${lessonId}-remediation`,
    lessonId,
    stage,
    step: 4,
    orderIndex,
    type: 'remediation',
    title: `Ôn bổ trợ Bài ${lessonId} (< 80%)`,
    summary: 'Ôn lại câu sai trong Sổ lỗi sai và làm lại đề chưa đạt 8/10.',
    estimatedMinutes: 20,
    splittable: true,
    prerequisiteUnitIds: [`u-${lessonId}-exam2`]
  };
}

export function buildStage1Milestone(
  pre: readonly string[],
  orderRef: { next: number }
): AtomicLearningUnit[] {
  return [
    {
      id: 'u-milestone-c1-review',
      lessonId: 101,
      stage: 'review-1',
      step: 2,
      orderIndex: orderRef.next++,
      type: 'milestone-review',
      title: 'Tổng ôn Chặng 1 (Bài 1–13)',
      summary: 'Hệ thống lại trợ từ, tính từ い/な, lượng từ và mẫu mong muốn.',
      estimatedMinutes: 90,
      splittable: true,
      prerequisiteUnitIds: pre
    },
    {
      id: 'u-milestone-c1-exam',
      lessonId: 101,
      stage: 'review-1',
      step: 4,
      orderIndex: orderRef.next++,
      type: 'milestone-exam',
      title: 'Mini Test Chặng 1 (30 Câu)',
      summary: 'Bài kiểm tra tổng hợp Bài 1–13 (Mục tiêu ≥ 24/30 điểm).',
      estimatedMinutes: 35,
      splittable: false,
      prerequisiteUnitIds: ['u-milestone-c1-review'],
      examId: 'exam-mini-c1'
    }
  ];
}

export function buildFinalMilestone(
  pre: readonly string[],
  orderRef: { next: number }
): AtomicLearningUnit[] {
  return [
    {
      id: 'u-milestone-n5-review',
      lessonId: 102,
      stage: 'final-review',
      step: 2,
      orderIndex: orderRef.next++,
      type: 'milestone-review',
      title: 'Tổng ôn JLPT N5 (Bài 1–25)',
      summary: 'Rà soát toàn bộ 5 thể động từ, định ngữ và câu điều kiện.',
      estimatedMinutes: 120,
      splittable: true,
      prerequisiteUnitIds: pre
    },
    {
      id: 'u-milestone-n5-exam',
      lessonId: 102,
      stage: 'final-review',
      step: 4,
      orderIndex: orderRef.next++,
      type: 'milestone-exam',
      title: 'Đề Thi Thử Tổng Hợp JLPT N5 (40 Câu)',
      summary: 'Đánh giá đầu ra toàn diện N5 (Mục tiêu ≥ 32/40 điểm).',
      estimatedMinutes: 45,
      splittable: false,
      prerequisiteUnitIds: ['u-milestone-n5-review'],
      examId: 'exam-mock-n5'
    }
  ];
}
