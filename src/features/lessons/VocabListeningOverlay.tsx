import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, Shuffle } from 'lucide-react';
import { ProgressBar } from '../../components/ProgressBar';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { buildVocabChunks } from '../../core/session/chunk-builder';
import {
  buildListeningQueue,
  checkListeningAnswer,
  isInstantListeningMatch
} from '../../core/vocab/vocab-listening';
import { useSpeech } from '../../hooks/useSpeech';
import type { VocabItem } from '../../types/vocab';
import {
  ListeningAudioPad,
  ListeningResultCard,
  ListeningScopeChips,
  ListeningSummaryCard
} from './VocabListeningParts';

interface VocabListeningOverlayProps {
  readonly lessonId: number;
  readonly vocab: readonly VocabItem[];
  readonly romajiEnabled: boolean;
  readonly autoPlayAudio: boolean;
  readonly onClose: () => void;
}

type AnswerStatus = 'idle' | 'correct' | 'wrong' | 'revealed';

function ListeningInputForm({ input, romajiEnabled, onChange, onSubmit, onReveal }: { input: string; romajiEnabled: boolean; onChange: (v: string) => void; onSubmit: () => void; onReveal: () => void }) {
  const liveKana = romajiEnabled && input.trim() ? romajiToHiragana(input) : '';
  const handleSubmit = (e: FormEvent) => { e.preventDefault(); if (input.trim()) onSubmit(); };
  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      <label className="block space-y-1.5">
        <span className="text-xs font-bold text-[var(--ux-ink-2)]">Gõ từ bạn nghe được (Kana, Kanji hoặc Romaji):</span>
        <input type="text" autoFocus value={input} onChange={(e) => onChange(e.target.value)} placeholder="Ví dụ: わたし hoặc watashi" className="min-h-12 w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3.5 text-base outline-none focus:border-[var(--ux-accent)]" />
      </label>
      {liveKana && <p className="font-jp rounded-lg bg-[var(--ux-surface-2)] px-3 py-1.5 text-xs text-[var(--ux-ink-2)]">Chuyển Kana: <strong>{liveKana}</strong></p>}
      <div className="flex gap-2">
        <button type="submit" disabled={!input.trim()} className="min-h-12 flex-1 rounded-2xl bg-[var(--ux-accent)] text-sm font-extrabold text-[var(--ux-accent-ink)] disabled:opacity-45">Kiểm tra</button>
        <button type="button" onClick={onReveal} className="inline-flex min-h-12 items-center justify-center gap-1 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3.5 text-xs font-bold text-[var(--ux-ink-2)]">
          <Eye className="h-4 w-4" aria-hidden="true" /> Đáp án
        </button>
      </div>
    </form>
  );
}

