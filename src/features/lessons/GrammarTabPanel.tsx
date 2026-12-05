import { AlertTriangle, BookOpen, CheckCircle2, PenSquare } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import {
  GRAMMAR_CHECKPOINTS,
  ORDERED_GRAMMAR_POINTS,
  getCheckpointsForLesson
} from '../../core/grammar/grammar-practice-engine';
import type {
  GrammarExample,
  GrammarPoint,
  LessonGuideData,
  TrapNote
} from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';
import { GrammarCheckpointPanel } from './GrammarCheckpointPanel';
import { LessonReadingPanel } from './LessonReadingPanel';
import { LessonTrapDrillPanel } from './LessonTrapDrillPanel';
import { LessonVerbTrainer } from './LessonVerbTrainer';

function ExampleRow({
  ex,
  index,
  showFurigana
}: {
  ex: GrammarExample;
  index: number;
  showFurigana: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] p-3">
      <div className="flex gap-2">
        <span className="mt-0.5 text-[11px] font-extrabold text-[var(--ux-ink-3)]">
          {index + 1}.
        </span>
        <div>
          <p className="font-jp text-xs font-bold">{ex.ja}</p>
          {showFurigana && ex.kana && (
            <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{ex.kana}</p>
          )}
          <p className="mt-0.5 text-xs text-[var(--ux-ink-2)]">{ex.vi}</p>
        </div>
      </div>
      <AudioButton text={ex.kana ?? ex.ja} size="sm" label="" />
    </div>
  );
}

