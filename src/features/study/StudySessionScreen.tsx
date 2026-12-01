import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProgressBar } from '../../components/ProgressBar';
import {
  advanceOrResetSession,
  createStudySession,
  setSessionInput,
  submitSessionAnswer,
  toggleSessionKanji,
  type CreateSessionOptions
} from '../../core/session/session-machine';
import { useSpeech } from '../../hooks/useSpeech';
import type { CardDirection, StudySessionState } from '../../types/session';
import { FlashcardBack } from './FlashcardBack';
import { FlashcardFront } from './FlashcardFront';
import { SessionCompleteCard } from './SessionCompleteCard';

interface StudySessionScreenProps {
  readonly title: string;
  readonly options: CreateSessionOptions;
  readonly romajiEnabled: boolean;
  readonly autoPlayAudio: boolean;
  readonly strictnessLesson: boolean;
  readonly onExit: () => void;
  readonly onCardGraded: (vocabId: string, isCorrect: boolean, direction: CardDirection) => void;
  readonly onLessonMistakeReset: (lessonId: number) => void;
  readonly onSessionCompleted: (state: StudySessionState) => void;
}

function SessionHeader({
  title,
  current,
  total,
  resetCount,
  onExit
}: {
  title: string;
  current: number;
  total: number;
  resetCount: number;
  onExit: () => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          aria-label="Thoát phiên học"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="text-center">
          <p className="text-xs font-bold text-[var(--color-text-primary)]">{title}</p>
          <p className="font-mono-num text-[11px] text-[var(--color-text-secondary)]">
            Thẻ {Math.min(current, total)}/{total}
            {resetCount > 0 ? ` • Đã làm lại ${resetCount} lần` : ''}
          </p>
        </div>
        <span className="rounded-lg bg-[var(--color-danger-soft)] px-2 py-1 text-[10px] font-bold text-[var(--color-danger)]">
          Sai = Học lại
        </span>
      </div>
      <ProgressBar percent={total > 0 ? (current / total) * 100 : 100} />
    </div>
  );
}

function useFlashcardController(props: StudySessionScreenProps) {
  const [session, setSession] = useState<StudySessionState>(() =>
    createStudySession(props.options)
  );
  const { speak } = useSpeech();
  const card = session.queue[session.currentIndex];

  useEffect(() => {
    if (props.autoPlayAudio && session.status === 'prompting' && card?.direction === 'ja-to-vi') {
      speak(card.vocab.kana);
    }
  }, [props.autoPlayAudio, session.status, session.currentIndex, card, speak]);

  const checkAnswer = () => {
    const next = submitSessionAnswer(session, session.userInput, props.romajiEnabled);
    setSession(next);
    if (card && next.lastGrade) {
      props.onCardGraded(card.vocab.id, next.lastGrade.isCorrect, card.direction);
      if (!next.lastGrade.isCorrect && props.strictnessLesson && session.lessonId !== null) {
        props.onLessonMistakeReset(session.lessonId);
      }
    }
  };

  const advance = () => {
    const next = advanceOrResetSession(session);
    setSession(next);
    if (next.status === 'completed') props.onSessionCompleted(next);
  };

  return { session, setSession, card, checkAnswer, advance };
}

/**
 * Interactive flashcard session screen enforcing zero-mistake completion and SRS tracking.
 */
export function StudySessionScreen(props: StudySessionScreenProps) {
  const { session, setSession, card, checkAnswer, advance } = useFlashcardController(props);
  const currentNum =
    session.status === 'completed' ? session.queue.length : session.currentIndex + 1;

  return (
    <div className="space-y-4">
      <SessionHeader
        title={props.title}
        current={currentNum}
        total={session.queue.length}
        resetCount={session.resetCount}
        onExit={props.onExit}
      />
      {session.status === 'completed' && (
        <SessionCompleteCard
          totalCards={session.queue.length}
          resetCount={session.resetCount}
          onFinish={props.onExit}
          onRetryShuffle={() => setSession(createStudySession({ ...props.options, shuffle: true }))}
        />
      )}
      {session.status === 'prompting' && card && (
        <FlashcardFront
          card={card}
          showKanji={session.showKanji}
          userInput={session.userInput}
          romajiEnabled={props.romajiEnabled}
          onToggleKanji={() => setSession((s) => toggleSessionKanji(s))}
          onChangeInput={(val) => setSession((s) => setSessionInput(s, val))}
          onSubmit={checkAnswer}
        />
      )}
      {(session.status === 'revealed-correct' || session.status === 'revealed-wrong') &&
        card &&
        session.lastGrade && (
          <FlashcardBack
            card={card}
            grade={session.lastGrade}
            userInput={session.userInput}
            totalCards={session.queue.length}
            isLastCard={session.currentIndex + 1 >= session.queue.length}
            strictnessLesson={props.strictnessLesson}
            onContinueOrReset={advance}
          />
        )}
    </div>
  );
}
