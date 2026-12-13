import { useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, PenSquare } from 'lucide-react';
import { groupLessonVerbs } from '../../core/conjugation/lesson-verb-drill';
import {
  GRAMMAR_CHECKPOINTS,
  ORDERED_GRAMMAR_POINTS,
  buildLessonTrapQuiz,
  getCheckpointsForLesson
} from '../../core/grammar/grammar-practice-engine';
import { getGrammarWorkbookByLesson } from '../../data/grammar/grammar-workbook';
import { getReadingByLesson } from '../../data/reading';
import type { GrammarPoint, LessonGuideData } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';
import { GrammarCheckpointPanel } from './GrammarCheckpointPanel';
import { GrammarExampleList } from './GrammarExampleList';
import { GrammarExplanationBlock, TrapNoteCard } from './GrammarExplanationBlock';
import { GrammarMiniDrill } from './GrammarMiniDrill';
import { GrammarRuleTypingBox } from './GrammarRuleTypingBox';
import { GrammarSectionFilterBar, type Step2Section } from './GrammarSectionFilterBar';
import { LessonGrammarWorkbookPanel } from './LessonGrammarWorkbookPanel';
import { LessonReadingPanel } from './LessonReadingPanel';
import { LessonTrapDrillPanel } from './LessonTrapDrillPanel';
import { LessonVerbTrainer } from './LessonVerbTrainer';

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
      <GrammarExplanationBlock text={gp.explanationVi} />
      <GrammarRuleTypingBox grammarId={gp.id} lessonId={lessonId} onQuickNote={onQuickNote} />
      <GrammarExampleList gpId={gp.id} examples={gp.examples} showFurigana={showFurigana} />
      <GrammarMiniDrill gp={gp} lessonId={lessonId} onQuickNote={onQuickNote} />
    </article>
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

function GrammarCoreBlock(props: GrammarStepProps) {
  const { guide, learnedGrammarIds, passedCheckpointIds, onQuickNote } = props;
  return (
    <>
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
      <div className="space-y-2.5">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-600 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4" /> Ghi chú Bẫy vàng dễ mất điểm
        </h3>
        {guide.trapNotes.map((t) => (
          <TrapNoteCard key={t.id} t={t} lessonId={guide.lessonId} onQuickNote={onQuickNote} />
        ))}
      </div>
    </>
  );
}

export function GrammarAndTrapsStep(props: GrammarStepProps) {
  const [section, setSection] = useState<Step2Section>('all');
  const lid = props.guide.lessonId;
  const reading = getReadingByLesson(lid);
  const show = (target: Step2Section) => section === 'all' || section === target;
  return (
    <div className="space-y-4">
      <GrammarSectionFilterBar
        section={section}
        grammarCount={props.guide.grammarPoints.length}
        verbCount={groupLessonVerbs(lid).all.length}
        workbookCount={getGrammarWorkbookByLesson(lid).length + buildLessonTrapQuiz(lid).length}
        readingQuestionCount={reading?.questions.length ?? 0}
        isReadingDone={Boolean(reading && props.completedReadingIds?.includes(reading.id))}
        onSelect={setSection}
      />
      {show('verbs') && (
        <LessonVerbTrainer
          lessonId={lid}
          isMastered={(props.masteredVerbLessons ?? []).includes(lid)}
          onMastered={(id) => props.onMasterVerbLesson?.(id)}
          onQuickNote={props.onQuickNote}
        />
      )}
      {show('grammar') && <GrammarCoreBlock {...props} />}
      {show('workbook') && (
        <>
          <LessonGrammarWorkbookPanel lessonId={lid} onQuickNote={props.onQuickNote} />
          <LessonTrapDrillPanel
            lessonId={lid}
            passedTrapIds={props.passedTrapDrillIds ?? []}
            onPassTrap={(did) => props.onPassTrapDrill?.(did)}
          />
        </>
      )}
      {show('reading') && (
        <LessonReadingPanel
          lessonId={lid}
          showFurigana={props.showFurigana}
          completedReadingIds={props.completedReadingIds ?? []}
          onCompleteReading={(rid) => props.onCompleteReading?.(rid)}
          onQuickNote={props.onQuickNote}
        />
      )}
    </div>
  );
}
