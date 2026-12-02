import { ALL_LESSON_GUIDES } from '../../data/guides';
import type { AtomicLearningUnit } from '../../types/planner';
import type { LessonProgress } from '../../types/progress';
import {
  buildFinalMilestone,
  buildIntroUnits,
  buildRemediationUnit,
  buildStage1Milestone
} from './unit-milestones';

type UnitSpec = readonly [
  suffix: string,
  step: 1 | 2 | 3 | 4,
  type: AtomicLearningUnit['type'],
  title: string,
  summary: string,
  mins: number,
  splittable: boolean,
  preSuffix: string | null,
  examId?: string
];

function makeStep1And2Specs(id: number, mins: number, topic: string): UnitSpec[] {
  return [
    [
      'vocab',
      1,
      'vocab-batch',
      `Bài ${id}: Nạp từ vựng cốt lõi`,
      topic,
      Math.max(25, Math.round(mins * 0.25)),
      true,
      null
    ],
    [
      'kanji',
      1,
      'kanji-set',
      `Bài ${id}: Kanji lõi & Hán Việt`,
      `Mặt chữ & âm On/Kun Bài ${id}.`,
      Math.max(15, Math.round(mins * 0.13)),
      true,
      'vocab'
    ],
    [
      'grammar',
      2,
      'grammar-point',
      `Bài ${id}: Ngữ pháp & Mẫu câu`,
      `Cấu trúc & trợ từ Bài ${id}.`,
      Math.max(25, Math.round(mins * 0.25)),
      true,
      'vocab'
    ],
    [
      'trap',
      2,
      'trap-notes',
      `Bài ${id}: Ghi chú Bẫy vàng`,
      `Ngoại lệ hay mất điểm Bài ${id}.`,
      Math.max(12, Math.round(mins * 0.1)),
      false,
      'grammar'
    ]
  ];
}

function makeStep3And4Specs(id: number, mins: number): UnitSpec[] {
  return [
    [
      'kaiwa',
      3,
      'dialogue-culture',
      `Bài ${id}: Hội thoại & Văn hóa`,
      `Shadowing & văn hóa Phần III.`,
      Math.max(15, Math.round(mins * 0.12)),
      true,
      'trap'
    ],
    [
      'ai',
      3,
      'ai-drill',
      `Bài ${id}: Luyện phản xạ AI Tutor`,
      `Đóng vai phạm vi Bài 1–${id}.`,
      Math.max(10, Math.round(mins * 0.05)),
      false,
      'kaiwa'
    ],
    [
      'exam1',
      4,
      'exam-grammar',
      `Bài ${id}: Đề ${id}.1 — Ngữ pháp`,
      `10 câu trắc nghiệm & tự luận (≥ 8/10).`,
      12,
      false,
      'kaiwa',
      `exam-${id}-1`
    ],
    [
      'exam2',
      4,
      'exam-vocab-kanji',
      `Bài ${id}: Đề ${id}.2 — Từ vựng & Kanji`,
      `10 câu đọc Kanji & sửa lỗi (≥ 8/10).`,
      12,
      false,
      'exam1',
      `exam-${id}-2`
    ]
  ];
}

function makeLessonStepUnits(
  lessonId: number,
  stage: 'stage-1' | 'stage-2',
  mins: number,
  topic: string,
  prevId: string | null,
  orderRef: { next: number }
): AtomicLearningUnit[] {
  const p = `u-${lessonId}`;
  const specs = [
    ...makeStep1And2Specs(lessonId, mins, topic),
    ...makeStep3And4Specs(lessonId, mins)
  ];
  return specs.map(([suf, step, type, title, summary, est, split, preSuf, examId]) => ({
    id: `${p}-${suf}`,
    lessonId,
    stage,
    step,
    orderIndex: orderRef.next++,
    type,
    title,
    summary,
    estimatedMinutes: est,
    splittable: split,
    prerequisiteUnitIds: preSuf ? [`${p}-${preSuf}`] : prevId ? [prevId] : [],
    examId
  }));
}

/**
 * Generates the complete ordered curriculum catalog of atomic study units for JLPT N5.
 */
export function buildCurriculumCatalog(
  includeIntroLesson: boolean,
  lessonProgress: Readonly<Record<number, LessonProgress>> = {}
): AtomicLearningUnit[] {
  const units: AtomicLearningUnit[] = [];
  const orderRef = { next: 10 };
  let lastId: string | null = null;
  if (includeIntroLesson) {
    const intro = buildIntroUnits();
    units.push(...intro);
    lastId = intro[intro.length - 1].id;
  }
  for (const guide of ALL_LESSON_GUIDES) {
    const stage = guide.lessonId <= 13 ? 'stage-1' : 'stage-2';
    const items = makeLessonStepUnits(
      guide.lessonId,
      stage,
      guide.estimatedMinutes,
      guide.topic,
      lastId,
      orderRef
    );
    units.push(...items);
    lastId = items[items.length - 1].id;
    const rem = buildRemediationUnit(
      guide.lessonId,
      stage,
      lessonProgress[guide.lessonId],
      orderRef.next++
    );
    if (rem) {
      units.push(rem);
      lastId = rem.id;
    }
    if (guide.lessonId === 13) {
      const c1 = buildStage1Milestone(lastId ? [lastId] : [], orderRef);
      units.push(...c1);
      lastId = c1[c1.length - 1].id;
    }
  }
  units.push(...buildFinalMilestone(lastId ? [lastId] : [], orderRef));
  return units;
}
