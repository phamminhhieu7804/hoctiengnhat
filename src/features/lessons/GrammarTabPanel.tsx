import { useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, ChevronDown, ChevronUp, MessageSquare, PenSquare, RotateCcw } from 'lucide-react';
import { GRAMMAR_CHECKPOINTS, ORDERED_GRAMMAR_POINTS, getCheckpointsForLesson } from '../../core/grammar/grammar-practice-engine';
import type { GrammarPoint, LessonGuideData } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';
import { GrammarCheckpointPanel } from './GrammarCheckpointPanel';
import { GrammarDesktopMasterDetail } from './GrammarDesktopMasterDetail';
import { GrammarExampleList } from './GrammarExampleList';
import { GrammarExplanationBlock, TrapNoteCard } from './GrammarExplanationBlock';
import { GrammarKaiwaSheet } from './GrammarKaiwaSheet';
import { GrammarMiniDrill } from './GrammarMiniDrill';
import { GrammarRedrillSheet } from './GrammarRedrillSheet';
import { GrammarRuleTypingBox } from './GrammarRuleTypingBox';

const ORDER_MAP = new Map(ORDERED_GRAMMAR_POINTS.map((x) => [x.point.id, x.globalOrder]));

interface GrammarStepProps {
  guide: LessonGuideData;
  showFurigana: boolean;
  learnedGrammarIds: readonly string[];
  passedCheckpointIds: readonly string[];
  onToggleGrammarLearned: (grammarId: string) => void;
  onCheckpointPassed: (checkpointId: string, grammarIds: readonly string[]) => void;
  onQuickNote: (target: ActiveNoteTarget) => void;
  verbBanner?: React.ReactNode;
}

function ActionButtons({ gp, lessonId, isLearned, onLearned, onRedrill, onKaiwa, onNote }: { gp: GrammarPoint; lessonId: number; isLearned: boolean; onLearned: (id: string) => void; onRedrill: (gp: GrammarPoint) => void; onKaiwa: (gp: GrammarPoint) => void; onNote: (t: ActiveNoteTarget) => void }) {
  return (
    <div className="space-y-2 pt-1">
      <div className="grid grid-cols-[1.1fr_1.15fr_0.75fr] gap-1.5">
        <button type="button" onClick={() => onRedrill(gp)} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl bg-[var(--ux-accent)] px-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Luyện lại</button>
        <button type="button" onClick={() => onKaiwa(gp)} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-accent)]/25 bg-[var(--ux-accent-soft)] px-2 text-xs font-bold text-[var(--ux-accent)]"><MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Luyện Kaiwa</button>
        <button type="button" onClick={() => onNote({ anchorType: 'grammar', anchorId: gp.id, lessonId, defaultTitle: gp.pattern })} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 text-xs font-bold text-[var(--ux-ink-2)]"><PenSquare className="h-3.5 w-3.5" aria-hidden="true" /> Note</button>
      </div>
      <button type="button" onClick={() => onLearned(gp.id)} className={`inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold ${isLearned ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> {isLearned ? 'Đã nhớ mẫu này' : 'Đánh dấu đã nhớ'}</button>
    </div>
  );
}

function AccordionHeader({ gp, index, isLearned, expanded, onToggle }: { gp: GrammarPoint; index: number; isLearned: boolean; expanded: boolean; onToggle: () => void }) {
  return (
    <button type="button" aria-expanded={expanded} onClick={onToggle} className="flex min-h-14 w-full items-center justify-between gap-2 px-3.5 py-3 text-left">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`font-jp text-xs font-extrabold ${expanded ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink)]'}`}>{index + 1}. {gp.pattern}</span>
          <span className="tabular-nums rounded-md bg-[var(--ux-surface-2)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ux-ink-3)]">#{ORDER_MAP.get(gp.id) ?? index + 1}</span>
        </div>
        <p className="mt-0.5 truncate text-[11px] text-[var(--ux-ink-2)]">{gp.meaningVi}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {isLearned && <span className="rounded-full bg-[var(--ux-mint)]/15 px-2 py-0.5 text-[10px] font-bold text-[var(--ux-mint)]">Đã nhớ</span>}
        {expanded ? <ChevronUp className="h-4 w-4 text-[var(--ux-accent)]" aria-hidden="true" /> : <ChevronDown className="h-4 w-4 text-[var(--ux-ink-3)]" aria-hidden="true" />}
      </div>
    </button>
  );
}

function AccordionBody(p: { gp: GrammarPoint; lessonId: number; showFuri: boolean; isLearned: boolean; onLearned: (id: string) => void; onRedrill: (gp: GrammarPoint) => void; onKaiwa: (gp: GrammarPoint) => void; onNote: (t: ActiveNoteTarget) => void }) {
  return (
    <div className="space-y-2.5 border-t border-[var(--ux-line)] px-3.5 pb-3.5 pt-3">
      <GrammarExplanationBlock text={p.gp.explanationVi} />
      <GrammarRuleTypingBox grammarId={p.gp.id} lessonId={p.lessonId} onQuickNote={p.onNote} />
      <GrammarExampleList gpId={p.gp.id} examples={p.gp.examples} showFurigana={p.showFuri} />
      <ActionButtons gp={p.gp} lessonId={p.lessonId} isLearned={p.isLearned} onLearned={p.onLearned} onRedrill={p.onRedrill} onKaiwa={p.onKaiwa} onNote={p.onNote} />
      <GrammarMiniDrill gp={p.gp} lessonId={p.lessonId} onQuickNote={p.onNote} />
    </div>
  );
}

