import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Eye, Play, Square } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getGrammarKaiwa } from '../../core/kaiwa/grammar-kaiwa-builder';
import { useSpeech } from '../../hooks/useSpeech';
import type { GrammarPoint } from '../../types/curriculum';
import type { GrammarKaiwaTurn } from '../../types/kaiwa';
import { GrammarKaiwaReplyTab } from './GrammarKaiwaReplyTab';

type KaiwaMode = 'dialogue' | 'roleplay' | 'reply';

function HighlightedJa({ text, highlight, tone }: { text: string; highlight?: string; tone: string }) {
  if (!highlight || !text.includes(highlight)) return <p className="font-jp font-bold leading-relaxed text-[var(--ux-ink)]">{text}</p>;
  const idx = text.indexOf(highlight);
  return (
    <p className="font-jp font-bold leading-relaxed text-[var(--ux-ink)]">
      {text.slice(0, idx)}
      <strong className={tone}>{highlight}</strong>
      {text.slice(idx + highlight.length)}
    </p>
  );
}

function DialogueBubble({ turn, showFurigana, showVi, isRoleplayMine, speechRate }: { turn: GrammarKaiwaTurn; showFurigana: boolean; showVi: boolean; isRoleplayMine: boolean; speechRate: number }) {
  const [revealed, setRevealed] = useState(false);
  const isMe = turn.role === 'B';
  const hideJa = isRoleplayMine && !revealed;
  const accentText = isMe ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-accent)]';
  return (
    <div className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isMe ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]'}`}>{turn.speaker.slice(0, 1)}</span>
      <div className={`max-w-[82%] space-y-1 rounded-2xl border px-3 py-2.5 text-xs ${isMe ? 'border-[var(--ux-accent)]/20 bg-[var(--ux-accent-soft)]/50' : 'border-[var(--ux-line)] bg-[var(--ux-surface)]'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[10px] font-extrabold ${accentText}`}>{turn.speaker}{isRoleplayMine ? ' · Vai của bạn' : ''}</span>
          <AudioButton text={turn.kana ?? turn.ja} size="sm" label="" rate={speechRate} />
        </div>
        {hideJa ? (
          <button type="button" onClick={() => setRevealed(true)} className="rounded-lg bg-[var(--ux-surface-2)] px-2.5 py-1.5 text-left text-[11px] font-bold text-[var(--ux-accent)]">Tới lượt bạn: &ldquo;{turn.vi}&rdquo; · Chạm xem</button>
        ) : (
          <>
            <HighlightedJa text={turn.ja} highlight={turn.highlight} tone={accentText} />
            {showFurigana && turn.kana && <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{turn.kana}</p>}
            {showVi || revealed ? <p className="text-[11px] text-[var(--ux-ink-2)]">{turn.vi}</p> : <button type="button" onClick={() => setRevealed(true)} className="text-[11px] font-bold text-[var(--ux-accent)] hover:underline">Chạm để hiện nghĩa Việt ›</button>}
          </>
        )}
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

/**
 * Reusable per-grammar Kaiwa content (Demo 05).
 */
export function GrammarKaiwaContent({ gp, lessonId, fullScreen = false }: { gp: GrammarPoint; lessonId: number; fullScreen?: boolean }) {
  const data = useMemo(() => getGrammarKaiwa(gp, lessonId), [gp, lessonId]);
  const [mode, setMode] = useState<KaiwaMode>('dialogue');
  const [showFuri, setShowFuri] = useState(true);
  const [showVi, setShowVi] = useState(false);
  const [slow, setSlow] = useState(false);
  const { speakSequence, stop, speaking } = useSpeech();
  const rate = slow ? 0.8 : 0.96;
  const playAll = () => (speaking ? stop() : speakSequence(data.turns.map((t) => t.kana ?? t.ja), rate));
  return (
    <div className={`flex flex-col gap-3 ${fullScreen ? 'min-h-0 flex-1' : ''}`}>
      <KaiwaToolbar mode={mode} showFuri={showFuri} showVi={showVi} slow={slow} onMode={setMode} onFuri={() => setShowFuri((v) => !v)} onVi={() => setShowVi((v) => !v)} onSlow={() => setSlow((v) => !v)} />
      {mode === 'reply' ? (
        <div className={fullScreen ? 'min-h-0 flex-1 overflow-y-auto pb-safe' : ''}>
          <GrammarKaiwaReplyTab data={data} speechRate={rate} />
        </div>
      ) : (
        <>
          <div className={`space-y-2.5 ${fullScreen ? 'min-h-0 flex-1 overflow-y-auto pr-0.5' : ''}`}>
            {data.turns.map((t, i) => <DialogueBubble key={`${i}-${mode}`} turn={t} showFurigana={showFuri} showVi={showVi} isRoleplayMine={mode === 'roleplay' && t.role === 'B'} speechRate={rate} />)}
          </div>
          <div className="space-y-2 pt-1 pb-safe">
            {data.substitutions.length > 0 && (
              <div className="apple-card p-2.5">
                <p className="mb-1.5 text-[10px] font-extrabold uppercase text-[var(--ux-ink-3)]">Thay cụm từ vựng Bài {lessonId} để nói lại</p>
                <div className="flex flex-wrap gap-1.5">{data.substitutions.map((s) => <span key={s} className="font-jp rounded-full bg-[var(--ux-accent-soft)]/60 px-2.5 py-1 text-[11px] font-semibold text-[var(--ux-ink)]">{s}</span>)}</div>
              </div>
            )}
            <button type="button" onClick={playAll} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)] shadow-sm">
              {speaking ? <><Square className="h-3.5 w-3.5" aria-hidden="true" /> Dừng phát</> : <><Play className="h-3.5 w-3.5" aria-hidden="true" /> Nghe trọn đoạn hội thoại</>}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Full-screen per-grammar Kaiwa overlay matching Demo 05 on mobile.
 */
export function GrammarKaiwaSheet({ gp, lessonId, onClose }: { gp: GrammarPoint | null; lessonId: number; onClose: () => void }) {
  useEffect(() => {
    if (!gp) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gp, onClose]);
  if (!gp) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={`Luyện Kaiwa mẫu ${gp.pattern}`} className="fixed inset-0 z-[75] flex h-[100dvh] flex-col bg-[var(--ux-page)]">
      <div className="mx-auto flex h-full w-full max-w-2xl flex-col gap-3 px-4 pt-safe pb-4">
        <header className="flex items-center justify-between gap-2 pt-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <button type="button" aria-label="Đóng luyện Kaiwa" onClick={onClose} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">Kaiwa · Bài {lessonId}</p>
              <h3 className="font-jp truncate text-sm font-extrabold">{gp.pattern}</h3>
            </div>
          </div>
          <AudioButton text={gp.examples[0]?.kana ?? gp.examples[0]?.ja ?? gp.pattern} size="sm" label="" />
        </header>
        <GrammarKaiwaContent key={gp.id} gp={gp} lessonId={lessonId} fullScreen />
      </div>
    </div>
  );
}
