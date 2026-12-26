import { ChevronRight, Flame, HardDrive, Shield, StickyNote, Trophy } from 'lucide-react';
import { N5_CORE_KANJI } from '../../data/kanji';
import { ALL_SENTENCES } from '../../data/sentences';
import { ALL_VOCAB } from '../../data/vocab';
import type { AppSettings, StudyDatabaseState } from '../../types/progress';
import type { DayStreakStatus, StreakSummary } from '../../types/streak';
import { MistakeNotebook } from '../settings/MistakeNotebook';
import { PwaInstallCard } from '../settings/PwaInstallCard';

interface AnalyticsStreakScreenProps {
  readonly db: StudyDatabaseState;
  readonly streak: StreakSummary;
  readonly totalEstimatedMinutes: number;
  readonly totalRemainingMinutes: number;
  readonly onUpdateSettings?: (patch: Partial<AppSettings>) => void;
  readonly onToggleShowFurigana: () => void;
  readonly onToggleRomaji: () => void;
  readonly onOpenNotes?: () => void;
  readonly onReviewMistakes?: () => void;
}

const HEAT_CELL_CLASS: Readonly<Record<DayStreakStatus, string>> = {
  completed: 'bg-[#34c759]',
  partial: 'bg-[#7ddea0]',
  frozen: 'bg-sky-400/75',
  planned_rest: 'bg-[var(--ux-surface-3)]',
  missed: 'bg-[var(--ux-danger)]/45',
  upcoming: 'bg-[var(--ux-surface-2)]'
};

