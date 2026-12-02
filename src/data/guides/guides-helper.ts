import type { LessonGuideData, LessonStepGuide } from '../../types/curriculum';
import type { TrackStage } from '../../types/planner';

export function buildStandardSteps(
  vocabHint: string,
  grammarHint: string,
  kaiwaHint: string,
  testHint: string
): readonly LessonStepGuide[] {
  return [
    {
      step: 1,
      title: 'Bước 1: Từ vựng & Kanji lõi',
      durationLabel: '30–40% thời lượng',
      instructionVi: vocabHint
    },
    {
      step: 2,
      title: 'Bước 2: Ngữ pháp & Ghi chú bẫy',
      durationLabel: '30–35% thời lượng',
      instructionVi: grammarHint
    },
    {
      step: 3,
      title: 'Bước 3: Đọc hiểu, Kaiwa & AI Drill',
      durationLabel: '20% thời lượng',
      instructionVi: kaiwaHint
    },
    {
      step: 4,
      title: 'Bước 4: Đề kiểm tra & Sổ lỗi sai',
      durationLabel: '15–20% thời lượng',
      instructionVi: testHint
    }
  ];
}

export function defineGuide(
  lessonId: number,
  stage: TrackStage,
  meta: Omit<LessonGuideData, 'lessonId' | 'stage'>
): LessonGuideData {
  return {
    lessonId,
    stage,
    ...meta
  };
}
