import { getGrammarWorkbookByLesson } from '../../data/grammar/grammar-workbook';
import { ALL_TRAP_DRILLS, getTrapDrillsByLesson } from '../../data/grammar/trap-drills';
import { getBookQuizByLesson } from '../../data/kanji';
import { getReadingByLesson } from '../../data/reading';
import { VOCAB_BY_LESSON } from '../../data/vocab';
import {
  ORDERED_GRAMMAR_POINTS,
  buildGrammarQuestion,
  buildVocabQuestion,
  pickUniqueVocab,
  type IndexedGrammarPoint,
  type MixedExerciseQuestion
} from './grammar-practice-engine';
import {
  buildKanjiReadQuestion,
  buildKanjiWriteQuestion,
  buildReadingQuestion,
  buildStarSortQuestion,
  trapDrillToQuestion
} from './jlpt-question-builders';

export const PASS_EXAM_SET_COUNT = 5;
export const PASS_SCORE_RATIO = 0.95;

export interface LessonPassExamSet {
  readonly setIndex: number;
  readonly label: string;
  readonly lessonId: number;
  readonly passThreshold: number;
  readonly questions: readonly MixedExerciseQuestion[];
}

/**
 * Computes strict > 95% passing score threshold (e.g. 24/25 = 96% > 95%).
 */
export function computeStrictPassThreshold(total: number): number {
  if (total <= 0) return 0;
  return Math.min(total, Math.floor(total * PASS_SCORE_RATIO) + 1);
}

function pickSpreadItems<T>(
  primary: readonly T[],
  cumulative: readonly T[],
  primaryCount: number,
  totalCount: number,
  setIndex: number
): T[] {
  const out: T[] = [];
  for (let i = 0; i < primaryCount && primary.length > 0; i++) {
    out.push(primary[(setIndex * 2 + i) % primary.length]);
  }
  const cumCount = totalCount - out.length;
  const stride = cumulative.length > 5 ? 5 : 2;
  for (let i = 0; i < cumCount && cumulative.length > 0; i++) {
    out.push(cumulative[(setIndex * 7 + i * stride) % cumulative.length]);
  }
  return out;
}

function collectTrapSet(lessonId: number, setIndex: number): MixedExerciseQuestion[] {
  const scopeTraps = ALL_TRAP_DRILLS.filter((d) => d.lessonId <= lessonId && d.kind === 'trap').map(
    trapDrillToQuestion
  );
  const localTraps = getTrapDrillsByLesson(lessonId)
    .filter((d) => d.kind === 'trap')
    .map(trapDrillToQuestion);
  const scopeLessons = Array.from({ length: lessonId }, (_, i) => i + 1);
  const traps = pickSpreadItems(localTraps, scopeTraps, 1, 2, setIndex);
  const starLocal = buildStarSortQuestion([lessonId], setIndex);
  const starCum = buildStarSortQuestion(scopeLessons, setIndex * 3 + 1);
  return [...traps, starLocal, starCum];
}

function toKanjiWorkbookMixed(
  targetLid: number,
  setIndex: number,
  slotIdx: number
): MixedExerciseQuestion | null {
  const kwPool = getBookQuizByLesson(targetLid);
  if (kwPool.length === 0) return null;
  const q = kwPool[(setIndex * 7 + slotIdx * 3) % kwPool.length];
  const baseOpts = Array.from(new Set([q.answer, ...q.distractors])).slice(0, 4);
  const rot = (setIndex + slotIdx + targetLid) % baseOpts.length;
  const opts = baseOpts.map((_, idx) => baseOpts[(idx + rot) % baseOpts.length]);
  return {
    id: `pass-kw-${targetLid}-${setIndex}-${slotIdx}-${q.id}`,
    kind: q.section === 'reading' ? 'kanji-read' : 'kanji-write',
    badge: `BT Chữ Hán • Bài ${targetLid}`,
    prompt: q.promptJa,
    subPrompt: q.readingHint,
    audioText: q.section === 'reading' ? q.answer : q.promptJa.replace(/[【】\u3000]/g, ''),
    options: opts,
    correctIndex: Math.max(0, opts.indexOf(q.answer)),
    explanationVi: q.noteVi,
    sourceLessonId: targetLid
  };
}

function collectKanjiSet(lessonId: number, setIndex: number): MixedExerciseQuestion[] {
  const scopeLessons = Array.from({ length: lessonId }, (_, i) => i + 1);
  const out: MixedExerciseQuestion[] = [
    buildKanjiReadQuestion([lessonId], setIndex + 1),
    buildKanjiWriteQuestion([lessonId], setIndex + 2)
  ];
  for (let k = 0; k < 2; k++) {
    const pickLid = scopeLessons[(setIndex * 3 + k * 5 + 2) % scopeLessons.length];
    out.push(
      k % 2 === 0
        ? buildKanjiReadQuestion([pickLid], setIndex * 11 + k + 3)
        : buildKanjiWriteQuestion([pickLid], setIndex * 13 + k + 5)
    );
  }
  const earlierLid = lessonId > 1 ? ((setIndex * 5 + 3) % (lessonId - 1)) + 1 : 1;
  const k1 = toKanjiWorkbookMixed(lessonId, setIndex, 0);
  const k2 = toKanjiWorkbookMixed(earlierLid, setIndex, 1);
  if (k1) out.push(k1);
  if (k2) out.push(k2);
  return out;
}

