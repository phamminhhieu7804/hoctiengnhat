import { GRAMMAR_BY_LESSON } from '../../data/grammar';
import { getReadingByLesson } from '../../data/reading';
import { ALL_VOCAB, VOCAB_BY_LESSON } from '../../data/vocab';
import type { GrammarPoint } from '../../types/curriculum';
import type { VocabItem } from '../../types/vocab';
import {
  buildKanjiReadQuestion,
  buildKanjiWriteQuestion,
  buildLessonTrapQuestions,
  buildReadingQuestion,
  buildStarSortQuestion
} from './jlpt-question-builders';

export type MixedQuestionKind =
  'grammar' | 'vocab' | 'kanji-read' | 'kanji-write' | 'star-sort' | 'reading' | 'trap';

export interface IndexedGrammarPoint {
  readonly lessonId: number;
  readonly lessonOrder: number;
  readonly globalOrder: number;
  readonly point: GrammarPoint;
}

export interface GrammarCheckpoint {
  readonly id: string;
  readonly number: number;
  readonly startOrder: number;
  readonly endOrder: number;
  readonly anchorLessonId: number;
  readonly anchorGrammarId: string;
  readonly items: readonly IndexedGrammarPoint[];
  readonly lessonIds: readonly number[];
}

export interface MixedExerciseQuestion {
  readonly id: string;
  readonly kind: MixedQuestionKind;
  readonly badge: string;
  readonly prompt: string;
  readonly subPrompt?: string;
  readonly audioText: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
  readonly sourceLessonId: number;
  readonly segments?: readonly string[];
  readonly starSlotIndex?: number;
  readonly passageParagraphs?: readonly string[];
}

function buildOrderedGrammar(): readonly IndexedGrammarPoint[] {
  const result: IndexedGrammarPoint[] = [];
  let globalOrder = 1;
  for (let lessonId = 1; lessonId <= 25; lessonId++) {
    const list = GRAMMAR_BY_LESSON[lessonId] ?? [];
    list.forEach((point, idx) => {
      result.push({ lessonId, lessonOrder: idx + 1, globalOrder, point });
      globalOrder += 1;
    });
  }
  return result;
}

export const ORDERED_GRAMMAR_POINTS: readonly IndexedGrammarPoint[] = buildOrderedGrammar();

function buildCheckpoints(all: readonly IndexedGrammarPoint[]): readonly GrammarCheckpoint[] {
  const checkpoints: GrammarCheckpoint[] = [];
  let cpNumber = 1;
  for (let i = 0; i < all.length; i += 5) {
    const rawSlice = all.slice(i, i + 5);
    const slice = rawSlice.length === 5 ? rawSlice : all.slice(Math.max(0, all.length - 5));
    const anchor = slice[slice.length - 1];
    checkpoints.push({
      id: `gp-cp-${cpNumber}`,
      number: cpNumber,
      startOrder: slice[0].globalOrder,
      endOrder: anchor.globalOrder,
      anchorLessonId: anchor.lessonId,
      anchorGrammarId: anchor.point.id,
      items: slice,
      lessonIds: [...new Set(slice.map((item) => item.lessonId))]
    });
    cpNumber += 1;
  }
  return checkpoints;
}

export const GRAMMAR_CHECKPOINTS: readonly GrammarCheckpoint[] =
  buildCheckpoints(ORDERED_GRAMMAR_POINTS);

export function getCheckpointsForLesson(lessonId: number): readonly GrammarCheckpoint[] {
  return GRAMMAR_CHECKPOINTS.filter((cp) => cp.anchorLessonId === lessonId);
}

function formatVocabLabel(v: VocabItem): string {
  return v.kanji ? `${v.kanji}（${v.kana}）` : v.kana;
}

function pickUniqueVocab(pool: readonly VocabItem[], count: number, seed: number): VocabItem[] {
  const picked: VocabItem[] = [];
  const used = new Set<string>();
  if (pool.length === 0) return picked;
  const stride = pool.length > 7 ? 7 : 3;
  let cursor = (seed * 5) % pool.length;
  for (let guard = 0; guard < pool.length * 3 && picked.length < count; guard++) {
    const item = pool[cursor % pool.length];
    if (!used.has(item.id)) {
      used.add(item.id);
      picked.push(item);
      cursor += stride;
    } else {
      cursor += 1;
    }
  }
  return picked;
}

function resolveGrammarAudio(point: GrammarPoint): string {
  const drill = point.drill;
  if (!drill) return point.examples[0]?.kana ?? point.examples[0]?.ja ?? point.pattern;
  const answer = drill.options[drill.correctIndex] ?? '';
  if (drill.promptJa.includes('（')) {
    return drill.promptJa.replace(/（[^）]*）/g, answer.split('（')[0].trim());
  }
  return point.examples[0]?.kana ?? point.examples[0]?.ja ?? point.pattern;
}

