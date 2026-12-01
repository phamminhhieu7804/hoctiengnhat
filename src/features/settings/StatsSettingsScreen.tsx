import { ProgressBar } from '../../components/ProgressBar';
import { SkyThemeToggle } from '../../components/SkyThemeToggle';
import { KANJI_DICTIONARY } from '../../data/kanji';
import { ALL_SENTENCES } from '../../data/sentences';
import { ALL_VOCAB } from '../../data/vocab';
import type { AppSettings, StudyDatabaseState } from '../../types/progress';
import { BackupPanel } from './BackupPanel';
import { MistakeNotebook } from './MistakeNotebook';
import { PwaInstallCard } from './PwaInstallCard';

interface StatsSettingsScreenProps {
  readonly db: StudyDatabaseState;
  readonly onUpdateSettings: (patch: Partial<AppSettings>) => void;
  readonly onImportDb: (next: StudyDatabaseState) => void;
  readonly onReviewMistakes: () => void;
}

function ToggleRow({
  label,
  hint,
  checked,
  onToggle
}: {
  label: string;
  hint: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={checked}
      className="flex w-full items-center justify-between gap-3 rounded-xl bg-[var(--color-bg-subtle)] px-3.5 py-2.5 text-left"
    >
      <div>
        <p className="text-xs font-bold text-[var(--color-text-primary)]">{label}</p>
        <p className="text-[11px] text-[var(--color-text-secondary)]">{hint}</p>
      </div>
      <span
        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
          checked
            ? 'bg-[var(--color-brand-primary)] text-[var(--color-text-on-primary)]'
            : 'bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'
        }`}
      >
        {checked ? 'BẬT' : 'TẮT'}
      </span>
    </button>
  );
}

function OverviewGrid({ db }: { db: StudyDatabaseState }) {
  const learned = ALL_VOCAB.filter((v) => (db.vocabProgress[v.id]?.srsLevel ?? 0) >= 1).length;
  const deep = ALL_VOCAB.filter((v) => (db.vocabProgress[v.id]?.srsLevel ?? 0) >= 4).length;
  const kanjiDone = KANJI_DICTIONARY.filter((k) => db.kanjiProgress[k.char]?.passed).length;
  const sentDone = Object.values(db.lessonProgress).reduce(
    (acc, lp) => acc + lp.passedSentenceIds.length,
    0
  );

  return (
    <section className="space-y-3 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4">
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-[var(--color-bg-subtle)] p-2.5">
          <p className="font-mono-num text-lg font-extrabold text-[var(--color-brand-primary)]">
            {learned}/{ALL_VOCAB.length}
          </p>
          <p className="text-[11px] text-[var(--color-text-secondary)]">Từ đã thuộc (SRS ≥ 1)</p>
        </div>
        <div className="rounded-xl bg-[var(--color-bg-subtle)] p-2.5">
          <p className="font-mono-num text-lg font-extrabold text-[var(--color-success)]">{deep}</p>
          <p className="text-[11px] text-[var(--color-text-secondary)]">Nhớ dài hạn (14–30 ngày)</p>
        </div>
        <div className="rounded-xl bg-[var(--color-bg-subtle)] p-2.5">
          <p className="font-mono-num text-lg font-extrabold">
            {kanjiDone}/{KANJI_DICTIONARY.length}
          </p>
          <p className="text-[11px] text-[var(--color-text-secondary)]">Chữ Hán đã đạt</p>
        </div>
        <div className="rounded-xl bg-[var(--color-bg-subtle)] p-2.5">
          <p className="font-mono-num text-lg font-extrabold">
            {sentDone}/{ALL_SENTENCES.length}
          </p>
          <p className="text-[11px] text-[var(--color-text-secondary)]">Câu dịch đã đạt</p>
        </div>
      </div>
      <ProgressBar percent={(learned / ALL_VOCAB.length) * 100} />
    </section>
  );
}

function DarkModeRow({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--color-bg-subtle)] px-3.5 py-2.5">
      <div>
        <p className="text-xs font-bold text-[var(--color-text-primary)]">
          Giao diện Ban đêm (Dark Mode)
        </p>
        <p className="text-[11px] text-[var(--color-text-secondary)]">
          Giảm chói mắt khi học buổi tối
        </p>
      </div>
      <SkyThemeToggle isDark={isDark} onToggle={onToggle} size="sm" />
    </div>
  );
}

function StudySettingsCard({
  settings,
  onUpdate
}: {
  settings: AppSettings;
  onUpdate: (patch: Partial<AppSettings>) => void;
}) {
  return (
    <section className="space-y-2 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4">
      <h3 className="text-sm font-bold text-[var(--color-text-primary)]">Cài đặt học tập</h3>
      <ToggleRow
        label="Chế độ Siêu nghiêm khắc (Reset cả bài)"
        hint="Sai 1 từ ở bất kỳ nhóm nào cũng reset lại tiến độ toàn bộ bài đó"
        checked={settings.strictnessMode === 'lesson'}
        onToggle={() =>
          onUpdate({ strictnessMode: settings.strictnessMode === 'lesson' ? 'group' : 'lesson' })
        }
      />
      <ToggleRow
        label="Tự chuyển Romaji → Kana khi gõ tiếng Nhật"
        hint="Gõ gakusei tự chấm thành がくせい (ha=は, he=へ, wo=を)"
        checked={settings.romajiImeEnabled}
        onToggle={() => onUpdate({ romajiImeEnabled: !settings.romajiImeEnabled })}
      />
      <ToggleRow
        label="Tự động đọc phát âm (ja-JP)"
        hint="Tự phát âm khi mở thẻ mặt trước Nhật → Việt"
        checked={settings.autoPlayAudio}
        onToggle={() => onUpdate({ autoPlayAudio: !settings.autoPlayAudio })}
      />
      <DarkModeRow
        isDark={settings.theme === 'dark'}
        onToggle={() => onUpdate({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
      />
    </section>
  );
}

/**
 * Displays overall SRS mastery stats, mistake notebook, study strictness settings, and PWA backup.
 */
export function StatsSettingsScreen({
  db,
  onUpdateSettings,
  onImportDb,
  onReviewMistakes
}: StatsSettingsScreenProps) {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-extrabold text-[var(--color-text-primary)]">
          Tiến độ & Cài đặt
        </h1>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Theo dõi trí nhớ dài hạn (1 → 3 → 7 → 14 → 30 ngày)
        </p>
      </header>
      <OverviewGrid db={db} />
      <MistakeNotebook vocabProgress={db.vocabProgress} onReviewMistakes={onReviewMistakes} />
      <StudySettingsCard settings={db.settings} onUpdate={onUpdateSettings} />
      <PwaInstallCard />
      <BackupPanel db={db} onImport={onImportDb} />
    </div>
  );
}
