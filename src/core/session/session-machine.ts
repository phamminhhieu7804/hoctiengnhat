import type {
  CardDirection,
  SessionCard,
  SessionMode,
  StudySessionState
} from '../../types/session';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { gradeJapaneseVocab } from '../grader/grade-japanese';
import { gradeVietnameseMeaning } from '../grader/grade-meaning';
import { shuffleArray } from './shuffle';

export interface CreateSessionOptions {
  readonly lessonId: number | null;
  readonly chunkIndex: number | null;
  readonly mode: SessionMode;
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly items: readonly VocabItem[];
  readonly rng?: () => number;
}

function resolveCardDirection(
  setting: StudyDirection,
  index: number,
  rng: () => number
): CardDirection {
  if (setting === 'ja-to-vi') return 'ja-to-vi';
  if (setting === 'vi-to-ja') return 'vi-to-ja';
  return (index + (rng() >= 0.5 ? 1 : 0)) % 2 === 0 ? 'ja-to-vi' : 'vi-to-ja';
}

function buildQueue(
  items: readonly VocabItem[],
  direction: StudyDirection,
  shuffle: boolean,
  rng: () => number
): SessionCard[] {
  const ordered = shuffle ? shuffleArray(items, rng) : [...items];
  return ordered.map((vocab, idx) => ({
    vocab,
    direction: resolveCardDirection(direction, idx, rng)
  }));
}

/**
 * Creates a fresh Flashcard study session ready at card 0.
 */
export function createStudySession(options: CreateSessionOptions): StudySessionState {
  const rng = options.rng ?? Math.random;
  const queue = buildQueue(options.items, options.direction, options.shuffle, rng);
  return {
    lessonId: options.lessonId,
    chunkIndex: options.chunkIndex,
    mode: options.mode,
    directionSetting: options.direction,
    shuffle: options.shuffle,
    showKanji: options.showKanji,
    originalItems: [...options.items],
    queue,
    currentIndex: 0,
    status: queue.length === 0 ? 'completed' : 'prompting',
    userInput: '',
    lastGrade: null,
    resetCount: 0,
    wrongVocabIds: []
  };
}

/**
 * Toggles Kanji visibility on the front face of the current flashcard session.
 */
export function toggleSessionKanji(state: StudySessionState): StudySessionState {
  return { ...state, showKanji: !state.showKanji };
}

/**
 * Updates the controlled text input in the active session.
 */
export function setSessionInput(state: StudySessionState, userInput: string): StudySessionState {
  if (state.status !== 'prompting') return state;
  return { ...state, userInput };
}

/**
 * Grades the current card answer and reveals the back face (Hiragana + meaning).
 */
export function submitSessionAnswer(
  state: StudySessionState,
  rawInput: string,
  useRomaji = false
): StudySessionState {
  if (state.status !== 'prompting') return state;
  const card = state.queue[state.currentIndex];
  if (!card) return state;

  const grade =
    card.direction === 'ja-to-vi'
      ? gradeVietnameseMeaning(rawInput, card.vocab)
      : gradeJapaneseVocab(rawInput, card.vocab, useRomaji);

  const wrongIds =
    grade.isCorrect || state.wrongVocabIds.includes(card.vocab.id)
      ? state.wrongVocabIds
      : [...state.wrongVocabIds, card.vocab.id];

  return {
    ...state,
    userInput: rawInput,
    lastGrade: grade,
    status: grade.isCorrect ? 'revealed-correct' : 'revealed-wrong',
    wrongVocabIds: wrongIds
  };
}

/**
 * Advances to the next card when correct, or resets the entire session back to card 0 on mistake.
 */
export function advanceOrResetSession(
  state: StudySessionState,
  rng: () => number = Math.random
): StudySessionState {
  if (state.status === 'revealed-wrong') {
    const rebuilt = buildQueue(state.originalItems, state.directionSetting, state.shuffle, rng);
    return {
      ...state,
      queue: rebuilt,
      currentIndex: 0,
      status: rebuilt.length === 0 ? 'completed' : 'prompting',
      userInput: '',
      lastGrade: null,
      resetCount: state.resetCount + 1
    };
  }

  if (state.status === 'revealed-correct') {
    const nextIndex = state.currentIndex + 1;
    const isFinished = nextIndex >= state.queue.length;
    return {
      ...state,
      currentIndex: isFinished ? state.currentIndex : nextIndex,
      status: isFinished ? 'completed' : 'prompting',
      userInput: '',
      lastGrade: null
    };
  }

  return state;
}
