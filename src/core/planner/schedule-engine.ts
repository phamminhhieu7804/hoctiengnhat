import type {
  AllocatedBlock,
  AllocatedDayPlan,
  AtomicLearningUnit,
  SchedulePlanResult,
  StudyScheduleConfig,
  WeekdayIndex
} from '../../types/planner';
import { addDaysToKey, getTodayDateKey, parseDateKey } from './date-utils';

interface PendingUnitSlice {
  readonly unit: AtomicLearningUnit;
  remainingMinutes: number;
  slices: AllocatedBlock[];
}

/**
 * Returns the learner's configured available study minutes for a specific calendar date.
 * Custom date overrides always take precedence over the weekly weekday rule.
 */
export function getAvailableMinutesForDate(config: StudyScheduleConfig, dateKey: string): number {
  const override = config.dateOverrides[dateKey];
  if (override !== undefined) {
    return Math.max(0, Math.round(override.targetMinutes));
  }
  const weekday = parseDateKey(dateKey).getDay() as WeekdayIndex;
  const rule = config.weeklyRules[weekday];
  if (!rule || !rule.enabled) {
    return 0;
  }
  return Math.max(0, Math.round(rule.targetMinutes));
}

function makeSrsBlock(dateKey: string, dueCount: number, mins: number): AllocatedBlock {
  return {
    blockId: `srs-${dateKey}`,
    dateKey,
    unitId: `srs-${dateKey}`,
    lessonId: 0,
    kind: 'srs',
    title: `Ôn thẻ SRS đến hạn (${dueCount} từ/Kanji)`,
    summary: 'Giữ trí nhớ dài hạn trước khi nạp kiến thức mới.',
    type: 'srs-review',
    assignedMinutes: mins,
    status: 'pending'
  };
}

function computeSrsMinutes(dayBudget: number, dueSrsCount: number, ratio: number): number {
  if (dayBudget < 20 || dueSrsCount <= 0) return 0;
  const clamped = Math.max(5, Math.min(30, Math.round(dayBudget * ratio)));
  return Math.min(clamped, Math.floor(dayBudget * 0.4));
}

function createSliceBlock(item: PendingUnitSlice, dateKey: string, mins: number): AllocatedBlock {
  const block: AllocatedBlock = {
    blockId: `${item.unit.id}-${dateKey}-${item.slices.length + 1}`,
    dateKey,
    unitId: item.unit.id,
    lessonId: item.unit.lessonId,
    kind: 'curriculum',
    title: item.unit.title,
    summary: item.unit.summary,
    type: item.unit.type,
    assignedMinutes: mins,
    status: 'pending',
    examId: item.unit.examId
  };
  item.slices.push(block);
  return block;
}

function allocateDayUnits(
  queue: PendingUnitSlice[],
  cursorRef: { idx: number },
  dateKey: string,
  budgetStart: number
): { blocks: AllocatedBlock[]; stage1Hit: string | null } {
  const blocks: AllocatedBlock[] = [];
  let budget = budgetStart;
  let stage1Hit: string | null = null;

  while (cursorRef.idx < queue.length && budget > 0) {
    const cur = queue[cursorRef.idx];
    if (cur.remainingMinutes <= budget) {
      blocks.push(createSliceBlock(cur, dateKey, cur.remainingMinutes));
      budget -= cur.remainingMinutes;
      cur.remainingMinutes = 0;
      if (cur.unit.lessonId === 101 && cur.unit.type === 'milestone-exam') {
        stage1Hit = dateKey;
      }
      cursorRef.idx++;
    } else {
      const canSplit = (cur.unit.splittable && budget >= 10) || budget === budgetStart;
      if (!canSplit) break;
      blocks.push(createSliceBlock(cur, dateKey, budget));
      cur.remainingMinutes -= budget;
      budget = 0;
    }
  }
  return { blocks, stage1Hit };
}

function finalizeSliceTotals(queue: readonly PendingUnitSlice[]): void {
  for (const item of queue) {
    if (item.slices.length <= 1) continue;
    const total = item.slices.length;
    for (let i = 0; i < total; i++) {
      item.slices[i] = { ...item.slices[i], sliceIndex: i + 1, totalSlices: total };
    }
  }
}

