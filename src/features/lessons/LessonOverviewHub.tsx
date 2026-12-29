import { Check, ChevronRight } from 'lucide-react';
import { getLessonGuide } from '../../data/guides';
import { getN5KanjiByLesson } from '../../data/kanji';
import { getReadingByLesson, getPlusAlphaByLesson } from '../../data/reading';
import type { LessonSectionId, LessonSectionMeta } from './lesson-sections';

interface LessonOverviewHubProps {
  readonly lessonId: number;
  readonly topic: string;
  readonly vocabCount: number;
  readonly sections: readonly LessonSectionMeta[];
  readonly onSelectSection: (id: LessonSectionId) => void;
  readonly onOpenPlacementTest?: () => void;
}

function getStepSubtitle(lessonId: number, vocabCount: number, id: LessonSectionId): string {
  const guide = getLessonGuide(lessonId);
  const kanjiCount = getN5KanjiByLesson(lessonId).length;
  const reading = getReadingByLesson(lessonId);
  const plusAlpha = getPlusAlphaByLesson(lessonId);
  if (id === 'vocab') return `${vocabCount} từ · ${Math.ceil(vocabCount / 10)} nhóm 10 từ`;
  if (id === 'grammar') return `${guide?.grammarPoints.length ?? 0} mẫu · Luyện lại · Kaiwa`;
  if (id === 'grammar-ex') return 'Sách BT · 15 câu dịch · Bẫy JLPT';
  if (id === 'reading') {
    const base = reading ? `${reading.titleJa} (${reading.questions.length} câu)` : 'Đọc hiểu ngắn';
    return plusAlpha ? `${base} + Plus Alpha (${plusAlpha.questions.length} câu)` : base;
  }
  if (id === 'kanji-study') return `${kanjiCount} chữ N5 · On / Kun / Hán Việt`;
  if (id === 'kanji-ex') return 'Trắc nghiệm & điền sách BT Chữ Hán';
  return `Đề ${lessonId}.1 & ${lessonId}.2 · Mục tiêu ≥ 95%`;
}

function ResumeHero({
  topic,
  doneCount,
  totalCount,
  nextStep,
  onResume
}: {
  topic: string;
  doneCount: number;
  totalCount: number;
  nextStep: LessonSectionMeta;
  onResume: () => void;
}) {
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  return (
    <div className="apple-hero-dark space-y-3 p-4">
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
        <span className="truncate uppercase tracking-wider text-white/70">{topic}</span>
        <span className="tabular-nums shrink-0 text-[#7ee8c0]">
          {doneCount}/{totalCount} bước
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-[#34c759] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between gap-3 pt-0.5">
        <div className="min-w-0">
          <p className="text-sm font-extrabold">
            Tiếp tục: {nextStep.stepNum}. {nextStep.shortLabel}
          </p>
          <p className="truncate text-[11px] text-white/70">{nextStep.title}</p>
        </div>
        <button
          type="button"
          onClick={onResume}
          className="min-h-10 shrink-0 rounded-full bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          Học tiếp
        </button>
      </div>
    </div>
  );
}

function StepStatusBadge({ done, isCurrent }: { done: boolean; isCurrent: boolean }) {
  if (done) {
    return (
      <span className="shrink-0 rounded-full bg-[var(--ux-mint)]/15 px-2.5 py-0.5 text-[10px] font-bold text-[var(--ux-mint)]">
        Xong
      </span>
    );
  }
  if (isCurrent) {
    return (
      <span className="shrink-0 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">
        Đang học
      </span>
    );
  }
  return <ChevronRight className="h-4 w-4 shrink-0 text-[var(--ux-ink-3)]" aria-hidden="true" />;
}

function OverviewStepRow({
  s,
  lessonId,
  vocabCount,
  isCurrent,
  onSelect
}: {
  s: LessonSectionMeta;
  lessonId: number;
  vocabCount: number;
  isCurrent: boolean;
  onSelect: () => void;
}) {
  const badgeCls = s.done
    ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
    : isCurrent
      ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
      : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]';
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex min-h-14 w-full items-center gap-3 py-2.5 text-left transition active:opacity-75"
    >
      <span
        className={`tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${badgeCls}`}
      >
        {s.done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : s.stepNum}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`flex items-center gap-1.5 text-xs font-extrabold ${isCurrent ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink)]'}`}
        >
          <span>{s.stepNum}. {s.shortLabel}</span>
          {s.id === 'reading' && getPlusAlphaByLesson(lessonId) && (
            <span className="rounded-full bg-[var(--ux-accent-soft)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--ux-accent)]">
              + Plus Alpha
            </span>
          )}
        </span>
        <span className="block truncate text-[11px] text-[var(--ux-ink-2)]">
          {getStepSubtitle(lessonId, vocabCount, s.id)}
        </span>
      </span>
      <StepStatusBadge done={s.done} isCurrent={isCurrent} />
    </button>
  );
}

/**
 * Clean 7-step visual checklist shown when opening a lesson before jumping into any tab.
 */
export function LessonOverviewHub({
  lessonId,
  topic,
  vocabCount,
  sections,
  onSelectSection,
  onOpenPlacementTest
}: LessonOverviewHubProps) {
  const doneCount = sections.filter((s) => s.done).length;
  const nextStep = sections.find((s) => !s.done) ?? sections[0];
  return (
    <div className="space-y-3.5">
      <ResumeHero
        topic={topic}
        doneCount={doneCount}
        totalCount={sections.length}
        nextStep={nextStep}
        onResume={() => onSelectSection(nextStep.id)}
      />
      <div className="flex items-center justify-between px-0.5">
        <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--ux-ink-3)]">
          Lộ trình 7 phần Bài {lessonId}
        </h2>
        {onOpenPlacementTest && (
          <button
            type="button"
            onClick={onOpenPlacementTest}
            className="text-xs font-bold text-[var(--ux-accent)] hover:underline"
          >
            Test trình độ ›
          </button>
        )}
      </div>
      <div className="apple-card divide-y divide-[var(--ux-line)] px-3.5 py-1">
        {sections.map((s) => (
          <OverviewStepRow
            key={s.id}
            s={s}
            lessonId={lessonId}
            vocabCount={vocabCount}
            isCurrent={s.id === nextStep.id && !s.done}
            onSelect={() => onSelectSection(s.id)}
          />
        ))}
      </div>
    </div>
  );
}