function collectWorkbookGrammarQuestions(
  lessonId: number,
  setIndex: number
): MixedExerciseQuestion[] {
  const earlierLid = lessonId > 1 ? ((setIndex * 4 + 2) % (lessonId - 1)) + 1 : 1;
  const targets = [lessonId, earlierLid];
  const out: MixedExerciseQuestion[] = [];
  targets.forEach((lid, i) => {
    const wbPool = getGrammarWorkbookByLesson(lid);
    if (wbPool.length === 0) return;
    const item = wbPool[(setIndex * 5 + i * 11) % wbPool.length];
    out.push({
      id: `pass-wb-${lid}-${setIndex}-${i}-${item.id}`,
      kind: 'grammar',
      badge: `Sách BT Ngữ pháp • Bài ${lid}`,
      prompt: item.promptJa,
      subPrompt: item.promptVi,
      audioText: item.promptJa.replace(/（[^）]*）|［[^］]*］/g, ' '),
      options: item.options,
      correctIndex: item.correctIndex,
      explanationVi: item.explanationVi,
      sourceLessonId: lid
    });
  });
  return out;
}

function collectReadingSet(lessonId: number, setIndex: number): MixedExerciseQuestion[] {
  const readingLocal = getReadingByLesson(lessonId);
  const q1 = buildReadingQuestion(
    lessonId,
    setIndex,
    readingLocal ? setIndex % readingLocal.questions.length : 0
  );
  const earlierLesson = lessonId > 1 ? ((setIndex * 3 + 1) % (lessonId - 1)) + 1 : 1;
  const q2 = buildReadingQuestion(earlierLesson, setIndex + 1, (setIndex + 1) % 2);
  return [q1, q2];
}

function buildOneCumulativeSet(lessonId: number, setIndex: number): LessonPassExamSet {
  const scopeLessons = Array.from({ length: lessonId }, (_, i) => i + 1);
  const localGrammar = ORDERED_GRAMMAR_POINTS.filter((g) => g.lessonId === lessonId);
  const cumGrammar = ORDERED_GRAMMAR_POINTS.filter((g) => g.lessonId <= lessonId);
  const pickedGrammar: IndexedGrammarPoint[] = pickSpreadItems(
    localGrammar,
    cumGrammar,
    3,
    5,
    setIndex
  );

  const localVocab = VOCAB_BY_LESSON[lessonId] ?? [];
  const cumVocab = scopeLessons.flatMap((id) => VOCAB_BY_LESSON[id] ?? []);
  const pickedVocab = [
    ...pickUniqueVocab(localVocab, 3, setIndex * 5 + 1),
    ...pickUniqueVocab(cumVocab, 3, setIndex * 11 + 3)
  ];

  const rawQuestions: MixedExerciseQuestion[] = [
    ...pickedGrammar.map((g, idx) => ({
      ...buildGrammarQuestion(g),
      id: `pass-s${setIndex}-g-${idx}-${g.point.id}`
    })),
    ...collectWorkbookGrammarQuestions(lessonId, setIndex),
    ...pickedVocab.map((v, idx) => buildVocabQuestion(v, idx, setIndex * 7 + idx + 1, cumVocab)),
    ...collectKanjiSet(lessonId, setIndex),
    ...collectTrapSet(lessonId, setIndex),
    ...collectReadingSet(lessonId, setIndex)
  ];

  const questions = rawQuestions.map((q, idx) => ({
    ...q,
    id: `pass-l${lessonId}-s${setIndex}-q${idx + 1}-${q.id}`
  }));

  return {
    setIndex,
    label: `Bộ đề #${setIndex + 1}`,
    lessonId,
    passThreshold: computeStrictPassThreshold(questions.length),
    questions
  };
}

/**
 * Generates 5 distinct cumulative JLPT exam sets covering Lessons 1..N with >95% pass requirement.
 */
export function buildLessonPassExamSets(lessonId: number): readonly LessonPassExamSet[] {
  return Array.from({ length: PASS_EXAM_SET_COUNT }, (_, setIndex) =>
    buildOneCumulativeSet(lessonId, setIndex)
  );
}

/**
 * Compatibility helper returning one cumulative pass exam set (default setIndex = 0..4).
 */
export function buildLessonPassExam(
  lessonId: number,
  setIndex: number = 0
): readonly MixedExerciseQuestion[] {
  return buildOneCumulativeSet(lessonId, setIndex % PASS_EXAM_SET_COUNT).questions;
}
