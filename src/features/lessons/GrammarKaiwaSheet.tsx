import { useMemo, useState } from 'react';
import { Eye, Play, Square, X } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { BottomSheetModal } from '../../components/BottomSheetModal';
import { getGrammarKaiwa } from '../../core/kaiwa/grammar-kaiwa-builder';
import { useSpeech } from '../../hooks/useSpeech';
import type { GrammarPoint } from '../../types/curriculum';
import type { GrammarKaiwaTurn } from '../../types/kaiwa';
import { GrammarKaiwaReplyTab } from './GrammarKaiwaReplyTab';

type KaiwaMode = 'dialogue' | 'roleplay' | 'reply';

function BubbleBody({ turn, showFurigana, showVi, hideJa, revealed, onReveal }: { turn: GrammarKaiwaTurn; showFurigana: boolean; showVi: boolean; hideJa: boolean; revealed: boolean; onReveal: () => void }) {
  if (hideJa) {
    return <button type="button" onClick={onReveal} className="rounded-lg bg-[var(--ux-surface)] px-2.5 py-1.5 text-left text-[11px] font-bold text-[var(--ux-accent)]">Tới lượt bạn: &ldquo;{turn.vi}&rdquo; · Chạm xem</button>;
  }
  return (
    <>
      <p className="font-jp font-bold leading-relaxed text-[var(--ux-ink)]">{turn.ja}</p>
      {showFurigana && turn.kana && <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{turn.kana}</p>}
      {showVi || revealed ? <p className="text-[11px] text-[var(--ux-ink-2)]">{turn.vi}</p> : <button type="button" onClick={onReveal} className="text-[11px] font-bold text-[var(--ux-accent)] hover:underline">Hiện nghĩa Việt ›</button>}
    </>
  );
}

function DialogueBubble({ turn, showFurigana, showVi, isRoleplayMine, speechRate }: { turn: GrammarKaiwaTurn; showFurigana: boolean; showVi: boolean; isRoleplayMine: boolean; speechRate: number }) {
  const [revealed, setRevealed] = useState(false);
  const isMe = turn.role === 'B';
  return (
    <div className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isMe ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'}`}>{turn.speaker.slice(0, 1)}</span>
      <div className={`max-w-[82%] space-y-1 rounded-2xl border px-3 py-2.5 text-xs ${isMe ? 'border-[var(--ux-accent)]/20 bg-[var(--ux-accent-soft)]/50' : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)]'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[10px] font-extrabold ${isMe ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-accent)]'}`}>{turn.speaker}{isRoleplayMine ? ' · Vai của bạn' : ''}</span>
          <AudioButton text={turn.kana ?? turn.ja} size="sm" label="" rate={speechRate} />
        </div>
        <BubbleBody turn={turn} showFurigana={showFurigana} showVi={showVi} hideJa={isRoleplayMine && !revealed} revealed={revealed} onReveal={() => setRevealed(true)} />
      </div>
    </div>
  );
}

function KaiwaToolbar({ mode, showFuri, showVi, slow, onMode, onFuri, onVi, onSlow }: { mode: KaiwaMode; showFuri: boolean; showVi: boolean; slow: boolean; onMode: (m: KaiwaMode) => void; onFuri: () => void; onVi: () => void; onSlow: () => void }) {
  const chip = (on: boolean) => `inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[11px] font-bold ${on ? 'border-[var(--ux-accent)]/30 bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]' : 'border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'}`;
  const tabs: ReadonlyArray<readonly [KaiwaMode, string]> = [['dialogue', 'Hội thoại'], ['roleplay', 'Đóng vai B'], ['reply', 'Tự phản xạ']];
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--ux-surface-3)] p-1">{tabs.map(([id, label]) => <button key={id} type="button" onClick={() => onMode(id)} className={`min-h-8 rounded-lg text-[11px] font-bold ${mode === id ? 'bg-[var(--ux-surface)] text-[var(--ux-ink)] shadow-xs' : 'text-[var(--ux-ink-2)]'}`}>{label}</button>)}</div>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={onFuri} className={chip(showFuri)}><Eye className="h-3 w-3" aria-hidden="true" /> Furigana: {showFuri ? 'BẬT' : 'TẮT'}</button>
        <button type="button" onClick={onVi} className={chip(showVi)}>Nghĩa Việt: {showVi ? 'HIỆN' : 'ẨN'}</button>
        <button type="button" onClick={onSlow} className={chip(slow)}>Tốc độ {slow ? '0.8x' : '1.0x'}</button>
      </div>
    </div>
  );
}