function buildGrammarQuestion(item: IndexedGrammarPoint): MixedExerciseQuestion {
  const { point, lessonId, globalOrder } = item;
  if (point.drill) {
    return {
      id: `q-gram-${point.id}`,
      kind: 'grammar',
      badge: `Ngữ pháp #${globalOrder} (Bài ${lessonId})`,
      prompt: point.drill.promptJa,
      subPrompt: point.drill.promptVi,
      audioText: resolveGrammarAudio(point),
      options: point.drill.options,
      correctIndex: point.drill.correctIndex,
      explanationVi: `${point.pattern} — ${point.drill.hintVi}`,
      sourceLessonId: lessonId
    };
  }
  const ex = point.examples[0];
  const siblings = (GRAMMAR_BY_LESSON[lessonId] ?? [])
    .filter((g) => g.id !== point.id)
    .slice(0, 3)
    .map((g) => g.pattern);
  return {
    id: `q-gram-${point.id}`,
    kind: 'grammar',
    badge: `Ngữ pháp #${globalOrder} (Bài ${lessonId})`,
    prompt: `Chọn mẫu ngữ pháp ứng với câu: "${ex?.vi ?? point.meaningVi}"`,
    subPrompt: ex?.ja,
    audioText: ex?.kana ?? ex?.ja ?? point.pattern,
    options: [point.pattern, ...siblings],
    correctIndex: 0,
    explanationVi: `${point.pattern}: ${point.explanationVi}`,
    sourceLessonId: lessonId
  };
}

function buildVocabQuestion(
  vocab: VocabItem,
  index: number,
  seed: number,
  pool: readonly VocabItem[]
): MixedExerciseQuestion {
  const jaToVi = (index + seed) % 2 === 0;
  const searchSpace = pool.length >= 8 ? pool : ALL_VOCAB;
  const distractors = pickUniqueVocab(
    searchSpace.filter((v) => v.id !== vocab.id && v.meaningVi !== vocab.meaningVi),
    3,
    seed + index + 1
  );
  const slot = (index * 3 + seed) % 4;
  const choices = [...distractors];
  choices.splice(slot, 0, vocab);
  return {
    id: `q-voc-${vocab.id}-${seed}`,
    kind: 'vocab',
    badge: `Từ vựng Bài ${vocab.lessonId}`,
    prompt: jaToVi
      ? `Từ vựng 「${formatVocabLabel(vocab)}」 nghĩa là gì?`
      : `Chọn từ tiếng Nhật đúng với nghĩa: "${vocab.meaningVi}"`,
    audioText: vocab.kana,
    options: choices.map((item) => (jaToVi ? item.meaningVi : formatVocabLabel(item))),
    correctIndex: slot,
    explanationVi: `${formatVocabLabel(vocab)}: ${vocab.meaningVi}${vocab.noteVi ? ` (${vocab.noteVi})` : ''}`,
    sourceLessonId: vocab.lessonId
  };
}

/**
 * Builds a 12-question JLPT N5 Mondai 1–6 mixed checkpoint (5 grammar, 3 vocab, Kanji Read, Kanji Write, ★ Sort, Reading).
 */
export function buildCheckpointExercise(
  checkpoint: GrammarCheckpoint,
  roundSeed: number = 0
): readonly MixedExerciseQuestion[] {
  const vocabPool = checkpoint.lessonIds.flatMap((lid) => VOCAB_BY_LESSON[lid] ?? []);
  const selectedVocab = pickUniqueVocab(vocabPool, 3, roundSeed);
  const mixed: MixedExerciseQuestion[] = checkpoint.items.map(buildGrammarQuestion);
  selectedVocab.forEach((v, idx) => mixed.push(buildVocabQuestion(v, idx, roundSeed, vocabPool)));
  mixed.push(buildKanjiReadQuestion(checkpoint.lessonIds, roundSeed));
  mixed.push(buildKanjiWriteQuestion(checkpoint.lessonIds, roundSeed));
  mixed.push(buildStarSortQuestion(checkpoint.lessonIds, roundSeed));
  mixed.push(buildReadingQuestion(checkpoint.anchorLessonId, roundSeed));
  return mixed;
}

export function getCheckpointVocabPreview(
  checkpoint: GrammarCheckpoint,
  roundSeed: number = 0
): readonly VocabItem[] {
  const vocabPool = checkpoint.lessonIds.flatMap((lid) => VOCAB_BY_LESSON[lid] ?? []);
  return pickUniqueVocab(vocabPool, 6, roundSeed);
}

/**
 * Returns dedicated JLPT trap & ★ star drills for a lesson.
 */
export function buildLessonTrapQuiz(lessonId: number): readonly MixedExerciseQuestion[] {
  return buildLessonTrapQuestions(lessonId);
}

/**
 * Builds the consolidated JLPT Lesson Pass Test combining Grammar, Vocab, Kanji, Traps/★, and Reading.
 */
export function buildLessonPassExam(
  lessonId: number,
  seed: number = 0
): readonly MixedExerciseQuestion[] {
  const vocabPool = VOCAB_BY_LESSON[lessonId] ?? [];
  const grammarQs = (GRAMMAR_BY_LESSON[lessonId] ?? []).slice(0, 4).map((point, idx) =>
    buildGrammarQuestion({
      lessonId,
      lessonOrder: idx + 1,
      globalOrder: idx + 1,
      point
    })
  );
  const vocabQs = pickUniqueVocab(vocabPool, 3, seed).map((v, i) =>
    buildVocabQuestion(v, i, seed, vocabPool)
  );
  const allTraps = buildLessonTrapQuestions(lessonId);
  const particleTrap = allTraps.find((q) => q.kind === 'trap');
  const starQ = buildStarSortQuestion([lessonId], seed);
  const reading = getReadingByLesson(lessonId);
  const readingQs = (reading?.questions ?? []).map((_, qIdx) =>
    buildReadingQuestion(lessonId, seed, qIdx)
  );
  return [
    ...grammarQs,
    ...vocabQs,
    buildKanjiReadQuestion([lessonId], seed),
    buildKanjiWriteQuestion([lessonId], seed),
    ...(particleTrap ? [particleTrap] : []),
    starQ,
    ...readingQs
  ];
}
