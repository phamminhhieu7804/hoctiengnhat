export type DayStreakStatus =
  'planned_rest' | 'completed' | 'partial' | 'frozen' | 'missed' | 'upcoming';

export interface DailyActivityLog {
  readonly dateKey: string;
  readonly targetMinutes: number;
  readonly studiedMinutes: number;
  readonly completedUnitIds: readonly string[];
  readonly srsReviewedCount: number;
  readonly freezeUsed?: boolean;
}

export interface StreakSummary {
  readonly currentStreak: number;
  readonly longestStreak: number;
  readonly totalActiveStudyDays: number;
  readonly totalMinutesStudied: number;
  readonly freezeTokens: number;
  readonly dayStatuses: Readonly<Record<string, DayStreakStatus>>;
  readonly heatmapDates: readonly {
    readonly dateKey: string;
    readonly minutes: number;
    readonly status: DayStreakStatus;
  }[];
}