function GrammarCardActions({
  gp,
  lessonId,
  isLearned,
  onToggleLearned,
  onQuickNote
}: {
  gp: GrammarPoint;
  lessonId: number;
  isLearned: boolean;
  onToggleLearned: (grammarId: string) => void;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <button
        type="button"
        onClick={() => onToggleLearned(gp.id)}
        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
          isLearned
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)] hover:text-[var(--ux-accent)]'
        }`}
      >
        <CheckCircle2 className="h-3 w-3" /> {isLearned ? 'Đã nhớ' : 'Đánh dấu'}
      </button>
      <button
        type="button"
        onClick={() =>
          onQuickNote({
            anchorType: 'grammar',
            anchorId: gp.id,
            lessonId,
            defaultTitle: gp.pattern
          })
        }
        className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface-2)] px-2.5 py-1 text-[11px] font-bold hover:text-[var(--ux-accent)]"
      >
        <PenSquare className="h-3 w-3" /> Ghi chú
      </button>
    </div>
  );
}

function GrammarExampleList({
  gpId,
  examples,
  showFurigana
}: {
  gpId: string;
  examples: readonly GrammarExample[];
  showFurigana: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-bold text-[var(--ux-ink-3)]">
        Ví dụ làm quen ({examples.length} câu mẫu):
      </p>
      {examples.map((ex, exIdx) => (
        <ExampleRow key={`${gpId}-${exIdx}`} ex={ex} index={exIdx} showFurigana={showFurigana} />
      ))}
    </div>
  );
}

function GrammarCard({
  gp,
  index,
  globalOrder,
  lessonId,
  showFurigana,
  isLearned,
  onToggleLearned,
  onQuickNote
}: {
  gp: GrammarPoint;
  index: number;
  globalOrder: number;
  lessonId: number;
  showFurigana: boolean;
  isLearned: boolean;
  onToggleLearned: (grammarId: string) => void;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <article className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <h4 className="font-jp text-sm font-extrabold text-[var(--ux-accent)]">
              {index + 1}. {gp.pattern}
            </h4>
            <span className="rounded-md bg-[var(--ux-surface-2)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ux-ink-3)]">
              #{globalOrder}
            </span>
          </div>
          <p className="text-xs font-bold">{gp.meaningVi}</p>
        </div>
        <GrammarCardActions
          gp={gp}
          lessonId={lessonId}
          isLearned={isLearned}
          onToggleLearned={onToggleLearned}
          onQuickNote={onQuickNote}
        />
      </div>
      <p className="text-xs leading-relaxed text-[var(--ux-ink-2)]">{gp.explanationVi}</p>
      <GrammarExampleList gpId={gp.id} examples={gp.examples} showFurigana={showFurigana} />
    </article>
  );
}

function TrapNoteCard({
  t,
  lessonId,
  onQuickNote
}: {
  t: TrapNote;
  lessonId: number;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2 text-xs">
      <div className="flex items-center justify-between gap-2">
        <strong className="text-amber-700 dark:text-amber-300">{t.title}</strong>
        <button
          type="button"
          onClick={() =>
            onQuickNote({
              anchorType: 'grammar',
              anchorId: t.id,
              lessonId,
              defaultTitle: `Bẫy: ${t.title}`
            })
          }
          className="rounded-lg bg-[var(--ux-surface)] px-2 py-1 text-[11px] font-bold"
        >
          + Lưu sổ tay
        </button>
      </div>
      <p className="leading-relaxed">{t.detailVi}</p>
      {(t.wrongExample || t.rightExample) && (
        <div className="font-jp space-y-1 rounded-xl bg-[var(--ux-surface)] p-2.5">
          {t.wrongExample && <p className="text-[var(--ux-danger)]">✗ {t.wrongExample}</p>}
          {t.rightExample && <p className="text-[var(--ux-mint)]">✓ {t.rightExample}</p>}
        </div>
      )}
    </div>
  );
}

const GLOBAL_ORDER_BY_ID = new Map(
  ORDERED_GRAMMAR_POINTS.map((item) => [item.point.id, item.globalOrder])
);

interface GrammarStepProps {
  guide: LessonGuideData;
  showFurigana: boolean;
  learnedGrammarIds: readonly string[];
  passedCheckpointIds: readonly string[];
  masteredVerbLessons?: readonly number[];
  completedReadingIds?: readonly string[];
  passedTrapDrillIds?: readonly string[];
  onToggleGrammarLearned: (grammarId: string) => void;
  onCheckpointPassed: (checkpointId: string, grammarIds: readonly string[]) => void;
  onMasterVerbLesson?: (lessonId: number) => void;
  onCompleteReading?: (readingId: string) => void;
  onPassTrapDrill?: (drillId: string) => void;
  onQuickNote: (target: ActiveNoteTarget) => void;
}

function GrammarListSection(p: GrammarStepProps) {
  const learnedSet = new Set(p.learnedGrammarIds);
  const passedCpSet = new Set(p.passedCheckpointIds);
  const cpByAnchor = new Map(
    getCheckpointsForLesson(p.guide.lessonId).map((cp) => [cp.anchorGrammarId, cp])
  );
  return (
    <div className="space-y-3">
      {p.guide.grammarPoints.map((gp, idx) => {
        const cp = cpByAnchor.get(gp.id);
        return (
          <div key={gp.id} className="space-y-3">
            <GrammarCard
              gp={gp}
              index={idx}
              globalOrder={GLOBAL_ORDER_BY_ID.get(gp.id) ?? idx + 1}
              lessonId={p.guide.lessonId}
              showFurigana={p.showFurigana}
              isLearned={learnedSet.has(gp.id)}
              onToggleLearned={p.onToggleGrammarLearned}
              onQuickNote={p.onQuickNote}
            />
            {cp && (
              <GrammarCheckpointPanel
                checkpoint={cp}
                learnedGrammarIds={p.learnedGrammarIds}
                isPassed={passedCpSet.has(cp.id)}
                onPassed={p.onCheckpointPassed}
                onQuickNote={p.onQuickNote}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function GrammarAndTrapsStep(props: GrammarStepProps) {
  const { guide, learnedGrammarIds, passedCheckpointIds, onQuickNote } = props;
  const lid = guide.lessonId;
  return (
    <div className="space-y-4">
      <LessonVerbTrainer
        lessonId={lid}
        isMastered={(props.masteredVerbLessons ?? []).includes(lid)}
        onMastered={(id) => props.onMasterVerbLesson?.(id)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-4 py-3 text-xs">
        <span className="flex items-center gap-2 font-extrabold">
          <BookOpen className="h-4 w-4 text-[var(--ux-accent)]" /> Pha 2 • Ngữ pháp (
          {guide.grammarPoints.length} mẫu) & Ứng dụng JLPT
        </span>
        <span className="font-semibold text-[var(--ux-ink-2)]">
          Đã nhớ: {learnedGrammarIds.length}/{ORDERED_GRAMMAR_POINTS.length} mẫu • Cụm 5 mẫu:{' '}
          {passedCheckpointIds.length}/{GRAMMAR_CHECKPOINTS.length}
        </span>
      </div>
      <GrammarListSection {...props} />
      <LessonReadingPanel
        lessonId={lid}
        showFurigana={props.showFurigana}
        completedReadingIds={props.completedReadingIds ?? []}
        onCompleteReading={(rid) => props.onCompleteReading?.(rid)}
        onQuickNote={onQuickNote}
      />
      <LessonTrapDrillPanel
        lessonId={lid}
        passedTrapIds={props.passedTrapDrillIds ?? []}
        onPassTrap={(did) => props.onPassTrapDrill?.(did)}
      />
      <div className="space-y-2.5">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-600 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4" /> Ghi chú Bẫy vàng dễ mất điểm
        </h3>
        {guide.trapNotes.map((t) => (
          <TrapNoteCard key={t.id} t={t} lessonId={lid} onQuickNote={onQuickNote} />
        ))}
      </div>
    </div>
  );
}
