import { useState } from 'react';
import { CheckCircle2, MessageSquare, PenSquare, RotateCcw } from 'lucide-react';
import { ORDERED_GRAMMAR_POINTS } from '../../core/grammar/grammar-practice-engine';
import { getGrammarKaiwa } from '../../core/kaiwa/grammar-kaiwa-builder';
import type { GrammarPoint } from '../../types/curriculum';
import type { ActiveNoteTarget } from '../../types/navigation';
import { GrammarExampleList } from './GrammarExampleList';
import { GrammarExplanationBlock } from './GrammarExplanationBlock';
import { GrammarKaiwaContent } from './GrammarKaiwaSheet';
import { GrammarRedrillContent } from './GrammarRedrillSheet';
import { GrammarRuleTypingBox } from './GrammarRuleTypingBox';

const ORDER_MAP = new Map(ORDERED_GRAMMAR_POINTS.map((x) => [x.point.id, x.globalOrder]));
type DetailTab = 'explain' | 'redrill' | 'kaiwa';

function HeaderActions({
  gp,
  lessonId,
  isLearned,
  onToggle,
  onNote
}: {
  gp: GrammarPoint;
  lessonId: number;
  isLearned: boolean;
  onToggle: (id: string) => void;
  onNote: (t: ActiveNoteTarget) => void;
}) {
  const learnCls = isLearned
    ? 'border-[var(--ux-mint)]/30 bg-[var(--ux-mint)]/12 text-[var(--ux-mint)]'
    : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]';
  return (
    <div className="flex shrink-0 gap-1.5">
      <button type="button" onClick={() => onToggle(gp.id)} className={`inline-flex min-h-9 items-center gap-1 rounded-xl border px-3 text-xs font-bold ${learnCls}`}>
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        {isLearned ? 'Đã nhớ' : 'Đánh dấu nhớ'}
      </button>
      <button type="button" onClick={() => onNote({ anchorType: 'grammar', anchorId: gp.id, lessonId, defaultTitle: gp.pattern })} className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold text-[var(--ux-ink-2)]">
        <PenSquare className="h-3.5 w-3.5" aria-hidden="true" /> Ghi chú
      </button>
    </div>
  );
}

function KaiwaPreview({ gp, lessonId, onOpenTab }: { gp: GrammarPoint; lessonId: number; onOpenTab: (t: DetailTab) => void }) {
  const kaiwa = getGrammarKaiwa(gp, lessonId);
  const first = kaiwa.turns[0];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ux-accent)]/25 bg-[var(--ux-accent-soft)]/45 p-3.5">
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">
          Kaiwa mẫu #{ORDER_MAP.get(gp.id) ?? 1} · {kaiwa.turns.length} lượt
        </p>
        {first && <p className="font-jp mt-0.5 truncate text-xs font-bold">{first.speaker}「{first.ja}」</p>}
      </div>
      <div className="flex shrink-0 gap-2">
        <button type="button" onClick={() => onOpenTab('kaiwa')} className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-[var(--ux-accent)]/30 bg-[var(--ux-surface)] px-3 text-xs font-bold text-[var(--ux-accent)]">
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> Luyện Kaiwa
        </button>
        <button type="button" onClick={() => onOpenTab('redrill')} className="inline-flex min-h-9 items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-3.5 text-xs font-extrabold text-[var(--ux-accent-ink)]">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Luyện lại ngay
        </button>
      </div>
    </div>
  );
}

