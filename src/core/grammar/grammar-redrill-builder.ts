import { createSeededRng, shuffleArray } from '../session/shuffle';
import type { GrammarPoint } from '../../types/curriculum';

export interface GrammarRedrillQuestion {
  readonly id: string;
  readonly promptJa: string;
  readonly promptVi: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
}

function buildPatternMeaningQuestion(
  gp: GrammarPoint,
  siblings: readonly GrammarPoint[],
  rng: () => number
): GrammarRedrillQuestion {
  const pool = siblings.filter((s) => s.id !== gp.id).map((s) => s.meaningVi);
  const distractors = shuffleArray(pool, rng).slice(0, 3);
  const options = shuffleArray([gp.meaningVi, ...distractors], rng);
  return {
    id: `${gp.id}-m`,
    promptJa: `Mẫu 「${gp.pattern}」 có nghĩa nào đúng nhất?`,
    promptVi: 'Nhớ nhanh ý nghĩa cốt lõi của mẫu ngữ pháp.',
    options,
    correctIndex: options.indexOf(gp.meaningVi),
    explanationVi: `${gp.pattern} = ${gp.meaningVi}.`
  };
}

function buildExampleMatchQuestion(
  gp: GrammarPoint,
  siblings: readonly GrammarPoint[],
  exIdx: number,
  rng: () => number
): GrammarRedrillQuestion | null {
  const ex = gp.examples[exIdx];
  if (!ex) return null;
  const siblingExs = siblings
    .filter((s) => s.id !== gp.id)
    .flatMap((s) => s.examples.map((e) => e.vi));
  const distractors = shuffleArray(siblingExs, rng).slice(0, 3);
  if (distractors.length < 2) return null;
  const options = shuffleArray([ex.vi, ...distractors], rng);
  return {
    id: `${gp.id}-ex-${exIdx}`,
    promptJa: ex.ja,
    promptVi: 'Chọn nghĩa tiếng Việt đúng cho câu ví dụ này.',
    options,
    correctIndex: options.indexOf(ex.vi),
    explanationVi: `${ex.ja}${ex.kana ? ` (${ex.kana})` : ''} = ${ex.vi}.`
  };
}

function buildPatternPickQuestion(
  gp: GrammarPoint,
  siblings: readonly GrammarPoint[],
  rng: () => number
): GrammarRedrillQuestion | null {
  const ex = gp.examples[gp.examples.length - 1];
  if (!ex || siblings.length < 2) return null;
  const distractors = shuffleArray(
    siblings.filter((s) => s.id !== gp.id).map((s) => s.pattern),
    rng
  ).slice(0, 3);
  const options = shuffleArray([gp.pattern, ...distractors], rng);
  return {
    id: `${gp.id}-pick`,
    promptJa: `Câu 「${ex.ja}」 áp dụng mẫu nào?`,
    promptVi: ex.vi,
    options,
    correctIndex: options.indexOf(gp.pattern),
    explanationVi: `Câu này sử dụng mẫu ${gp.pattern} (${gp.meaningVi}).`
  };
}

/**
 * Generates a shuffled focused re-drill set (up to 4 questions) for a single grammar pattern.
 */
export function buildGrammarRedrillQuestions(
  gp: GrammarPoint,
  lessonGrammarPoints: readonly GrammarPoint[],
  roundSeed: number = 0
): GrammarRedrillQuestion[] {
  const rng = createSeededRng(
    gp.id.split('').reduce((acc, c) => acc * 31 + c.charCodeAt(0), 7) + (roundSeed + 1) * 997
  );
  const questions: GrammarRedrillQuestion[] = [];
  if (gp.drill) {
    const opts = shuffleArray(gp.drill.options, rng);
    const correctVal = gp.drill.options[gp.drill.correctIndex];
    questions.push({
      id: `${gp.id}-drill`,
      promptJa: gp.drill.promptJa,
      promptVi: gp.drill.promptVi,
      options: opts,
      correctIndex: opts.indexOf(correctVal),
      explanationVi: gp.drill.hintVi
    });
  }
  const exQ = buildExampleMatchQuestion(gp, lessonGrammarPoints, 0, rng);
  if (exQ) questions.push(exQ);
  if (lessonGrammarPoints.length >= 2) {
    questions.push(buildPatternMeaningQuestion(gp, lessonGrammarPoints, rng));
  }
  const pickQ = buildPatternPickQuestion(gp, lessonGrammarPoints, rng);
  if (pickQ) questions.push(pickQ);
  return questions;
}
