import { useMemo, useState } from 'react';
import { BookCheck, CheckCircle2, ClipboardList, Dumbbell, Lightbulb } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import {
  getLessonFormFocus,
  getTargetFormDisplay,
  type LessonFormFocusMeta
} from '../../core/conjugation/lesson-form-templates';
import {
  buildLessonVerbDrillQuestions,
  groupLessonVerbs
} from '../../core/conjugation/lesson-verb-drill';
import type { VerbConjugationItem } from '../../data/conjugation';
import type { ActiveNoteTarget } from '../../types/navigation';
import { GrammarExplanationBlock } from './GrammarExplanationBlock';
import { LessonVerbDrillQuiz } from './LessonVerbDrillQuiz';

function VerbGroupRuleCard({ lessonId, focus }: { lessonId: number; focus: LessonFormFocusMeta }) {
  return (
    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs space-y-2">
      <p className="flex items-center gap-1.5 font-extrabold text-amber-800 dark:text-amber-300">
        <Lightbulb className="h-3.5 w-3.5" /> Trọng tâm Bài {lessonId}: {focus.formLabel}
      </p>
      <GrammarExplanationBlock text={focus.ruleTipVi} />
      <ul className="list-disc space-y-0.5 pl-4 text-[11px] text-[var(--ux-ink-2)]">
        <li>
          Nhóm II ngoại lệ cột い (trước ます là cột い nhưng chia Nhóm II):
          起きます・見ます・います・借ります・できます・浴びます・降ります(xuống
          xe)・着ます(mặc)・足ります.
        </li>
        <li>
          Mẹo Nhóm III (không có Kanji): ≥3 chữ Hiragana trước します (べんきょう/さんぽします) hoặc
          Katakana + (を)します là Nhóm III; 1–2 chữ Kana (けします・はなします) là Nhóm I.
        </li>
      </ul>
    </div>
  );
}

function VerbRowItem({ v, focus }: { v: VerbConjugationItem; focus: LessonFormFocusMeta }) {
  return (
    <div className="flex items-start justify-between gap-2 rounded-lg border border-[var(--ux-line)]/70 bg-[var(--ux-surface)] px-2.5 py-2">
      <div className="min-w-0">
        <p className="font-jp text-xs font-extrabold">
          {v.kanji ? `${v.kanji} (${v.masu})` : v.masu}
        </p>
        <p className="text-[11px] font-semibold text-[var(--ux-ink-2)]">Nghĩa: {v.meaningVi}</p>
        <p className="font-jp text-[11px] font-bold text-[var(--ux-accent)]">
          {focus.isConjugationLesson ? 'Thể chia' : 'Thể ます'}:{' '}
          {getTargetFormDisplay(v, focus.targetForm)}
        </p>
        {v.noteVi && <p className="text-[10px] text-[var(--ux-ink-3)]">{v.noteVi}</p>}
      </div>
      <AudioButton text={v.masu} size="sm" label="" />
    </div>
  );
}

function VerbGroupBucketCard({
  title,
  ruleBadge,
  items,
  focus
}: {
  title: string;
  ruleBadge: string;
  items: readonly VerbConjugationItem[];
  focus: LessonFormFocusMeta;
}) {
  return (
    <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-[var(--ux-accent)]">
          {title} ({items.length} từ)
        </span>
        <span className="rounded-full bg-[var(--ux-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--ux-ink-2)]">
          {ruleBadge}
        </span>
      </div>
      {items.length === 0 ? (
        <p className="text-[11px] text-[var(--ux-ink-3)]">
          Bài này không có động từ mới thuộc nhóm này.
        </p>
      ) : (
        <div className="grid gap-1.5 sm:grid-cols-2">
          {items.map((v) => (
            <VerbRowItem key={v.id} v={v} focus={focus} />
          ))}
        </div>
      )}
    </div>
  );
}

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

function VerbGroupListView({
  lessonId,
  grouped,
  focus,
  questionCount,
  onStartDrill
}: {
  lessonId: number;
  grouped: ReturnType<typeof groupLessonVerbs>;
  focus: LessonFormFocusMeta;
  questionCount: number;
  onStartDrill: () => void;
}) {
  return (
    <div className="space-y-2.5">
      <VerbGroupRuleCard lessonId={lessonId} focus={focus} />
      <VerbGroupBucketCard
        title="Nhóm I (Ngũ đoạn)"
        ruleBadge="Cột い trước ます"
        items={grouped.group1}
        focus={focus}
      />
      <VerbGroupBucketCard
        title="Nhóm II (Nhất đoạn)"
        ruleBadge="Cột え + ngoại lệ cột い"
        items={grouped.group2}
        focus={focus}
      />
      <VerbGroupBucketCard
        title="Nhóm III (Bất quy tắc / する)"
        ruleBadge="きます・します・≥3 Kana / Katakana + します"
        items={grouped.group3}
        focus={focus}
      />
      <button
        type="button"
        onClick={onStartDrill}
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        <Dumbbell className="h-4 w-4" />
        Làm bài tập Nhóm từ, Nghĩa & Chia Thể ({questionCount} câu)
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

function TrainerTabBar({
  tab,
  totalVerbs,
  totalQuestions,
  onSelect
}: {
  tab: 'list' | 'drill';
  totalVerbs: number;
  totalQuestions: number;
  onSelect: (t: 'list' | 'drill') => void;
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
    </div>
  );
}

/**
 * Phase 1 verb-group trainer: first lists all lesson verbs grouped into Groups I, II, III with meanings and target conjugation forms, then provides interactive drills on group, meaning, form conjugation, and grammar usage.
 */
export function LessonVerbTrainer(props: LessonVerbTrainerProps) {
  const { lessonId, isMastered, onMastered, onQuickNote } = props;
  const grouped = useMemo(() => groupLessonVerbs(lessonId), [lessonId]);
  const focus = useMemo(() => getLessonFormFocus(lessonId), [lessonId]);
  const questions = useMemo(() => buildLessonVerbDrillQuestions(lessonId), [lessonId]);
  const [tab, setTab] = useState<'list' | 'drill'>('list');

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
      {tab === 'list' ? (
        <VerbGroupListView
          lessonId={lessonId}
          grouped={grouped}
          focus={focus}
          questionCount={questions.length}
          onStartDrill={() => setTab('drill')}
        />
      ) : (
        <LessonVerbDrillQuiz
          lessonId={lessonId}
          formLabel={focus.formLabel}
          questions={questions}
          onCompleteDrill={() => onMastered(lessonId)}
          onBackToList={() => setTab('list')}
          onQuickNote={onQuickNote}
        />
      )}
    </section>
  );
}