function DialogueView({ turns, subs, lessonId, mode, showFuri, showVi, rate, speaking, onPlay }: { turns: readonly GrammarKaiwaTurn[]; subs: readonly string[]; lessonId: number; mode: KaiwaMode; showFuri: boolean; showVi: boolean; rate: number; speaking: boolean; onPlay: () => void }) {
  return (
    <>
      <div className="space-y-2.5">{turns.map((t, i) => <DialogueBubble key={`${i}-${mode}`} turn={t} showFurigana={showFuri} showVi={showVi} isRoleplayMine={mode === 'roleplay' && t.role === 'B'} speechRate={rate} />)}</div>
      {subs.length > 0 && <div className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-2.5"><p className="mb-1.5 text-[10px] font-extrabold uppercase text-[var(--ux-ink-3)]">Thay cụm từ Bài {lessonId}</p><div className="flex flex-wrap gap-1.5">{subs.map((s) => <span key={s} className="font-jp rounded-full bg-[var(--ux-surface)] px-2.5 py-1 text-[11px] font-semibold">{s}</span>)}</div></div>}
      <button type="button" onClick={onPlay} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)]">{speaking ? <><Square className="h-3.5 w-3.5" aria-hidden="true" /> Dừng phát</> : <><Play className="h-3.5 w-3.5" aria-hidden="true" /> Nghe trọn đoạn hội thoại</>}</button>
    </>
  );
}

/**
 * Per-grammar Kaiwa practice widget: 4-turn dialogue, roleplay B, speed toggle, and self-reply check.
 */
export function GrammarKaiwaContent({ gp, lessonId }: { gp: GrammarPoint; lessonId: number }) {
  const data = useMemo(() => getGrammarKaiwa(gp, lessonId), [gp, lessonId]);
  const [mode, setMode] = useState<KaiwaMode>('dialogue');
  const [showFuri, setShowFuri] = useState(true);
  const [showVi, setShowVi] = useState(false);
  const [slow, setSlow] = useState(false);
  const { speakSequence, stop, speaking } = useSpeech();
  const rate = slow ? 0.8 : 0.96;
  const play = () => (speaking ? stop() : speakSequence(data.turns.map((t) => t.kana ?? t.ja), rate));
  return (
    <div className="space-y-3">
      <KaiwaToolbar mode={mode} showFuri={showFuri} showVi={showVi} slow={slow} onMode={setMode} onFuri={() => setShowFuri((v) => !v)} onVi={() => setShowVi((v) => !v)} onSlow={() => setSlow((v) => !v)} />
      {mode === 'reply' ? <GrammarKaiwaReplyTab data={data} speechRate={rate} /> : <DialogueView turns={data.turns} subs={data.substitutions} lessonId={lessonId} mode={mode} showFuri={showFuri} showVi={showVi} rate={rate} speaking={speaking} onPlay={play} />}
    </div>
  );
}

/**
 * Bottom sheet modal presenting per-grammar Kaiwa practice on mobile.
 */
export function GrammarKaiwaSheet({ gp, lessonId, onClose }: { gp: GrammarPoint | null; lessonId: number; onClose: () => void }) {
  return (
    <BottomSheetModal open={gp !== null} onClose={onClose} ariaLabel={`Luyện Kaiwa mẫu ${gp?.pattern ?? ''}`}>
      {gp && (
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <span className="inline-flex rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--ux-accent)]">Kaiwa · Bài {lessonId}</span>
              <h3 className="font-jp mt-1 text-base font-extrabold">{gp.pattern}</h3>
            </div>
            <button type="button" aria-label="Đóng luyện Kaiwa" onClick={onClose} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ux-surface-2)]"><X className="h-4 w-4" aria-hidden="true" /></button>
          </div>
          <GrammarKaiwaContent key={gp.id} gp={gp} lessonId={lessonId} />
        </div>
      )}
    </BottomSheetModal>
  );
}