function useListeningSession(p: VocabListeningOverlayProps) {
  const chunks = useMemo(() => buildVocabChunks(p.vocab), [p.vocab]);
  const [selectedChunk, setSelectedChunk] = useState<number | 'all'>('all');
  const [queue, setQueue] = useState<VocabItem[]>(() => buildListeningQueue(p.vocab, true));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<AnswerStatus>('idle');
  const [showHint, setShowHint] = useState(false);
  const [correctIds, setCorrectIds] = useState<string[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const { speak, speaking, supported, hasJapaneseVoice } = useSpeech();
  const current = queue[index];
  const resetWithQueue = (items: readonly VocabItem[]) => { setQueue(buildListeningQueue(items, true)); setIndex(0); setInput(''); setStatus('idle'); setShowHint(false); setCorrectIds([]); setWrongIds([]); setDone(false); };
  const selectScope = (next: number | 'all') => { setSelectedChunk(next); resetWithQueue(next === 'all' ? p.vocab : (chunks.find((c) => c.chunkIndex === next)?.items ?? p.vocab)); };
  useEffect(() => { if (p.autoPlayAudio && supported && current && !done && status === 'idle') speak(current.kana, 0.92); }, [p.autoPlayAudio, supported, current, done, status, speak]);
  const recordStatus = (vocabId: string, ok: boolean) => {
    if (ok && !correctIds.includes(vocabId) && !wrongIds.includes(vocabId)) setCorrectIds((x) => [...x, vocabId]);
    if (!ok && !wrongIds.includes(vocabId)) setWrongIds((x) => [...x, vocabId]);
  };
  const handleInputChange = (val: string) => {
    setInput(val);
    if (current && status === 'idle' && isInstantListeningMatch(val, current, p.romajiEnabled)) { setStatus('correct'); recordStatus(current.id, true); }
  };
  const submitCheck = () => { if (!current) return; const ok = checkListeningAnswer(input, current, p.romajiEnabled).isCorrect; setStatus(ok ? 'correct' : 'wrong'); recordStatus(current.id, ok); };
  const revealAnswer = () => { if (current) { setStatus('revealed'); recordStatus(current.id, false); } };
  const goNext = () => { if (index + 1 >= queue.length) { setDone(true); return; } setIndex((i) => i + 1); setInput(''); setStatus('idle'); setShowHint(false); };
  const wrongItems = p.vocab.filter((v) => wrongIds.includes(v.id));
  const restartScope = () => selectScope(selectedChunk);
  return { chunks, selectedChunk, selectScope, queue, index, current, input, status, showHint, toggleHint: () => setShowHint((h) => !h), done, correctCount: correctIds.length, wrongItems, speaking, supported, hasJapaneseVoice, speak, handleInputChange, submitCheck, revealAnswer, goNext, retryWord: () => { setInput(''); setStatus('idle'); }, retryWrong: () => resetWithQueue(wrongItems), restartScope };
}

/**
 * Full-screen vocabulary listening dictation overlay: press play, type heard word, instant or button grading.
 */
export function VocabListeningOverlay(props: VocabListeningOverlayProps) {
  const s = useListeningSession(props);
  const progress = s.queue.length > 0 ? ((s.done ? s.queue.length : s.index + 1) / s.queue.length) * 100 : 0;
  return (
    <div role="dialog" aria-modal="true" aria-label={`Nghe và gõ từ vựng Bài ${props.lessonId}`} className="fixed inset-0 z-[75] flex h-[100dvh] flex-col bg-[var(--ux-page)]">
      <header className="space-y-2 border-b border-[var(--ux-line)] bg-[var(--ux-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
          <button type="button" onClick={props.onClose} aria-label="Đóng luyện nghe" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="min-w-0 text-center">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ux-accent)]">{props.lessonId > 0 ? `Nghe & gõ từ · Bài ${props.lessonId}` : 'Nghe & gõ từ · Tổng hợp'}</p>
            <p className="tabular-nums text-xs font-extrabold">{s.done ? 'Tổng kết' : `Câu ${s.index + 1}/${s.queue.length}`}</p>
          </div>
          <button type="button" onClick={s.restartScope} aria-label="Xáo lại từ" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)]">
            <Shuffle className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mx-auto max-w-2xl"><ProgressBar percent={progress} /></div>
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-3 overflow-y-auto p-4 pb-8">
        <ListeningScopeChips totalCount={props.vocab.length} chunks={s.chunks} selectedChunk={s.selectedChunk} onSelect={s.selectScope} />
        {s.done ? (
          <ListeningSummaryCard correctCount={s.correctCount} totalCount={s.queue.length} wrongItems={s.wrongItems} onRetryWrong={s.retryWrong} onRestartAll={s.restartScope} onClose={props.onClose} />
        ) : s.current ? (
          <section className="apple-card space-y-3 rounded-3xl p-4 sm:p-5">
            <ListeningAudioPad speaking={s.speaking} supported={s.supported} hasJapaneseVoice={s.hasJapaneseVoice} showHint={s.showHint} meaningVi={s.current.meaningVi} onPlayNormal={() => s.speak(s.current.kana, 0.92)} onPlaySlow={() => s.speak(s.current.kana, 0.68)} onToggleHint={s.toggleHint} />
            {s.status === 'idle' ? (
              <ListeningInputForm input={s.input} romajiEnabled={props.romajiEnabled} onChange={s.handleInputChange} onSubmit={s.submitCheck} onReveal={s.revealAnswer} />
            ) : (
              <ListeningResultCard vocab={s.current} status={s.status} isLast={s.index + 1 >= s.queue.length} onPlayAgain={() => s.speak(s.current.kana, 0.92)} onRetryWord={s.retryWord} onNext={s.goNext} />
            )}
          </section>
        ) : null}
      </main>
    </div>
  );
}
