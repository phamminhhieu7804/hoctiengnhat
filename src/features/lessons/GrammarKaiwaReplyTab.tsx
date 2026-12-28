import { useState } from 'react';
import { Mic, Volume2 } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { useSpeech } from '../../hooks/useSpeech';
import type { GrammarKaiwaData, GrammarKaiwaReplyIdea } from '../../types/kaiwa';

function PromptCard({ data, rate }: { data: GrammarKaiwaData; rate: number }) {
  return (
    <div className="apple-card p-3.5">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--ux-accent)]">Tình huống: {data.situationVi}</span>
        <AudioButton text={data.replyPrompt.ja} size="sm" label="" rate={rate} />
      </div>
      <p className="font-jp text-base font-extrabold leading-relaxed">{data.replyPrompt.ja}</p>
      <p className="mt-1 text-xs text-[var(--ux-ink-2)]">{data.replyPrompt.vi}</p>
    </div>
  );
}

function IdeaChips({ ideas, idx, onPick }: { ideas: readonly GrammarKaiwaReplyIdea[]; idx: number; onPick: (i: number, idea: GrammarKaiwaReplyIdea) => void }) {
  if (ideas.length === 0) return null;
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ux-ink-3)]">Chọn ý để ghép câu nhanh</p>
      <div className="flex flex-wrap gap-1.5">
        {ideas.map((idea, i) => (
          <button key={idea.labelJa} type="button" onClick={() => onPick(i, idea)} className={`font-jp min-h-9 rounded-full border px-3 text-xs font-bold ${i === idx ? 'border-[var(--ux-accent)] bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'}`}>{idea.labelJa}</button>
        ))}
      </div>
    </div>
  );
}

function ReplyInput({ value, placeholder, onChange, onListen, onCheck }: { value: string; placeholder: string; onChange: (v: string) => void; onListen: () => void; onCheck: () => void }) {
  const kana = value ? romajiToHiragana(value) : '';
  return (
    <div className="space-y-2">
      <input type="text" aria-label="Câu trả lời của bạn" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="font-jp min-h-11 w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 text-sm outline-none focus:border-[var(--ux-accent)]" />
      {kana && kana !== value && <p className="font-jp text-[11px] text-[var(--ux-ink-2)]">Kana: <strong>{kana}</strong></p>}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={onListen} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface)] text-xs font-bold"><Volume2 className="h-3.5 w-3.5 text-[var(--ux-accent)]" aria-hidden="true" /> Nghe mẫu</button>
        <button type="button" onClick={onCheck} className="min-h-10 rounded-xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)]">Kiểm tra mẫu</button>
      </div>
    </div>
  );
}

/**
 * Self-reply tab inside per-grammar Kaiwa practice matching Demo 05 right phone (with 3x Shadowing).
 */
export function GrammarKaiwaReplyTab({ data, speechRate }: { data: GrammarKaiwaData; speechRate: number }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(false);
  const { speak, speakSequence, stop, speaking } = useSpeech();
  const active = data.replyPrompt.ideas[idx] ?? data.replyPrompt.ideas[0];
  const shadow = () => {
    if (!active) return;
    if (speaking) return stop();
    speakSequence([active.answerKana, active.answerKana, active.answerKana], speechRate);
  };
  return (
    <div className="space-y-3">
      <PromptCard data={data} rate={speechRate} />
      <div className="apple-card space-y-3 p-3.5">
        <IdeaChips ideas={data.replyPrompt.ideas} idx={idx} onPick={(i, idea) => { setIdx(i); setInput(idea.answerJa); setChecked(false); }} />
        <ReplyInput value={input} placeholder={active?.answerKana ?? 'Gõ tiếng Nhật...'} onChange={(v) => { setInput(v); setChecked(false); }} onListen={() => active && speak(active.answerKana, speechRate)} onCheck={() => setChecked(true)} />
        {checked && active && (
          <div className="rounded-xl bg-[var(--ux-mint)]/12 p-3 text-xs">
            <p className="font-jp font-extrabold">{active.answerJa}</p>
            <p className="font-jp text-[11px] text-[var(--ux-ink-2)]">{active.answerKana}</p>
            <p className="mt-0.5 text-[var(--ux-ink-2)]">{active.answerVi}</p>
          </div>
        )}
        <div className="rounded-xl bg-[var(--ux-amber-soft)] p-2.5 text-[11px] text-[var(--ux-amber)]"><strong>Mẹo ghi nhớ: </strong>{data.replyPrompt.tipVi}</div>
      </div>
      <button type="button" onClick={shadow} className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-2xl border border-[var(--ux-accent)]/30 bg-[var(--ux-surface)] text-xs font-bold text-[var(--ux-accent)]">
        <Mic className="h-4 w-4" aria-hidden="true" />
        {speaking ? 'Đang đọc nhại… (chạm để dừng)' : 'Shadowing: Nghe & nói nhại 3 lần'}
      </button>
    </div>
  );
}
