import { Flame, HardDrive, Shield, Trophy } from 'lucide-react';
import type { StudyDatabaseState } from '../../types/progress';
import type { DayStreakStatus, StreakSummary } from '../../types/streak';
import { PwaInstallCard } from '../settings/PwaInstallCard';

interface AnalyticsStreakScreenProps {
  readonly db: StudyDatabaseState;
  readonly streak: StreakSummary;
  readonly totalEstimatedMinutes: number;
  readonly totalRemainingMinutes: number;
  readonly onToggleShowFurigana: () => void;
  readonly onToggleRomaji: () => void;
}

const HEAT_CELL_CLASS: Readonly<Record<DayStreakStatus, string>> = {
  completed: 'bg-[var(--ux-mint)]',
  partial: 'bg-[var(--ux-accent-2)]/70',
  frozen: 'bg-sky-400/70',
  planned_rest: 'bg-[var(--ux-surface-3)]',
  missed: 'bg-[var(--ux-danger)]/50',
  upcoming: 'bg-[var(--ux-surface-2)]'
};

function StreakStatCards({ streak }: { streak: StreakSummary }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5">
        <p className="flex items-center gap-1 text-[11px] font-bold text-[var(--ux-warn)]">
          <Flame className="h-3.5 w-3.5" /> Chuỗi hiện tại
        </p>
        <p className="mt-1 text-xl font-extrabold">{streak.currentStreak} ngày</p>
      </div>
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5">
        <p className="flex items-center gap-1 text-[11px] font-bold text-[var(--ux-accent)]">
          <Trophy className="h-3.5 w-3.5" /> Kỷ lục
        </p>
        <p className="mt-1 text-xl font-extrabold">{streak.longestStreak} ngày</p>
      </div>
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5">
        <p className="flex items-center gap-1 text-[11px] font-bold text-sky-500">
          <Shield className="h-3.5 w-3.5" /> Đóng băng
        </p>
        <p className="mt-1 text-xl font-extrabold">{streak.freezeTokens} vé</p>
      </div>
    </div>
  );
}

function HeatmapPanel({ streak }: { streak: StreakSummary }) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-extrabold">Bản đồ nhiệt 15 tuần</h3>
        <span className="text-xs font-semibold text-[var(--ux-ink-2)]">
          Tổng: {Math.round((streak.totalMinutesStudied / 60) * 10) / 10} giờ •{' '}
          {streak.totalActiveStudyDays} ngày học
        </span>
      </div>
      <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-1">
        {streak.heatmapDates.map((d) => (
          <div
            key={d.dateKey}
            title={`${d.dateKey}: ${d.minutes} phút (${d.status})`}
            className={`h-3.5 w-3.5 rounded-[4px] ${HEAT_CELL_CLASS[d.status]}`}
          />
        ))}
      </div>
    </div>
  );
}

function RoadmapBar({
  totalEstimatedMinutes,
  totalRemainingMinutes
}: {
  totalEstimatedMinutes: number;
  totalRemainingMinutes: number;
}) {
  const completedMinutes = Math.max(0, totalEstimatedMinutes - totalRemainingMinutes);
  const pct =
    totalEstimatedMinutes > 0
      ? Math.min(100, Math.round((completedMinutes / totalEstimatedMinutes) * 100))
      : 0;
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2">
      <div className="flex items-center justify-between text-xs font-bold">
        <span>Tiến độ lộ trình JLPT N5 (~{Math.round(totalEstimatedMinutes / 60)} giờ)</span>
        <span className="text-[var(--ux-accent)]">{pct}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-[var(--ux-surface-2)]">
        <div
          className="h-full rounded-full bg-[var(--ux-accent)] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function AnalyticsStreakScreen(props: AnalyticsStreakScreenProps) {
  return (
    <div className="space-y-5">
      <StreakStatCards streak={props.streak} />
      <RoadmapBar
        totalEstimatedMinutes={props.totalEstimatedMinutes}
        totalRemainingMinutes={props.totalRemainingMinutes}
      />
      <HeatmapPanel streak={props.streak} />
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
        <h3 className="text-sm font-extrabold">Tùy chọn hiển thị & Nhập liệu</h3>
        <div className="flex flex-wrap gap-4 text-xs font-semibold">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={props.db.settings.defaultShowFurigana}
              onChange={props.onToggleShowFurigana}
              className="accent-[var(--ux-accent)]"
            />
            Mặc định hiện Furigana
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={props.db.settings.romajiImeEnabled}
              onChange={props.onToggleRomaji}
              className="accent-[var(--ux-accent)]"
            />
            Bật bộ gõ Romaji → Kana
          </label>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-1.5">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
            <HardDrive className="h-4 w-4 text-[var(--ux-mint)]" /> Tự động lưu trên máy
          </h3>
          <p className="text-xs text-[var(--ux-ink-2)]">
            Mọi tiến độ học, bài đã mở khóa, lịch tuần và điểm thi được tự động lưu trực tiếp vào bộ
            nhớ localStorage trên trình duyệt của bạn.
          </p>
        </section>
        <PwaInstallCard />
      </div>
    </div>
  );
}
