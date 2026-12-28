import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, MessageSquare, PenSquare, RotateCcw } from 'lucide-react';
import { ORDERED_GRAMMAR_POINTS, getCheckpointsForLesson } from '../../core/grammar/grammar-practice-engine';
import type { GrammarPoint, LessonGuideData } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';
import { AudioButton } from '../../components/AudioButton';
import { GrammarCheckpointPanel } from './GrammarCheckpointPanel';
import { GrammarDesktopMasterDetail } from './GrammarDesktopMasterDetail';
import { TrapNoteCard } from './GrammarExplanationBlock';
import { GrammarKaiwaSheet } from './GrammarKaiwaSheet';
import { GrammarRedrillSheet } from './GrammarRedrillSheet';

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

function ConciseExplanation({ text }: { text: string }) {
  const [full, setFull] = useState(false);
  const clean = text.replace(/\n+/g, ' ').replace(/•\s*/g, '').trim();
  const isLong = clean.length > 135;
  return (
    <div className="rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-[11px] leading-relaxed text-[var(--ux-ink-2)]">
      <p className={full ? '' : 'line-clamp-3'}>{clean}</p>
      {isLong && (
        <button type="button" onClick={() => setFull((v) => !v)} className="mt-1 font-bold text-[var(--ux-accent)]">
          {full ? 'Thu gọn' : 'Xem chi tiết quy tắc ›'}
        </button>
      )}
    </div>
  );
}

function ActionButtons({ gp, lessonId, isLearned, onLearned, onRedrill, onKaiwa, onNote }: { gp: GrammarPoint; lessonId: number; isLearned: boolean; onLearned: (id: string) => void; onRedrill: (gp: GrammarPoint) => void; onKaiwa: (gp: GrammarPoint) => void; onNote: (t: ActiveNoteTarget) => void }) {
  return (
    <div className="space-y-1.5 pt-0.5">
      <div className="grid grid-cols-[1.1fr_1.15fr_0.75fr] gap-1.5">
        <button type="button" onClick={() => onRedrill(gp)} className="inline-flex min-h-9 items-center justify-center gap-1 rounded-xl bg-[var(--ux-accent)] px-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Luyện lại</button>
        <button type="button" onClick={() => onKaiwa(gp)} className="inline-flex min-h-9 items-center justify-center gap-1 rounded-xl border border-[var(--ux-accent)]/25 bg-[var(--ux-accent-soft)] px-2 text-xs font-bold text-[var(--ux-accent)]"><MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Luyện Kaiwa</button>
        <button type="button" onClick={() => onNote({ anchorType: 'grammar', anchorId: gp.id, lessonId, defaultTitle: gp.pattern })} className="inline-flex min-h-9 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2 text-xs font-bold text-[var(--ux-ink-2)]"><PenSquare className="h-3.5 w-3.5" aria-hidden="true" /> Note</button>
      </div>
      <button type="button" onClick={() => onLearned(gp.id)} className={`inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-lg text-[11px] font-bold ${isLearned ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'text-[var(--ux-ink-3)]'}`}>
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> {isLearned ? 'Đã nhớ mẫu này' : 'Đánh dấu đã nhớ'}
      </button>
    </div>
  );
}