function detectBadge(blocks: readonly AllocatedBlock[]): AllocatedDayPlan['milestoneBadge'] {
  if (blocks.some((b) => b.unitId === 'u-milestone-n5-exam')) return 'mock-jlpt-n5';
  if (blocks.some((b) => b.unitId === 'u-milestone-c1-exam')) return 'mini-test-c1';
  if (blocks.some((b) => b.unitId === 'u-milestone-c1-review')) return 'stage-1-review';
  return undefined;
}

function buildDayPlanMap(
  orderedKeys: readonly string[],
  drafts: Record<string, { available: number; blocks: AllocatedBlock[] }>,
  queue: readonly PendingUnitSlice[]
): Record<string, AllocatedDayPlan> {
  const days: Record<string, AllocatedDayPlan> = {};
  for (const dateKey of orderedKeys) {
    const draft = drafts[dateKey];
    const finalized = draft.blocks.map((b) => {
      const owner = queue.find((q) => q.unit.id === b.unitId);
      return owner?.slices.find((s) => s.blockId === b.blockId) ?? b;
    });
    days[dateKey] = {
      dateKey,
      availableMinutes: draft.available,
      allocatedMinutes: finalized.reduce((acc, b) => acc + b.assignedMinutes, 0),
      isPlannedRestDay: draft.available === 0,
      blocks: finalized,
      milestoneBadge: detectBadge(finalized)
    };
  }
  return days;
}

function allocateSingleDay(
  queue: PendingUnitSlice[],
  cursorRef: { idx: number },
  dateKey: string,
  dayIdx: number,
  dueSrsCount: number,
  config: StudyScheduleConfig
): { available: number; blocks: AllocatedBlock[]; stage1Hit: string | null } {
  const available = getAvailableMinutesForDate(config, dateKey);
  const blocks: AllocatedBlock[] = [];
  let budget = available;
  if (dayIdx === 0 && available > 0 && dueSrsCount > 0) {
    const srsMin = computeSrsMinutes(available, dueSrsCount, config.srsBudgetRatio);
    if (srsMin > 0) {
      blocks.push(makeSrsBlock(dateKey, dueSrsCount, srsMin));
      budget -= srsMin;
    }
  }
  const alloc = allocateDayUnits(queue, cursorRef, dateKey, budget);
  blocks.push(...alloc.blocks);
  return { available, blocks, stage1Hit: alloc.stage1Hit };
}

/**
 * Allocates uncompleted learning units dynamically across upcoming days based on custom budgets.
 */
export function generateStudySchedule(
  catalog: readonly AtomicLearningUnit[],
  completedUnitIds: readonly string[],
  dueSrsCount: number,
  config: StudyScheduleConfig,
  fromDateKey: string = getTodayDateKey(),
  horizonDays: number = 240
): SchedulePlanResult {
  const doneSet = new Set(completedUnitIds);
  const queue: PendingUnitSlice[] = catalog
    .filter((u) => !doneSet.has(u.id))
    .map((unit) => ({ unit, remainingMinutes: unit.estimatedMinutes, slices: [] }));
  const totalRemainingMinutes = queue.reduce((acc, q) => acc + q.remainingMinutes, 0);

  const drafts: Record<string, { available: number; blocks: AllocatedBlock[] }> = {};
  const orderedDateKeys: string[] = [];
  const cursorRef = { idx: 0 };
  const start = config.startDate > fromDateKey ? config.startDate : fromDateKey;
  let stage1FinishDate: string | null = null;
  let projectedFinishDate: string | null = queue.length === 0 ? start : null;

  for (let i = 0; i < horizonDays; i++) {
    const dateKey = addDaysToKey(start, i);
    orderedDateKeys.push(dateKey);
    const dayRes = allocateSingleDay(queue, cursorRef, dateKey, i, dueSrsCount, config);
    if (!stage1FinishDate && dayRes.stage1Hit) stage1FinishDate = dayRes.stage1Hit;
    drafts[dateKey] = { available: dayRes.available, blocks: dayRes.blocks };
    if (cursorRef.idx >= queue.length && projectedFinishDate === null) {
      projectedFinishDate = dateKey;
      if (i >= 34) break;
    }
  }

  finalizeSliceTotals(queue);
  return {
    days: buildDayPlanMap(orderedDateKeys, drafts, queue),
    orderedDateKeys,
    projectedFinishDate,
    stage1FinishDate,
    totalRemainingMinutes,
    totalEstimatedMinutes: catalog.reduce((acc, u) => acc + u.estimatedMinutes, 0),
    unallocatedUnitCount: Math.max(0, queue.length - cursorRef.idx)
  };
}
