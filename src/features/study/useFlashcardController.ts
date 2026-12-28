import { useEffect, useState } from 'react';
import {
  advanceOrResetSession,
  createStudySession,
  submitSessionAnswer,
  type CreateSessionOptions
} from '../../core/session/session-machine';
import { useSpeech } from '../../hooks/useSpeech';
import type { CardDirection, StudySessionState } from '../../types/session';
import type { FlashcardStudyMode } from './FlashcardFront';

export interface FlashcardControllerArgs {
  readonly options: CreateSessionOptions;
  readonly romajiEnabled: boolean;
  readonly autoPlayAudio: boolean;
  readonly strictnessLesson: boolean;
  readonly onCardGraded: (vocabId: string, isCorrect: boolean, direction: CardDirection) => void;
  readonly onLessonMistakeReset: (lessonId: number) => void;
  readonly onSessionCompleted: (state: StudySessionState) => void;
}

function nextStateAfterSelfGrade(session: StudySessionState, isCorrect: boolean): StudySessionState {
  if (!isCorrect) {
    return { ...session, currentIndex: 0, resetCount: session.resetCount + 1, status: 'prompting', userInput: '', lastGrade: null };
  }
  const done = session.currentIndex + 1 >= session.queue.length;
  return done
    ? { ...session, status: 'completed', lastGrade: null, userInput: '' }
    : { ...session, currentIndex: session.currentIndex + 1, status: 'prompting', lastGrade: null, userInput: '' };
}

function useFlashcardUiFlags() {
  const [mode, setMode] = useState<FlashcardStudyMode>('typing');
  const [showHanViet, setShowHanViet] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [flippedPeek, setFlippedPeek] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const resetTransient = () => { setFlippedPeek(false); setShowHint(false); };
  return { mode, setMode, showHanViet, toggleHanViet: () => setShowHanViet((v) => !v), showHint, toggleHint: () => setShowHint((v) => !v), flippedPeek, setFlippedPeek, listOpen, setListOpen, resetTransient };
}

/**
 * State controller for StudySessionScreen supporting Typing and Quick-Flip modes.
 */
export function useFlashcardController(p: FlashcardControllerArgs) {
  const [session, setSession] = useState<StudySessionState>(() => createStudySession(p.options));
  const ui = useFlashcardUiFlags();
  const { speak } = useSpeech();
  const card = session.queue[session.currentIndex];
  useEffect(() => {
    if (p.autoPlayAudio && session.status === 'prompting' && card?.direction === 'ja-to-vi') speak(card.vocab.kana);
  }, [p.autoPlayAudio, session.status, session.currentIndex, card, speak]);
  const checkAnswer = () => {
    const next = submitSessionAnswer(session, session.userInput, p.romajiEnabled);
    setSession(next);
    if (!card || !next.lastGrade) return;
    p.onCardGraded(card.vocab.id, next.lastGrade.isCorrect, card.direction);
    if (!next.lastGrade.isCorrect && p.strictnessLesson && session.lessonId !== null) p.onLessonMistakeReset(session.lessonId);
  };
  const advance = () => {
    const next = advanceOrResetSession(session);
    setSession(next); ui.resetTransient();
    if (next.status === 'completed') p.onSessionCompleted(next);
  };
  const markSelfGrade = (isCorrect: boolean) => {
    if (!card) return;
    p.onCardGraded(card.vocab.id, isCorrect, card.direction);
    if (!isCorrect && p.strictnessLesson && session.lessonId !== null) p.onLessonMistakeReset(session.lessonId);
    const next = nextStateAfterSelfGrade(session, isCorrect);
    setSession(next); ui.resetTransient();
    if (next.status === 'completed') p.onSessionCompleted(next);
  };
  const jumpTo = (idx: number) => {
    ui.resetTransient();
    setSession((s) => ({ ...s, currentIndex: Math.max(0, Math.min(s.queue.length - 1, idx)), status: 'prompting', userInput: '', lastGrade: null }));
  };
  return { session, setSession, card, ...ui, checkAnswer, advance, markSelfGrade, jumpTo };
}
