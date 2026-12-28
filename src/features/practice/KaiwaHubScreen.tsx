import { useState } from 'react';
import { Globe2, MessageSquare } from 'lucide-react';
import { getLessonGuide } from '../../data/guides';
import { LESSONS } from '../../data/lessons';
import { GrammarKaiwaContent } from '../lessons/GrammarKaiwaSheet';

/**
 * Standalone Kaiwa hub upgraded to use the Demo 05 interactive dialogue, roleplay, speed & reply UI.
 */
export function KaiwaHubScreen({ initialLesson }: { readonly initialLesson?: number }) {
  const [lessonId, setLessonId] = useState<number>(initialLesson ?? 18);
  const guide = getLessonGuide(lessonId);
  const [grammarIdx, setGrammarIdx] = useState(0);
  const safeIdx = guide ? Math.min(grammarIdx, Math.max(0, guide.grammarPoints.length - 1)) : 0;
  const activeGp = guide?.grammarPoints[safeIdx];

  return (
    <div className="space-y-3.5">
      <section className="apple-card space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[var(--ux-accent)]">
              <MessageSquare className="h-3 w-3" aria-hidden="true" /> Mục riêng • Kaiwa & Giao tiếp N5
            </span>
            <h2 className="mt-1 text-base font-extrabold">Hội thoại theo từng mẫu ngữ pháp</h2>
          </div>
          <select aria-label="Chọn bài Kaiwa" value={lessonId} onChange={(e) => { setLessonId(Number(e.target.value)); setGrammarIdx(0); }} className="min-h-10 w-full min-w-0 max-w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold sm:w-auto sm:max-w-[260px]">
            {LESSONS.map((l) => <option key={l.id} value={l.id}>{l.title} · {l.topic.slice(0, 26)}</option>)}
          </select>
        </div>
        {guide && guide.grammarPoints.length > 0 && (
          <div className="scroll-fade-x flex gap-1.5 pb-0.5 pr-6">
            {guide.grammarPoints.map((gp, i) => (
              <button key={gp.id} type="button" onClick={() => setGrammarIdx(i)} className={`font-jp shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ${i === safeIdx ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}>
                {i + 1}. {gp.pattern.slice(0, 22)}
              </button>
            ))}
          </div>
        )}
        {activeGp && <GrammarKaiwaContent key={activeGp.id} gp={activeGp} lessonId={lessonId} />}
      </section>
      {guide && guide.cultureItems.length > 0 && (
        <section className="apple-card space-y-2 p-4">
          <h3 className="flex items-center gap-2 text-xs font-extrabold"><Globe2 className="h-4 w-4 text-[var(--ux-accent)]" aria-hidden="true" /> {guide.cultureTopicTitle}</h3>
          {guide.cultureItems.map((c) => (
            <div key={c.termJa} className="rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs">
              <p className="font-jp font-bold text-[var(--ux-accent)]">{c.termJa}</p>
              <p className="mt-0.5 text-[var(--ux-ink-2)]">{c.meaningVi}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
