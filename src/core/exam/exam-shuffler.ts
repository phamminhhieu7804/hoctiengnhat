import { ALL_SENTENCES } from '../../data/sentences';
import type { ExamQuestion } from '../../types/exam';
import { shuffleArray } from '../session/shuffle';

const KANJI_CHAR_RE = /[\u4e00-\u9faf]/;

/**
 * Finds an in-scope Japanese sentence highlighting targetKanji as 【targetKanji】 for JLPT Mondai 1.
 */
export function findMaskedReadingSentence(
  targetKanji: string,
  targetKana: string,
  preferLessonId: number
): string | null {
  if (!targetKanji.trim() || !targetKana.trim()) return null;
  const ordered = [
    ...ALL_SENTENCES.filter((s) => s.lessonId === preferLessonId),
    ...ALL_SENTENCES.filter((s) => s.lessonId < preferLessonId)
  ];
  for (const s of ordered) {
    const idx = s.canonicalJa.indexOf(targetKanji);
    if (idx < 0 || !s.canonicalKana.includes(targetKana)) continue;
    const prev = idx > 0 ? s.canonicalJa[idx - 1] : '';
    const next =
      idx + targetKanji.length < s.canonicalJa.length
        ? s.canonicalJa[idx + targetKanji.length]
        : '';
    if (KANJI_CHAR_RE.test(prev) || KANJI_CHAR_RE.test(next)) continue;
    return `${s.canonicalJa.slice(0, idx)}【${targetKanji}】${s.canonicalJa.slice(idx + targetKanji.length)}`;
  }
  return null;
}

/**
 * Shuffles the 4 choice options of an exam question when they are not pre-numbered.
 */
export function shuffleQuestionOptions(q: ExamQuestion, rng: () => number): ExamQuestion {
  if (q.format !== 'choice' || !q.options || q.options.length < 2) return q;
  if (/^[1-4]\s/.test(q.options[0])) return q;
  return { ...q, options: shuffleArray(q.options, rng) };
}

/**
 * Shuffles questions inside each exam section plus their multiple-choice option order.
 */
export function shuffleSectionedQuestions(
  sections: readonly (readonly ExamQuestion[])[],
  rng: () => number
): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  for (const sec of sections) {
    const shuffled = shuffleArray(sec, rng).map((q) => shuffleQuestionOptions(q, rng));
    out.push(...shuffled);
  }
  return out;
}
