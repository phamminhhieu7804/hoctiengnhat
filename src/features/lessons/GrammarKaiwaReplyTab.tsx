import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { useSpeech } from '../../hooks/useSpeech';
import type { GrammarKaiwaData, GrammarKaiwaReplyIdea } from '../../types/kaiwa';

function PromptCard({ data, rate }: { data: GrammarKaiwaData; rate: number }) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5">
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">{data.situationVi}</span>
        <AudioButton text={data.replyPrompt.ja} size="sm" label="" rate={rate} />
      </div>
      <p className="font-jp text-sm font-extrabold leading-relaxed">{data.replyPrompt.ja}</p>
      <p className="mt-1 text-xs text-[var(--ux-ink-2)]">{data.replyPrompt.vi}</p>
    </div>
  );
}

function IdeaChips({ ideas, idx, onPick }: { ideas: readonly GrammarKaiwaReplyIdea[]; idx: number; onPick: (i: number, idea: GrammarKaiwaReplyIdea) => void }) {
  if (ideas.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {ideas.map((idea, i) => (
        <button key={idea.labelJa} type="button" onClick={() => onPick(i, idea)} className={`font-jp min-h-9 rounded-full border px-3 text-xs font-bold ${i === idx ? 'border-[var(--ux-accent)] bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'}`}>
          {idea.labelJa}
        </button>
      ))}
    </div>
  );
}

function ReplyInput({ value, placeholder, onChange, onListen, onCheck }: { value: string; placeholder: string; onChange: (v: string) => void; onListen: () => void; onCheck: () => void }) {
  const kana = value ? romajiToHiragana(value) : '';
  return (
    <div className="space-y-2">
      <input type="text" aria-label="Câu trả lời của bạn" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="font-jp min-h-11 w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] px-3 text-sm outline-none focus:border-[var(--ux-accent)]" />
      {kana && kana !== value && <p className="font-jp text-[11px] text-[var(--ux-ink-2)]">Kana: <strong>{kana}</strong></p>}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={onListen} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] text-xs font-bold"><Volume2 className="h-3.5 w-3.5 text-[var(--ux-accent)]" aria-hidden="true" /> Nghe mẫu</button>
        <button type="button" onClick={onCheck} className="min-h-10 rounded-xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)]">Xem câu mẫu</button>
      </div>
    </div>
  );
}

/**
 * Self-reply speaking/typing tab inside per-grammar Kaiwa practice.
 */
export function GrammarKaiwaReplyTab({ data, speechRate }: { data: GrammarKaiwaData; speechRate: number }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(false);
  const { speak } = useSpeech();
  const active = data.replyPrompt.ideas[idx] ?? data.replyPrompt.ideas[0];
  return (
    <div className="space-y-3">
      <PromptCard data={data} rate={speechRate} />
      <IdeaChips ideas={data.replyPrompt.ideas} idx={idx} onPick={(i, idea) => { setIdx(i); setInput(idea.answerJa); setChecked(false); }} />
      <ReplyInput value={input} placeholder={active?.answerKana ?? 'Gõ tiếng Nhật...'} onChange={(v) => { setInput(v); setChecked(false); }} onListen={() => active && speak(active.answerKana, speechRate)} onCheck={() => setChecked(true)} />
      {checked && active && (
        <div className="rounded-xl bg-[var(--ux-mint)]/12 p-3 text-xs">
          <p className="font-jp font-extrabold">{active.answerJa}</p>
          <p className="font-jp text-[11px] text-[var(--ux-ink-2)]">{active.answerKana}</p>
          <p className="mt-0.5 text-[var(--ux-ink-2)]">{active.answerVi}</p>
        </div>
      )}
      <div className="rounded-xl bg-[var(--ux-amber-soft)] p-2.5 text-[11px] text-[var(--ux-amber)]"><strong>Mẹo: </strong>{data.replyPrompt.tipVi}</div>
    </div>
  );
}