function MasterListColumn({
  grammarPoints,
  activeId,
  learnedSet,
  verbBanner,
  onSelect
}: {
  grammarPoints: readonly GrammarPoint[];
  activeId: string;
  learnedSet: ReadonlySet<string>;
  verbBanner?: React.ReactNode;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      {verbBanner}
      {grammarPoints.map((gp, idx) => {
        const on = gp.id === activeId;
        const ok = learnedSet.has(gp.id);
        return (
          <button key={gp.id} type="button" onClick={() => onSelect(gp.id)} className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition ${on ? 'border-[var(--ux-accent)] bg-[var(--ux-accent-soft)]/55 shadow-xs' : 'border-[var(--ux-line)] bg-[var(--ux-surface)]'}`}>
            <span className="min-w-0">
              <span className={`font-jp block truncate text-xs font-extrabold ${on ? 'text-[var(--ux-accent)]' : 'text-[var(--ux-ink)]'}`}>{idx + 1}. {gp.pattern}</span>
              <span className="block truncate text-[11px] text-[var(--ux-ink-2)]">{gp.meaningVi}</span>
            </span>
            <span className={`tabular-nums shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${ok ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-3)]'}`}>
              {ok ? 'Đã nhớ' : `#${ORDER_MAP.get(gp.id) ?? idx + 1}`}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function DetailBody({
  tab,
  gp,
  lessonId,
  points,
  showFurigana,
  isLearned,
  onTab,
  onToggleLearned,
  onQuickNote
}: {
  tab: DetailTab;
  gp: GrammarPoint;
  lessonId: number;
  points: readonly GrammarPoint[];
  showFurigana: boolean;
  isLearned: boolean;
  onTab: (t: DetailTab) => void;
  onToggleLearned: (id: string) => void;
  onQuickNote: (t: ActiveNoteTarget) => void;
}) {
  if (tab === 'redrill') {
    return (
      <GrammarRedrillContent
        key={`${gp.id}-rd`}
        gp={gp}
        lessonId={lessonId}
        lessonGrammarPoints={points}
        onOpenKaiwa={() => onTab('kaiwa')}
        onMarkLearned={() => { if (!isLearned) onToggleLearned(gp.id); }}
      />
    );
  }
  if (tab === 'kaiwa') return <GrammarKaiwaContent key={`${gp.id}-kw`} gp={gp} lessonId={lessonId} />;
  return (
    <div className="space-y-3">
      <GrammarExplanationBlock text={gp.explanationVi} />
      <GrammarRuleTypingBox grammarId={gp.id} lessonId={lessonId} onQuickNote={onQuickNote} />
      <GrammarExampleList gpId={gp.id} examples={gp.examples} showFurigana={showFurigana} />
      <KaiwaPreview gp={gp} lessonId={lessonId} onOpenTab={onTab} />
    </div>
  );
}

/**
 * Desktop 2-column Master-Detail workspace for lesson grammar patterns.
 */
export function GrammarDesktopMasterDetail(p: {
  readonly lessonId: number;
  readonly grammarPoints: readonly GrammarPoint[];
  readonly showFurigana: boolean;
  readonly learnedSet: ReadonlySet<string>;
  readonly onToggleLearned: (grammarId: string) => void;
  readonly onQuickNote: (target: ActiveNoteTarget) => void;
  readonly verbBanner?: React.ReactNode;
}) {
  const [selectedId, setSelectedId] = useState(p.grammarPoints[0]?.id ?? '');
  const [innerTab, setInnerTab] = useState<DetailTab>('explain');
  const idx = Math.max(0, p.grammarPoints.findIndex((g) => g.id === selectedId));
  const active = p.grammarPoints[idx] ?? p.grammarPoints[0];
  if (!active) return null;
  const tabs: ReadonlyArray<readonly [DetailTab, string]> = [['explain', `Giải thích (${active.examples.length})`], ['redrill', 'Luyện lại'], ['kaiwa', 'Luyện Kaiwa']];
  return (
    <div className="hidden lg:grid lg:grid-cols-[330px_1fr] lg:items-start lg:gap-4">
      <MasterListColumn grammarPoints={p.grammarPoints} activeId={active.id} learnedSet={p.learnedSet} verbBanner={p.verbBanner} onSelect={(id) => { setSelectedId(id); setInnerTab('explain'); }} />
      <article className="apple-card space-y-3.5 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-jp text-lg font-extrabold text-[var(--ux-accent)]">{idx + 1}. {active.pattern}</h3>
            <p className="mt-0.5 text-xs font-semibold text-[var(--ux-ink-2)]">{active.meaningVi}</p>
          </div>
          <HeaderActions gp={active} lessonId={p.lessonId} isLearned={p.learnedSet.has(active.id)} onToggle={p.onToggleLearned} onNote={p.onQuickNote} />
        </div>
        <div className="grid max-w-md grid-cols-3 gap-1 rounded-xl bg-[var(--ux-surface-3)] p-1">
          {tabs.map(([id, label]) => <button key={id} type="button" onClick={() => setInnerTab(id)} className={`min-h-9 rounded-lg px-2 text-xs font-bold ${innerTab === id ? 'bg-[var(--ux-surface)] text-[var(--ux-ink)] shadow-xs' : 'text-[var(--ux-ink-2)]'}`}>{label}</button>)}
        </div>
        <DetailBody tab={innerTab} gp={active} lessonId={p.lessonId} points={p.grammarPoints} showFurigana={p.showFurigana} isLearned={p.learnedSet.has(active.id)} onTab={setInnerTab} onToggleLearned={p.onToggleLearned} onQuickNote={p.onQuickNote} />
      </article>
    </div>
  );
}
