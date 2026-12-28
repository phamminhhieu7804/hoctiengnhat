import { useState } from 'react';
import { CheckCircle2, ChevronRight, Play, X } from 'lucide-react';
import { BottomSheetModal } from '../../components/BottomSheetModal';
import { getLessonCompletionSummary } from '../../core/planner/progress-sync';
import { getLessonGuide } from '../../data/guides';
import { getN5KanjiByLesson } from '../../data/kanji';
import { LESSONS } from '../../data/lessons';
import type { LessonProgress } from '../../types/progress';
import { LessonTestOptionCard } from './LessonTestOptionCard';

interface UnlockLessonModalProps {
  readonly targetLessonId: number | null;
  readonly completedUnitIds?: readonly string[];
  readonly activeStartLesson?: number;
  readonly lessonProgress: Readonly<Record<number, LessonProgress>>;
  readonly onClose: () => void;
  readonly onEnterLesson?: (lessonId: number, setAsActive: boolean) => void;
  readonly onLaunchTest: (src: number, goal: number, variant?: number) => void;
  readonly onLaunchCumulativeTest?: (from: number, goal: number, variant?: number) => void;
}

function SheetHeader({ lessonId, onClose }: { lessonId: number; onClose: () => void }) {
  const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0];
  const hours = getLessonGuide(lessonId)?.estimatedHoursLabel ?? '3–5 giờ';
  const kanjiCount = getN5KanjiByLesson(lessonId).length;
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0 space-y-1">
        <span className="inline-flex items-center rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--ux-accent)]">
          {lesson.title} · {lessonId <= 13 ? 'CHẶNG 1' : 'CHẶNG 2'} · {hours}
        </span>
        <h3 className="font-jp text-base font-extrabold leading-snug">{lesson.topic}</h3>
        <p className="text-xs text-[var(--ux-ink-2)]">{lesson.vocabCount} từ vựng · {lesson.grammarSummary.length} mẫu ngữ pháp · {kanjiCount} Kanji · Bài đọc · Kaiwa</p>
      </div>
      <button type="button" aria-label="Đóng hộp thoại chọn bài" onClick={onClose} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]"><X className="h-4 w-4" aria-hidden="true" /></button>
    </div>
  );
}

function EnterLessonButton({ lessonId, doneCount, totalCount, onClick }: { lessonId: number; doneCount: number; totalCount: number; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-16 w-full items-center justify-between gap-3 rounded-2xl bg-[var(--ux-accent)] px-4 py-3 text-left text-[var(--ux-accent-ink)] shadow-sm transition active:scale-[0.99]">
      <span className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20"><Play className="h-5 w-5" aria-hidden="true" /></span>
        <span>
          <span className="block text-sm font-extrabold">1. Vào học Bài {lessonId} ngay</span>
          <span className="block text-[11px] opacity-90">Học tự do đủ 7 bước · Tiến độ {doneCount}/{totalCount} mục</span>
        </span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </button>
  );
}

function SheetBody({ p, lid }: { p: UnlockLessonModalProps; lid: number }) {
  const [setAsActive, setSetAsActive] = useState(false);
  const doneInfo = getLessonCompletionSummary(lid, p.lessonProgress[lid], new Set(p.completedUnitIds ?? []));
  const startCum = p.onLaunchCumulativeTest && lid >= 2 ? (v: number) => { p.onClose(); p.onLaunchCumulativeTest?.(1, lid, v); } : undefined;
  return (
    <div className="space-y-3">
      <SheetHeader lessonId={lid} onClose={p.onClose} />
      <EnterLessonButton lessonId={lid} doneCount={doneInfo.doneCount} totalCount={doneInfo.totalCount} onClick={() => { p.onClose(); p.onEnterLesson?.(lid, setAsActive); }} />
      <LessonTestOptionCard lessonId={lid} onStartSelf={(v) => { p.onClose(); p.onLaunchTest(lid, lid, v); }} onStartCumulative={startCum} />
      {(p.activeStartLesson ?? 1) !== lid && (
        <button type="button" onClick={() => setSetAsActive((v) => !v)} className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-[var(--ux-ink-2)]">
          <CheckCircle2 className={`h-4 w-4 ${setAsActive ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-ink-3)]'}`} aria-hidden="true" />
          Đặt làm bài đang học trên trang Hôm nay
        </button>
      )}
    </div>
  );
}

/**
 * Apple bottom sheet matching Demo 01 right phone.
 */
export function UnlockLessonModal(p: UnlockLessonModalProps) {
  return (
    <BottomSheetModal open={p.targetLessonId !== null} onClose={p.onClose} ariaLabel={`Chọn hành động Bài ${p.targetLessonId ?? ''}`}>
      {p.targetLessonId !== null && <SheetBody p={p} lid={p.targetLessonId} />}
    </BottomSheetModal>
  );
}
