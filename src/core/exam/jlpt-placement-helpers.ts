import { N5_VERB_CONJUGATIONS, type VerbConjugationItem } from '../../data/conjugation';
import { getGrammarWorkbookByLesson } from '../../data/grammar/grammar-workbook';
import { ALL_KANJI_WORKBOOK_QUIZZES } from '../../data/kanji';
import type { ExamQuestion } from '../../types/exam';
import { VERB_FORM_LABELS, type VerbFormKey } from '../conjugation/conjugation-engine';
import { shuffleArray } from '../session/shuffle';

function pickRotated<T>(
  items: readonly T[],
  count: number,
  offset: number,
  rng: () => number
): T[] {
  if (items.length === 0 || count <= 0) return [];
  const rotated = items.map((_, i) => items[(i + offset) % items.length]);
  return shuffleArray(rotated, rng).slice(0, Math.min(count, rotated.length));
}

/**
 * Selects authentic grammar workbook exercises (Sách Bài tập ngữ pháp + SGK 問題) for one lesson.
 */
export function buildWorkbookQuestionsForLesson(
  lessonId: number,
  count: number,
  variant: number,
  rng: () => number
): ExamQuestion[] {
  const pool = getGrammarWorkbookByLesson(lessonId);
  const picked = pickRotated(pool, count, variant * 7, rng);
  return picked.map((item) => {
    const ans = item.options[item.correctIndex];
    return {
      id: `pl-wb-${item.id}`,
      sectionLabel: `BT Ngữ pháp • Bài ${lessonId}`,
      format: 'choice' as const,
      prompt: `${item.promptJa}\n(${item.promptVi})`,
      options: shuffleArray(item.options, rng),
      acceptedAnswers: [ans],
      canonicalDisplay: ans,
      explanationVi: item.explanationVi
    };
  });
}

/**
 * Selects authentic Kanji workbook exercises (Bài Tập Chữ Hán) scoped strictly to one lesson.
 */
export function buildKanjiWorkbookQuestionsForLesson(
  lessonId: number,
  count: number,
  variant: number,
  rng: () => number
): ExamQuestion[] {
  const pool = ALL_KANJI_WORKBOOK_QUIZZES.filter((q) => q.lessonIds?.includes(lessonId));
  const picked = pickRotated(pool, count, variant * 5, rng);
  return picked.map((q) => {
    const rawOpts = Array.from(new Set([q.answer, ...q.distractors])).slice(0, 4);
    const kindLabel = q.section === 'reading' ? 'Đọc Chữ Hán' : 'Viết Chữ Hán';
    const hint = q.readingHint ? ` (${q.readingHint})` : '';
    return {
      id: `pl${lessonId}-kw-${q.id}`,
      sectionLabel: `Bài Tập Chữ Hán • ${kindLabel}`,
      format: 'choice' as const,
      prompt: `${q.promptJa}${hint}`,
      options: shuffleArray(rawOpts, rng),
      acceptedAnswers: [q.answer],
      canonicalDisplay: q.answer,
      explanationVi: q.noteVi
    };
  });
}

function getAllowedVerbFormsForLesson(lessonId: number): readonly VerbFormKey[] {
  if (lessonId < 14) return [];
  if (lessonId < 17) return ['te'];
  if (lessonId === 17) return ['te', 'nai'];
  if (lessonId === 18) return ['te', 'nai', 'dict'];
  return ['te', 'nai', 'dict', 'ta'];
}

function buildOneVerbQuestion(
  verb: VerbConjugationItem,
  form: VerbFormKey,
  lessonId: number,
  rng: () => number
): ExamQuestion {
  const ans = verb[form];
  const candidateForms = (['masu', 'te', 'nai', 'dict', 'ta'] as const)
    .filter((f) => f !== form)
    .map((f) => verb[f])
    .filter((val) => val && val !== ans);
  const options = shuffleArray([ans, ...Array.from(new Set(candidateForms)).slice(0, 3)], rng);
  return {
    id: `pl-verb-${lessonId}-${verb.id}-${form}`,
    sectionLabel: `Động từ (Nhóm ${verb.group}) • Bài ${lessonId}`,
    format: 'choice',
    prompt: `Chuyển động từ 「${verb.masu}」 (${verb.meaningVi}) sang ${VERB_FORM_LABELS[form]}:`,
    options,
    acceptedAnswers: [ans],
    canonicalDisplay: `${verb.masu} → ${ans}`,
    explanationVi: `${verb.masu} (Nhóm ${verb.group}) chia sang ${VERB_FORM_LABELS[form]} là ${ans}.`
  };
}

/**
 * Generates level-appropriate verb conjugation drills strictly matching forms learned by lessonId (L14+).
 */
export function buildVerbFormQuestionsForLesson(
  lessonId: number,
  count: number,
  variant: number,
  rng: () => number
): ExamQuestion[] {
  const forms = getAllowedVerbFormsForLesson(lessonId);
  if (forms.length === 0) return [];
  const lessonVerbs = N5_VERB_CONJUGATIONS.filter((v) => v.lessonId === lessonId);
  const pool =
    lessonVerbs.length > 0
      ? lessonVerbs
      : N5_VERB_CONJUGATIONS.filter((v) => v.lessonId <= lessonId);
  const picked = pickRotated(pool, count, variant * 3, rng);
  return picked.map((v, idx) =>
    buildOneVerbQuestion(v, forms[(idx + variant) % forms.length], lessonId, rng)
  );
}
