import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, List } from 'lucide-react';
import { ProgressBar } from '../../components/ProgressBar';
import {
  createStudySession,
  setSessionInput,
  toggleSessionKanji,
  type CreateSessionOptions
} from '../../core/session/session-machine';
import type { CardDirection, StudySessionState } from '../../types/session';
import { VocabListeningOverlay } from '../../components/VocabListeningOverlay';
import { FlashcardBack } from './FlashcardBack';
import { FlashcardFront, type FlashcardStudyMode } from './FlashcardFront';
import { QueueListSheet } from './QueueListSheet';
import { SessionCompleteCard } from './SessionCompleteCard';
import { useFlashcardController } from './useFlashcardController';

interface StudySessionScreenProps {
  readonly title: string;
  readonly options: CreateSessionOptions;
  readonly romajiEnabled: boolean;
  readonly autoPlayAudio: boolean;
  readonly strictnessLesson: boolean;
  readonly onToggleStrictness?: () => void;
  readonly onExit: () => void;
  readonly onCardGraded: (vocabId: string, isCorrect: boolean, direction: CardDirection) => void;
  readonly onLessonMistakeReset: (lessonId: number) => void;
  readonly onSessionCompleted: (state: StudySessionState) => void;
}

function SessionHeader({ title, current, total, resetCount, strictnessLesson, onToggleStrictness, onExit }: { title: string; current: number; total: number; resetCount: number; strictnessLesson: boolean; onToggleStrictness?: () => void; onExit: () => void }) {
  const badgeCls = `shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold transition active:scale-95 ${strictnessLesson ? 'bg-[var(--ux-danger)]/12 text-[var(--ux-danger)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={onExit} aria-label="Thoát phiên học" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface)]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
        <div className="min-w-0 text-center">
          <p className="truncate text-xs font-extrabold text-[var(--ux-ink)]">{title}</p>
          <p className="tabular-nums text-[11px] text-[var(--ux-ink-2)]">Thẻ {Math.min(current, total)}/{total}{resetCount > 0 ? ` • Đã làm lại ${resetCount} lần` : ''}</p>
        </div>
        {onToggleStrictness ? (
          <button type="button" onClick={onToggleStrictness} title="Bấm để đổi chế độ phạt khi sai" aria-label="Đổi chế độ sai" className={badgeCls}>
            {strictnessLesson ? 'Sai = cả bài ⇄' : 'Sai = học lại ⇄'}
          </button>
        ) : (
          <span className={badgeCls}>{strictnessLesson ? 'Sai = cả bài' : 'Sai = học lại'}</span>
        )}
      </div>
      <ProgressBar percent={total > 0 ? (current / total) * 100 : 100} />
    </div>
  );
}

function SessionModeTabs({ mode, onPick, onOpenListening }: { mode: FlashcardStudyMode; onPick: (m: FlashcardStudyMode) => void; onOpenListening: () => void }) {
  const modes: ReadonlyArray<readonly [FlashcardStudyMode, string]> = [['typing', 'Luyện gõ'], ['flip', 'Lật nhanh']];
  return (
    <div className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--ux-surface-3)] p-1">
      {modes.map(([id, label]) => <button key={id} type="button" onClick={() => onPick(id)} className={`min-h-9 rounded-lg text-xs font-bold transition ${mode === id ? 'bg-[var(--ux-surface)] text-[var(--ux-ink)] shadow-xs' : 'text-[var(--ux-ink-2)]'}`}>{label}</button>)}
      <button type="button" onClick={onOpenListening} className="min-h-9 rounded-lg text-xs font-bold text-[var(--ux-accent)] transition hover:bg-[var(--ux-surface)]">Nghe & gõ</button>
    </div>
  );
}

function SessionFooterNav({ currentIndex, total, onJump, onOpenList }: { currentIndex: number; total: number; onJump: (i: number) => void; onOpenList: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_1.3fr_1fr] gap-2">
      <button type="button" disabled={currentIndex === 0} onClick={() => onJump(currentIndex - 1)} className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold disabled:opacity-40"><ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" /> Trước</button>
      <button type="button" onClick={onOpenList} className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold"><List className="h-3.5 w-3.5" aria-hidden="true" /> Danh sách ({total})</button>
      <button type="button" disabled={currentIndex + 1 >= total} onClick={() => onJump(currentIndex + 1)} className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold disabled:opacity-40">Sau <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
    </div>
  );
}

function SessionCardBody({ c, props }: { c: ReturnType<typeof useFlashcardController>; props: StudySessionScreenProps }) {
  const { session, card } = c;
  if (session.status === 'completed') return <SessionCompleteCard totalCards={session.queue.length} resetCount={session.resetCount} onFinish={props.onExit} onRetryShuffle={() => c.setSession(createStudySession({ ...props.options, shuffle: true }))} />;
  if (!card) return null;
  if (session.status === 'prompting' && !c.flippedPeek) {
    return <FlashcardFront card={card} mode={c.mode} showKanji={session.showKanji} showHanViet={c.showHanViet} showHint={c.showHint} userInput={session.userInput} romajiEnabled={props.romajiEnabled} onToggleKanji={() => c.setSession((s) => toggleSessionKanji(s))} onToggleHanViet={c.toggleHanViet} onToggleHint={c.toggleHint} onChangeInput={(val) => c.setSession((s) => setSessionInput(s, val))} onSubmit={c.checkAnswer} onFlipReveal={() => c.setFlippedPeek(true)} />;
  }
  return <FlashcardBack card={card} grade={c.flippedPeek ? null : session.lastGrade} userInput={session.userInput} totalCards={session.queue.length} isLastCard={session.currentIndex + 1 >= session.queue.length} strictnessLesson={props.strictnessLesson} onContinueOrReset={c.advance} onMarkSelfGrade={c.markSelfGrade} />;
}

/**
 * Unified interactive flashcard session screen combining Typing & Quick-Flip modes.
 */
export function StudySessionScreen(props: StudySessionScreenProps) {
  const c = useFlashcardController(props);
  const [listeningOpen, setListeningOpen] = useState(false);
  const { session } = c;
  const currentNum = session.status === 'completed' ? session.queue.length : session.currentIndex + 1;
  const showingBack = c.flippedPeek || session.status === 'revealed-correct' || session.status === 'revealed-wrong';
  return (
    <div className="space-y-3">
      <SessionHeader title={props.title} current={currentNum} total={session.queue.length} resetCount={session.resetCount} strictnessLesson={props.strictnessLesson} onToggleStrictness={props.onToggleStrictness} onExit={props.onExit} />
      {session.status !== 'completed' && !showingBack && <SessionModeTabs mode={c.mode} onPick={(id) => { c.setMode(id); c.setFlippedPeek(false); }} onOpenListening={() => setListeningOpen(true)} />}
      <SessionCardBody c={c} props={props} />
      {session.status !== 'completed' && !showingBack && <SessionFooterNav currentIndex={session.currentIndex} total={session.queue.length} onJump={c.jumpTo} onOpenList={() => c.setListOpen(true)} />}
      <QueueListSheet open={c.listOpen} queue={session.queue} currentIndex={session.currentIndex} onJump={c.jumpTo} onClose={() => c.setListOpen(false)} />
      {listeningOpen && <VocabListeningOverlay lessonId={session.lessonId ?? 0} vocab={session.queue.map((item) => item.vocab)} romajiEnabled={props.romajiEnabled} autoPlayAudio={props.autoPlayAudio} onClose={() => setListeningOpen(false)} />}
    </div>
  );
}
