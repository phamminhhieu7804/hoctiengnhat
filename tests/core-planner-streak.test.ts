import { describe, expect, it } from 'vitest';
import { addDaysToKey, getMondayOfWeek, getWeekDateKeys } from '../src/core/planner/date-utils';
import {
  getLessonCompletionSummary,
  getLessonUnitIds,
  mergeSyncedCompletedUnits
} from '../src/core/planner/progress-sync';
import {
  generateStudySchedule,
  getAvailableMinutesForDate
} from '../src/core/planner/schedule-engine';
import { buildCurriculumCatalog } from '../src/core/planner/unit-catalog';
import { calculateStreakSummary, getMinStreakMinutes } from '../src/core/streak/streak-engine';
import { createInitialDatabaseState, createDefaultScheduleConfig } from '../src/storage/defaults';
import { withFullLessonPassed } from '../src/storage/state-updaters';
import { withUnitsBatchToggled } from '../src/storage/workspace-updaters';

describe('Curriculum Catalog Builder', () => {
  it('builds 25 lessons, milestones, and remediation units', () => {
    const catalog = buildCurriculumCatalog(true, {
      14: {
        lessonId: 14,
        passedChunksJaToVi: [],
        passedChunksViToJa: [],
        passedFullLesson: false,
        passedKanji: false,
        passedSentenceIds: [],
        exam1BestScore: 7,
        exam2BestScore: 8
      }
    });
    expect(catalog.some((u) => u.lessonId === 0)).toBe(true);
    expect(catalog.some((u) => u.lessonId === 25)).toBe(true);
    expect(catalog.some((u) => u.examId === 'exam-mini-c1')).toBe(true);
    expect(catalog.some((u) => u.examId === 'exam-mock-n5')).toBe(true);
    expect(catalog.some((u) => u.id === 'u-14-remediation' && u.type === 'remediation')).toBe(true);
  });
});

describe('Flexible Custom-Minute Scheduler', () => {
  it('allocates arbitrary minutes per weekday and per-date overrides cleanly', () => {
    const cfg = createDefaultScheduleConfig('2026-12-07');
    const customCfg = {
      ...cfg,
      weeklyRules: {
        ...cfg.weeklyRules,
        1: { enabled: true, targetMinutes: 37 },
        2: { enabled: true, targetMinutes: 110 }
      },
      dateOverrides: {
        '2026-12-08': { dateKey: '2026-12-08', targetMinutes: 0, note: 'Bận đột xuất' },
        '2026-12-09': { dateKey: '2026-12-09', targetMinutes: 25, note: 'Học nhanh 25p' }
      }
    };
    expect(getAvailableMinutesForDate(customCfg, '2026-12-07')).toBe(37);
    expect(getAvailableMinutesForDate(customCfg, '2026-12-08')).toBe(0);
    expect(getAvailableMinutesForDate(customCfg, '2026-12-09')).toBe(25);

    const plan = generateStudySchedule(
      buildCurriculumCatalog(false, {}),
      [],
      10,
      customCfg,
      '2026-12-07',
      240
    );
    expect(plan.days['2026-12-07'].allocatedMinutes).toBeGreaterThan(0);
    expect(plan.days['2026-12-08'].isPlannedRestDay).toBe(true);
    expect(plan.days['2026-12-09'].allocatedMinutes).toBeLessThanOrEqual(25);
    expect(plan.projectedFinishDate).not.toBeNull();
    expect(plan.totalRemainingMinutes).toBe(plan.totalEstimatedMinutes);
  });
});

describe('Schedule-Aware Streak Engine', () => {
  it('preserves streak across planned rest days and tracks completed days accurately', () => {
    const start = '2026-12-01';
    const d2 = addDaysToKey(start, 1);
    const d3 = addDaysToKey(start, 2);
    const d4 = addDaysToKey(start, 3);
    const base = createDefaultScheduleConfig(start);
    const cfg = { ...base, dateOverrides: { [d3]: { dateKey: d3, targetMinutes: 0 } } };
    const logs = {
      [start]: {
        dateKey: start,
        targetMinutes: 60,
        studiedMinutes: 60,
        completedUnitIds: [],
        srsReviewedCount: 0
      },
      [d2]: {
        dateKey: d2,
        targetMinutes: 60,
        studiedMinutes: 35,
        completedUnitIds: [],
        srsReviewedCount: 0
      },
      [d4]: {
        dateKey: d4,
        targetMinutes: 60,
        studiedMinutes: 45,
        completedUnitIds: [],
        srsReviewedCount: 0
      }
    };
    expect(getMinStreakMinutes(60, 0.5)).toBe(30);
    expect(getMinStreakMinutes(20, 0.5)).toBe(15);
    const summary = calculateStreakSummary(logs, cfg, 1, d4);
    expect(summary.dayStatuses[d3]).toBe('planned_rest');
    expect(summary.currentStreak).toBe(3);
    expect(summary.heatmapDates).toHaveLength(105);
  });
});

describe('Monday-Sunday Week Helpers & Progress Sync', () => {
  it('computes Monday-to-Sunday 7-day range for any anchor date', () => {
    expect(getMondayOfWeek('2026-12-02')).toBe('2026-11-30');
    expect(getWeekDateKeys('2026-12-02')).toEqual([
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06'
    ]);
  });

  it('syncs lesson progress and planner completed units bidirectionally', () => {
    const initial = createInitialDatabaseState();
    const afterFullVocab = withFullLessonPassed(initial, 1);
    expect(afterFullVocab.completedUnitIds).toContain('u-1-vocab');
    expect(mergeSyncedCompletedUnits(afterFullVocab)).toContain('u-1-vocab');

    const unitIds = getLessonUnitIds(2);
    const afterPlannerBatch = withUnitsBatchToggled(
      afterFullVocab,
      unitIds,
      true,
      60,
      '2026-12-02'
    );
    const summary2 = getLessonCompletionSummary(
      2,
      afterPlannerBatch.lessonProgress[2],
      new Set(afterPlannerBatch.completedUnitIds)
    );
    expect(summary2.doneCount).toBe(8);
    expect(summary2.isComplete).toBe(true);
    expect(afterPlannerBatch.lessonProgress[2]?.passedFullLesson).toBe(true);
    expect(afterPlannerBatch.lessonProgress[2]?.passedKanji).toBe(true);
  });
});