function MobileAccordionList({ props, learnedSet, passedCpSet, expandedId, setExpandedId, setRedrillGp, setKaiwaGp }: { props: GrammarStepProps; learnedSet: ReadonlySet<string>; passedCpSet: ReadonlySet<string>; expandedId: string; setExpandedId: (f: (c: string) => string) => void; setRedrillGp: (gp: GrammarPoint) => void; setKaiwaGp: (gp: GrammarPoint) => void }) {
  const { guide } = props;
  const cpByAnchor = new Map(getCheckpointsForLesson(guide.lessonId).map((cp) => [cp.anchorGrammarId, cp]));
  return (
    <div className="space-y-2.5 lg:hidden">
      {props.verbBanner}
      {guide.grammarPoints.map((gp, idx) => {
        const cp = cpByAnchor.get(gp.id);
        const open = expandedId === gp.id;
        return (
          <div key={gp.id} className="space-y-2.5">
            <article className={`apple-card overflow-hidden ${open ? 'border-[var(--ux-accent)]/40 ring-1 ring-[var(--ux-accent)]/15' : ''}`}>
              <AccordionHeader gp={gp} index={idx} isLearned={learnedSet.has(gp.id)} expanded={open} onToggle={() => setExpandedId((c) => (c === gp.id ? '' : gp.id))} />
              {open && <AccordionBody gp={gp} lessonId={guide.lessonId} showFuri={props.showFurigana} isLearned={learnedSet.has(gp.id)} onLearned={props.onToggleGrammarLearned} onRedrill={setRedrillGp} onKaiwa={setKaiwaGp} onNote={props.onQuickNote} />}
            </article>
            {cp && <GrammarCheckpointPanel checkpoint={cp} learnedGrammarIds={props.learnedGrammarIds} isPassed={passedCpSet.has(cp.id)} onPassed={props.onCheckpointPassed} onQuickNote={props.onQuickNote} />}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Grammar tab panel with clean mobile Accordion (per-grammar re-drill & Kaiwa sheets) and Desktop Master-Detail.
 */
export function GrammarOnlyPanel(props: GrammarStepProps) {
  const { guide, learnedGrammarIds, passedCheckpointIds, onQuickNote } = props;
  const learnedSet = new Set(learnedGrammarIds);
  const defaultOpen = guide.grammarPoints.find((g) => !learnedSet.has(g.id))?.id ?? guide.grammarPoints[0]?.id ?? '';
  const [expandedId, setExpandedId] = useState(defaultOpen);
  const [redrillGp, setRedrillGp] = useState<GrammarPoint | null>(null);
  const [kaiwaGp, setKaiwaGp] = useState<GrammarPoint | null>(null);
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-4 py-2.5 text-xs">
        <span className="flex items-center gap-2 font-extrabold"><BookOpen className="h-4 w-4 text-[var(--ux-accent)]" aria-hidden="true" />Pha 2 • Ngữ pháp ({guide.grammarPoints.length} mẫu)</span>
        <span className="tabular-nums font-semibold text-[var(--ux-ink-2)]">Đã nhớ: {learnedGrammarIds.length}/{ORDERED_GRAMMAR_POINTS.length} · Cụm 5 mẫu: {passedCheckpointIds.length}/{GRAMMAR_CHECKPOINTS.length}</span>
      </div>
      <MobileAccordionList props={props} learnedSet={learnedSet} passedCpSet={new Set(passedCheckpointIds)} expandedId={expandedId} setExpandedId={setExpandedId} setRedrillGp={setRedrillGp} setKaiwaGp={setKaiwaGp} />
      <GrammarDesktopMasterDetail lessonId={guide.lessonId} grammarPoints={guide.grammarPoints} showFurigana={props.showFurigana} learnedSet={learnedSet} onToggleLearned={props.onToggleGrammarLearned} onQuickNote={onQuickNote} verbBanner={props.verbBanner} />
      {guide.trapNotes.length > 0 && <div className="space-y-2"><h3 className="flex items-center gap-2 text-xs font-extrabold text-[var(--ux-amber)]"><AlertTriangle className="h-4 w-4" aria-hidden="true" /> Ghi chú Bẫy vàng dễ mất điểm</h3>{guide.trapNotes.map((t) => <TrapNoteCard key={t.id} t={t} lessonId={guide.lessonId} onQuickNote={onQuickNote} />)}</div>}
      <GrammarRedrillSheet gp={redrillGp} lessonId={guide.lessonId} lessonGrammarPoints={guide.grammarPoints} onClose={() => setRedrillGp(null)} onOpenKaiwa={setKaiwaGp} onMarkLearned={(id) => { if (!learnedSet.has(id)) props.onToggleGrammarLearned(id); }} />
      <GrammarKaiwaSheet gp={kaiwaGp} lessonId={guide.lessonId} onClose={() => setKaiwaGp(null)} />
    </div>
  );
}