function AccordionHeader({ gp, index, isLearned, expanded, onToggle }: { gp: GrammarPoint; index: number; isLearned: boolean; expanded: boolean; onToggle: () => void }) {
  return (
    <button type="button" aria-expanded={expanded} onClick={onToggle} className="flex min-h-13 w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left">
      <div className="min-w-0">
        <span className={`font-jp block truncate text-xs font-extrabold ${expanded ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink)]'}`}>{index + 1}. {gp.pattern}</span>
        <span className="block truncate text-[11px] text-[var(--ux-ink-2)]">{gp.meaningVi}</span>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {isLearned && <span className="rounded-full bg-[var(--ux-mint)]/15 px-2 py-0.5 text-[10px] font-bold text-[var(--ux-mint)]">Đã nhớ</span>}
        {!isLearned && <span className="tabular-nums text-[10px] font-bold text-[var(--ux-ink-3)]">#{ORDER_MAP.get(gp.id) ?? index + 1}</span>}
        {expanded ? <ChevronUp className="h-4 w-4 text-[var(--ux-accent)]" aria-hidden="true" /> : <ChevronDown className="h-4 w-4 text-[var(--ux-ink-3)]" aria-hidden="true" />}
      </div>
    </button>
  );
}

function AccordionBody(p: { gp: GrammarPoint; lessonId: number; showFuri: boolean; isLearned: boolean; onLearned: (id: string) => void; onRedrill: (gp: GrammarPoint) => void; onKaiwa: (gp: GrammarPoint) => void; onNote: (t: ActiveNoteTarget) => void }) {
  return (
    <div className="space-y-2 border-t border-[var(--ux-line)] px-3.5 pb-3 pt-2.5">
      <ConciseExplanation text={p.gp.explanationVi} />
      <div className="space-y-1.5">
        {p.gp.examples.slice(0, 2).map((ex, i) => (
          <div key={i} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-[11px]">
            <div className="min-w-0">
              <p className="font-jp font-bold text-[var(--ux-ink)]">{ex.ja}</p>
              {p.showFuri && ex.kana && <p className="font-jp text-[10px] text-[var(--ux-ink-3)]">{ex.kana}</p>}
              <p className="text-[var(--ux-ink-2)]">{ex.vi}</p>
            </div>
            <AudioButton text={ex.kana ?? ex.ja} size="sm" label="" />
          </div>
        ))}
      </div>
      <ActionButtons gp={p.gp} lessonId={p.lessonId} isLearned={p.isLearned} onLearned={p.onLearned} onRedrill={p.onRedrill} onKaiwa={p.onKaiwa} onNote={p.onNote} />
    </div>
  );
}

function MobileAccordionList({ props, learnedSet, passedCpSet, expandedId, setExpandedId, setRedrillGp, setKaiwaGp }: { props: GrammarStepProps; learnedSet: ReadonlySet<string>; passedCpSet: ReadonlySet<string>; expandedId: string; setExpandedId: (f: (c: string) => string) => void; setRedrillGp: (gp: GrammarPoint) => void; setKaiwaGp: (gp: GrammarPoint) => void }) {
  const { guide } = props;
  const cpByAnchor = new Map(getCheckpointsForLesson(guide.lessonId).map((cp) => [cp.anchorGrammarId, cp]));
  return (
    <div className="space-y-2 lg:hidden">
      {props.verbBanner}
      {guide.grammarPoints.map((gp, idx) => {
        const cp = cpByAnchor.get(gp.id);
        const open = expandedId === gp.id;
        return (
          <div key={gp.id} className="space-y-2">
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
 * Grammar tab panel matching Demo 04 (mobile Accordion + Redrill + Kaiwa) and Demo 06 (desktop Master-Detail).
 */
export function GrammarOnlyPanel(props: GrammarStepProps) {
  const { guide, learnedGrammarIds, passedCheckpointIds, onQuickNote } = props;
  const learnedSet = new Set(learnedGrammarIds);
  const defaultOpen = guide.grammarPoints[1]?.id ?? guide.grammarPoints[0]?.id ?? '';
  const [expandedId, setExpandedId] = useState(defaultOpen);
  const [redrillGp, setRedrillGp] = useState<GrammarPoint | null>(null);
  const [kaiwaGp, setKaiwaGp] = useState<GrammarPoint | null>(null);
  return (
    <div className="space-y-3">
      <MobileAccordionList props={props} learnedSet={learnedSet} passedCpSet={new Set(passedCheckpointIds)} expandedId={expandedId} setExpandedId={setExpandedId} setRedrillGp={setRedrillGp} setKaiwaGp={setKaiwaGp} />
      <GrammarDesktopMasterDetail lessonId={guide.lessonId} grammarPoints={guide.grammarPoints} showFurigana={props.showFurigana} learnedSet={learnedSet} onToggleLearned={props.onToggleGrammarLearned} onQuickNote={onQuickNote} verbBanner={props.verbBanner} />
      {guide.trapNotes.length > 0 && <div className="space-y-2"><h3 className="flex items-center gap-2 text-xs font-extrabold text-[var(--ux-amber)]"><AlertTriangle className="h-4 w-4" aria-hidden="true" /> Ghi chú Bẫy vàng dễ mất điểm</h3>{guide.trapNotes.map((t) => <TrapNoteCard key={t.id} t={t} lessonId={guide.lessonId} onQuickNote={onQuickNote} />)}</div>}
      <GrammarRedrillSheet gp={redrillGp} lessonId={guide.lessonId} lessonGrammarPoints={guide.grammarPoints} onClose={() => setRedrillGp(null)} onOpenKaiwa={setKaiwaGp} onMarkLearned={(id) => { if (!learnedSet.has(id)) props.onToggleGrammarLearned(id); }} />
      <GrammarKaiwaSheet gp={kaiwaGp} lessonId={guide.lessonId} onClose={() => setKaiwaGp(null)} />
    </div>
  );
}