function IosToggleRow(p: { label: string; hint: string; checked: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={p.checked}
      onClick={p.onToggle}
      className="flex w-full items-center justify-between gap-3 border-b border-[var(--ux-line)] py-3 text-left last:border-b-0"
    >
      <div className="min-w-0">
        <p className="text-xs font-bold text-[var(--ux-ink)]">{p.label}</p>
        <p className="text-[11px] text-[var(--ux-ink-2)]">{p.hint}</p>
      </div>
      <span
        aria-hidden="true"
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${p.checked ? 'bg-[#34c759]' : 'bg-[var(--ux-surface-3)]'}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-all ${p.checked ? 'right-0.5' : 'left-0.5'}`}
        />
      </span>
    </button>
  );
}

function buildStatItems(db: StudyDatabaseState, streak: StreakSummary) {
  const learned = ALL_VOCAB.filter((v) => (db.vocabProgress[v.id]?.srsLevel ?? 0) >= 1).length;
  const kanjiDone = N5_CORE_KANJI.filter((k) => db.kanjiProgress[k.char]?.passed).length;
  const sentDone = Object.values(db.lessonProgress).reduce(
    (acc, lp) => acc + lp.passedSentenceIds.length,
    0
  );
  return [
    {
      label: 'Từ đã thuộc',
      val: `${learned}/${ALL_VOCAB.length}`,
      icon: Trophy,
      tone: 'text-[var(--ux-accent)]'
    },
    {
      label: 'Kanji Sách',
      val: `${kanjiDone}/${N5_CORE_KANJI.length}`,
      icon: Trophy,
      tone: 'text-[var(--ux-accent)]'
    },
    {
      label: 'Câu dịch',
      val: `${sentDone}/${ALL_SENTENCES.length}`,
      icon: Trophy,
      tone: 'text-[var(--ux-mint)]'
    },
    {
      label: 'Chuỗi ngày',
      val: `${streak.currentStreak} ngày`,
      icon: Flame,
      tone: 'text-[var(--ux-warn)]'
    },
    {
      label: 'Kỷ lục',
      val: `${streak.longestStreak} ngày`,
      icon: Trophy,
      tone: 'text-[var(--ux-accent)]'
    },
    {
      label: 'Vé đóng băng',
      val: `${streak.freezeTokens} vé`,
      icon: Shield,
      tone: 'text-sky-500'
    }
  ];
}

function StreakStatCards({ db, streak }: { db: StudyDatabaseState; streak: StreakSummary }) {
  const cards = buildStatItems(db, streak);
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.label} className="apple-card p-3.5">
            <p
              className={`flex items-center gap-1 whitespace-nowrap text-[11px] font-bold ${c.tone}`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {c.label}
            </p>
            <p className="tabular-nums mt-1 text-lg font-extrabold">{c.val}</p>
          </div>
        );
      })}
    </div>
  );
}

function HeatmapPanel({ streak }: { streak: StreakSummary }) {
  return (
    <div className="apple-card space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-extrabold">Bản đồ nhiệt 15 tuần</h3>
        <span className="tabular-nums text-xs font-semibold text-[var(--ux-ink-2)]">
          Tổng: {Math.round((streak.totalMinutesStudied / 60) * 10) / 10} giờ ·{' '}
          {streak.totalActiveStudyDays} ngày học
        </span>
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="inline-grid grid-flow-col grid-rows-7 gap-1">
          {streak.heatmapDates.map((d) => (
            <div
              key={d.dateKey}
              title={`${d.dateKey}: ${d.minutes} phút (${d.status})`}
              className={`h-3.5 w-3.5 rounded-[4px] ${HEAT_CELL_CLASS[d.status]}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsCard(
  p: Pick<
    AnalyticsStreakScreenProps,
    'db' | 'onUpdateSettings' | 'onToggleShowFurigana' | 'onToggleRomaji'
  >
) {
  const s = p.db.settings;
  return (
    <div className="apple-card px-4 py-1">
      <IosToggleRow
        label="Chế độ Siêu nghiêm khắc"
        hint="Sai 1 từ sẽ học lại toàn bộ bài đó"
        checked={s.strictnessMode === 'lesson'}
        onToggle={() =>
          p.onUpdateSettings?.({
            strictnessMode: s.strictnessMode === 'lesson' ? 'group' : 'lesson'
          })
        }
      />
      <IosToggleRow
        label="Mặc định hiện Furigana"
        hint="Hiện cách đọc phía trên chữ Hán"
        checked={s.defaultShowFurigana}
        onToggle={p.onToggleShowFurigana}
      />
      <IosToggleRow
        label="Bật bộ gõ Romaji → Kana"
        hint="Gõ gakusei tự chuyển がくせい (an toàn IME)"
        checked={s.romajiImeEnabled}
        onToggle={p.onToggleRomaji}
      />
      <IosToggleRow
        label="Tự động đọc phát âm (ja-JP)"
        hint="Tự phát âm khi mở thẻ mặt trước Nhật → Việt"
        checked={s.autoPlayAudio}
        onToggle={() => p.onUpdateSettings?.({ autoPlayAudio: !s.autoPlayAudio })}
      />
    </div>
  );
}

function RoadmapProgressCard({ total, remaining }: { total: number; remaining: number }) {
  const doneMin = Math.max(0, total - remaining);
  const pct = total > 0 ? Math.min(100, Math.round((doneMin / total) * 100)) : 0;
  return (
    <div className="apple-card space-y-2 p-4">
      <div className="flex items-center justify-between text-xs font-bold">
        <span>Tiến độ lộ trình JLPT N5 (~{Math.round(total / 60)} giờ)</span>
        <span className="tabular-nums text-[var(--ux-accent)]">{pct}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--ux-surface-2)]">
        <div
          className="h-full rounded-full bg-[var(--ux-accent)] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function AnalyticsLowerGrid(props: AnalyticsStreakScreenProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
      <div className="space-y-4">
        <HeatmapPanel streak={props.streak} />
        <MistakeNotebook
          vocabProgress={props.db.vocabProgress}
          onReviewMistakes={props.onReviewMistakes ?? (() => {})}
        />
      </div>
      <div className="space-y-4">
        <SettingsCard {...props} />
        <section className="apple-card space-y-1.5 p-4">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
            <HardDrive className="h-4 w-4 text-[var(--ux-mint)]" aria-hidden="true" /> Tự động lưu
            trên máy
          </h3>
          <p className="text-xs text-[var(--ux-ink-2)]">
            Mọi tiến độ học, bài đã mở khóa, lịch tuần và điểm thi được lưu trực tiếp trong trình
            duyệt.
          </p>
        </section>
        <PwaInstallCard />
      </div>
    </div>
  );
}

/**
 * Unified Progress, 15-week Heatmap, Mistake Notebook, Quick Notes access (mobile), and iOS-style Study Settings.
 */
export function AnalyticsStreakScreen(props: AnalyticsStreakScreenProps) {
  return (
    <div className="space-y-4">
      <StreakStatCards db={props.db} streak={props.streak} />
      <RoadmapProgressCard
        total={props.totalEstimatedMinutes}
        remaining={props.totalRemainingMinutes}
      />
      {props.onOpenNotes && (
        <button
          type="button"
          onClick={props.onOpenNotes}
          className="apple-card flex min-h-12 w-full items-center justify-between gap-2 px-4 text-left text-xs font-bold md:hidden"
        >
          <span className="flex items-center gap-2">
            <StickyNote className="h-4 w-4 text-[var(--ux-accent)]" aria-hidden="true" />
            Mở Sổ Ghi chép, 29 Bẫy vàng & Lỗi sai
          </span>
          <ChevronRight className="h-4 w-4 text-[var(--ux-ink-3)]" aria-hidden="true" />
        </button>
      )}
      <AnalyticsLowerGrid {...props} />
    </div>
  );
}
