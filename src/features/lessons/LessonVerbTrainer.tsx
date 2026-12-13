import { useMemo, useState } from 'react';
import { BookCheck, CheckCircle2, ClipboardList, Dumbbell, Keyboard } from 'lucide-react';
import {
  getLessonFormFocus,
  type LessonFormFocusMeta
} from '../../core/conjugation/lesson-form-templates';
import {
  buildLessonVerbDrillQuestions,
  groupLessonVerbs
} from '../../core/conjugation/lesson-verb-drill';
import type { TypingVerbForm } from '../../core/conjugation/verb-typing-engine';
import type { ActiveNoteTarget } from '../../types/navigation';
import { LessonVerbDrillQuiz } from './LessonVerbDrillQuiz';
import { VerbGroupListView } from './LessonVerbListView';
import { VerbTypingDrill } from './VerbTypingDrill';

function VerbTrainerHeader({
  lessonId,
  total,
  focus,
  isMastered,
  onMastered
}: {
  lessonId: number;
  total: number;
  focus: LessonFormFocusMeta;
  isMastered: boolean;
  onMastered: (lessonId: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent-ink)]">
          <BookCheck className="h-3 w-3" /> Pha 1 • Thuộc Động từ & Chia Nhóm ({total} từ)
        </span>
        <h3 className="mt-1 text-sm font-extrabold">
          Luyện tập nhóm từ: {focus.formLabel} ({focus.grammarSummary})
        </h3>
      </div>
      <button
        type="button"
        onClick={() => onMastered(lessonId)}
        className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
          isMastered
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'
        }`}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        {isMastered ? 'Đã thuộc Pha 1 Động từ' : 'Xác nhận xong Pha 1'}
      </button>
    </div>
  );
}

interface LessonVerbTrainerProps {
  readonly lessonId: number;
  readonly isMastered: boolean;
  readonly onMastered: (lessonId: number) => void;
  readonly onQuickNote?: (target: ActiveNoteTarget) => void;
}

type TrainerTab = 'list' | 'drill' | 'typing';

function resolveTypingForm(target: LessonFormFocusMeta['targetForm']): TypingVerbForm {
  if (target === 'masu') return 'stem';
  if (target === 'plain') return 'nakatta';
  return target;
}

function TrainerTabBar({
  tab,
  totalVerbs,
  totalQuestions,
  onSelect
}: {
  tab: TrainerTab;
  totalVerbs: number;
  totalQuestions: number;
  onSelect: (t: TrainerTab) => void;
}) {
  const cls = (active: boolean) =>
    `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
      active
        ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
        : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
    }`;
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => onSelect('list')} className={cls(tab === 'list')}>
        <ClipboardList className="h-3.5 w-3.5" /> 1. Liệt kê 3 Nhóm & Nghĩa ({totalVerbs} từ)
      </button>
      <button type="button" onClick={() => onSelect('drill')} className={cls(tab === 'drill')}>
        <Dumbbell className="h-3.5 w-3.5" /> 2. Bài tập Nhóm từ & Chia thể ({totalQuestions} câu)
      </button>
      <button type="button" onClick={() => onSelect('typing')} className={cls(tab === 'typing')}>
        <Keyboard className="h-3.5 w-3.5" /> 3. Gõ chia thể (Romaji / Kana)
      </button>
    </div>
  );
}

function TrainerBodyView(p: {
  tab: TrainerTab;
  lessonId: number;
  grouped: ReturnType<typeof groupLessonVerbs>;
  focus: LessonFormFocusMeta;
  questions: ReturnType<typeof buildLessonVerbDrillQuestions>;
  onSelectTab: (t: TrainerTab) => void;
  onMastered: (id: number) => void;
  onQuickNote?: (t: ActiveNoteTarget) => void;
}) {
  if (p.tab === 'list') {
    return (
      <VerbGroupListView
        lessonId={p.lessonId}
        grouped={p.grouped}
        focus={p.focus}
        questionCount={p.questions.length}
        onStartDrill={() => p.onSelectTab('drill')}
      />
    );
  }
  if (p.tab === 'drill') {
    return (
      <LessonVerbDrillQuiz
        lessonId={p.lessonId}
        formLabel={p.focus.formLabel}
        questions={p.questions}
        onCompleteDrill={() => p.onMastered(p.lessonId)}
        onBackToList={() => p.onSelectTab('list')}
        onQuickNote={p.onQuickNote}
      />
    );
  }
  return (
    <VerbTypingDrill
      lessonId={p.lessonId}
      defaultForm={resolveTypingForm(p.focus.targetForm)}
      defaultScope="lesson-with-exceptions"
      onQuickNote={p.onQuickNote}
    />
  );
}

/**
 * Phase 1 verb-group trainer: lists lesson verbs by Group I/II/III, offers 4-stage quizzes, and embeds 2-step typing conjugation with Group 2 exceptions + full N5 coverage.
 */
export function LessonVerbTrainer(props: LessonVerbTrainerProps) {
  const { lessonId, isMastered, onMastered, onQuickNote } = props;
  const grouped = useMemo(() => groupLessonVerbs(lessonId), [lessonId]);
  const focus = useMemo(() => getLessonFormFocus(lessonId), [lessonId]);
  const questions = useMemo(() => buildLessonVerbDrillQuestions(lessonId), [lessonId]);
  const [tab, setTab] = useState<TrainerTab>('list');
  if (grouped.all.length === 0) return null;
  return (
    <section className="rounded-2xl border border-[var(--ux-accent)]/35 bg-[var(--ux-surface)] p-4 space-y-3">
      <VerbTrainerHeader
        lessonId={lessonId}
        total={grouped.all.length}
        focus={focus}
        isMastered={isMastered}
        onMastered={onMastered}
      />
      <TrainerTabBar
        tab={tab}
        totalVerbs={grouped.all.length}
        totalQuestions={questions.length}
        onSelect={setTab}
      />
      <TrainerBodyView
        tab={tab}
        lessonId={lessonId}
        grouped={grouped}
        focus={focus}
        questions={questions}
        onSelectTab={setTab}
        onMastered={onMastered}
        onQuickNote={onQuickNote}
      />
    </section>
  );
}
