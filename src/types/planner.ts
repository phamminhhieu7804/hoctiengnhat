export type TrackStage = 'intro' | 'stage-1' | 'review-1' | 'stage-2' | 'final-review';

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = CN, 1 = T2 .. 6 = T7

export type UnitType =
  | 'intro-kana'
  | 'vocab-batch'
  | 'kanji-set'
  | 'grammar-point'
  | 'trap-notes'
  | 'dialogue-culture'
  | 'ai-drill'
  | 'exam-grammar'
  | 'exam-vocab-kanji'
  | 'milestone-review'
  | 'milestone-exam'
  | 'remediation';

export interface AtomicLearningUnit {
  readonly id: string;
  readonly lessonId: number; // 0 = Bài nhập môn, 1..25 = 25 bài chính, 101 = Ôn C1, 102 = Thi thử N5
  readonly stage: TrackStage;
  readonly step: 1 | 2 | 3 | 4;
  readonly orderIndex: number;
  readonly type: UnitType;
  readonly title: string;
  readonly summary: string;
  readonly estimatedMinutes: number;
  readonly splittable: boolean;
  readonly prerequisiteUnitIds: readonly string[];
  readonly examId?: string;
}

export interface WeeklyAvailabilityRule {
  readonly enabled: boolean;
  readonly targetMinutes: number; // Cho phép nhập tự do bất kỳ số phút > 0 (VD: 15, 25, 45, 75, 110...)
  readonly preferredStartTime?: string;
}

export interface DateOverride {
  readonly dateKey: string; // YYYY-MM-DD (giờ địa phương)
  readonly targetMinutes: number; // 0 = ngày nghỉ bận đột xuất; >0 = tự chọn phút học riêng
  readonly note?: string;
}

export interface StudyScheduleConfig {
  readonly startDate: string;
  readonly includeIntroLesson: boolean;
  readonly weeklyRules: Readonly<Record<WeekdayIndex, WeeklyAvailabilityRule>>;
  readonly dateOverrides: Readonly<Record<string, DateOverride>>;
  readonly srsBudgetRatio: number; // Mặc định 0.18 (18% quỹ phút cho SRS)
  readonly minStreakRatio: number; // Mặc định 0.50 (hoặc tối thiểu 15 phút)
  readonly strictUnlockThreshold: number; // Mặc định 16/20 (0.8)
}

export interface AllocatedBlock {
  readonly blockId: string;
  readonly dateKey: string;
  readonly unitId: string;
  readonly lessonId: number;
  readonly kind: 'srs' | 'curriculum';
  readonly title: string;
  readonly summary: string;
  readonly type: UnitType | 'srs-review';
  readonly assignedMinutes: number;
  readonly sliceIndex?: number;
  readonly totalSlices?: number;
  readonly status: 'pending' | 'completed';
  readonly examId?: string;
}

export interface AllocatedDayPlan {
  readonly dateKey: string;
  readonly availableMinutes: number;
  readonly allocatedMinutes: number;
  readonly isPlannedRestDay: boolean;
  readonly blocks: readonly AllocatedBlock[];
  readonly milestoneBadge?: 'stage-1-review' | 'mini-test-c1' | 'mock-jlpt-n5';
}

export interface SchedulePlanResult {
  readonly days: Readonly<Record<string, AllocatedDayPlan>>;
  readonly orderedDateKeys: readonly string[];
  readonly projectedFinishDate: string | null;
  readonly stage1FinishDate: string | null;
  readonly totalRemainingMinutes: number;
  readonly totalEstimatedMinutes: number;
  readonly unallocatedUnitCount: number;
}
