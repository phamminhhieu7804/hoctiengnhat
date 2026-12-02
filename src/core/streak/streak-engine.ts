import type { StudyScheduleConfig } from '../../types/planner';
import type { DailyActivityLog, DayStreakStatus, StreakSummary } from '../../types/streak';
import { addDaysToKey, getTodayDateKey } from '../planner/date-utils';
import { getAvailableMinutesForDate } from '../planner/schedule-engine';

const HEATMAP_DAYS = 105;

export function getMinStreakMinutes(targetMinutes: number, minStreakRatio: number): number {
  if (targetMinutes <= 0) return 0;
  return Math.min(targetMinutes, Math.max(15, Math.round(targetMinutes * minStreakRatio)));
}

function resolvePastDayStatus(
  target: number,
  studied: number,
  minReq: number,
  freezeAvail: number
): { status: DayStreakStatus; spentFreeze: number } {
  if (target === 0) return { status: studied > 0 ? 'completed' : 'planned_rest', spentFreeze: 0 };
  if (studied >= minReq) return { status: 'completed', spentFreeze: 0 };
  if (studied > 0) return { status: 'partial', spentFreeze: 0 };
  if (freezeAvail > 0) return { status: 'frozen', spentFreeze: 1 };
  return { status: 'missed', spentFreeze: 0 };
}

function collectOrderedDates(startDate: string, endDate: string): string[] {
  const keys: string[] = [];
  let cursor = startDate;
  for (let i = 0; i < 400; i++) {
    keys.push(cursor);
    if (cursor >= endDate) break;
    cursor = addDaysToKey(cursor, 1);
  }
  return keys;
}

interface StreakAccumulator {
  streak: number;
  longest: number;
  activeDays: number;
  totalMinutes: number;
  freezes: number;
  rewardCount: number;
  dayStatuses: Record<string, DayStreakStatus>;
}

function evaluateDayIntoAcc(
  acc: StreakAccumulator,
  key: string,
  todayKey: string,
  target: number,
  studied: number,
  hasLog: boolean,
  config: StudyScheduleConfig
): void {
  acc.totalMinutes += studied;
  if (studied > 0) acc.activeDays++;
  const minReq = getMinStreakMinutes(target, config.minStreakRatio);

  if (key === todayKey) {
    const st: DayStreakStatus =
      target === 0 && studied === 0
        ? 'planned_rest'
        : studied >= minReq && minReq > 0
          ? 'completed'
          : studied > 0
            ? 'partial'
            : 'upcoming';
    acc.dayStatuses[key] = st;
    if (st === 'completed') acc.streak++;
  } else if (key < config.startDate && !hasLog) {
    acc.dayStatuses[key] = 'upcoming';
  } else {
    const res = resolvePastDayStatus(target, studied, minReq, acc.freezes);
    acc.dayStatuses[key] = res.status;
    acc.freezes -= res.spentFreeze;
    if (res.status === 'completed') {
      acc.streak++;
      acc.rewardCount++;
      if (acc.rewardCount % 7 === 0) acc.freezes = Math.min(3, acc.freezes + 1);
    } else if (res.status === 'partial' || res.status === 'missed') {
      acc.streak = 0;
      acc.rewardCount = 0;
    }
  }
  acc.longest = Math.max(acc.longest, acc.streak);
}

/**
 * Evaluates schedule-aware study streak, freeze tokens, and 15-week activity heatmap.
 */
export function calculateStreakSummary(
  dailyLogs: Readonly<Record<string, DailyActivityLog>>,
  config: StudyScheduleConfig,
  bonusFreezeTokens: number = 0,
  todayKey: string = getTodayDateKey()
): StreakSummary {
  const heatmapStart = addDaysToKey(todayKey, -(HEATMAP_DAYS - 1));
  const logKeys = Object.keys(dailyLogs).sort();
  const earliest = logKeys[0] && logKeys[0] < config.startDate ? logKeys[0] : config.startDate;
  const scanStart = earliest < heatmapStart ? earliest : heatmapStart;
  const acc: StreakAccumulator = {
    streak: 0,
    longest: 0,
    activeDays: 0,
    totalMinutes: 0,
    freezes: Math.max(0, bonusFreezeTokens),
    rewardCount: 0,
    dayStatuses: {}
  };

  for (const key of collectOrderedDates(scanStart, todayKey)) {
    const log = dailyLogs[key];
    evaluateDayIntoAcc(
      acc,
      key,
      todayKey,
      log?.targetMinutes ?? getAvailableMinutesForDate(config, key),
      log?.studiedMinutes ?? 0,
      Boolean(log),
      config
    );
  }

  return {
    currentStreak: acc.streak,
    longestStreak: acc.longest,
    totalActiveStudyDays: acc.activeDays,
    totalMinutesStudied: acc.totalMinutes,
    freezeTokens: acc.freezes,
    dayStatuses: acc.dayStatuses,
    heatmapDates: collectOrderedDates(heatmapStart, todayKey).map((dateKey) => ({
      dateKey,
      minutes: dailyLogs[dateKey]?.studiedMinutes ?? 0,
      status: acc.dayStatuses[dateKey] ?? 'upcoming'
    }))
  };
}
