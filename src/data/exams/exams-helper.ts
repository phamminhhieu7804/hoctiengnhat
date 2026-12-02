import type { ExamPaper, ExamQuestion } from '../../types/exam';

/**
 * Compact factory for multiple-choice questions.
 */
export function ch(
  id: string,
  sectionLabel: string,
  prompt: string,
  options: readonly [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3,
  explanationVi: string,
  trapTag?: string
): ExamQuestion {
  return {
    id,
    sectionLabel,
    format: 'choice',
    prompt,
    options,
    acceptedAnswers: [options[correctIdx]],
    canonicalDisplay: options[correctIdx],
    explanationVi,
    trapTag
  };
}

/**
 * Compact factory for fill-in-the-blank / conjugation / Japanese typing questions.
 */
export function fl(
  id: string,
  sectionLabel: string,
  prompt: string,
  acceptedAnswers: readonly string[],
  explanationVi: string,
  subPrompt?: string,
  trapTag?: string
): ExamQuestion {
  return {
    id,
    sectionLabel,
    format: 'fill',
    prompt,
    subPrompt,
    acceptedAnswers,
    canonicalDisplay: acceptedAnswers[0],
    explanationVi,
    trapTag
  };
}

/**
 * Compact factory for Kanji reading + Vietnamese meaning questions.
 */
export function kj(
  id: string,
  sectionLabel: string,
  kanjiWord: string,
  kanaAnswers: readonly string[],
  meaningAnswers: readonly string[],
  explanationVi: string,
  trapTag?: string
): ExamQuestion {
  return {
    id,
    sectionLabel,
    format: 'kanji-reading',
    prompt: `Đọc Hiragana và ghi nghĩa từ: ${kanjiWord}`,
    acceptedAnswers: kanaAnswers,
    acceptedMeaningVi: meaningAnswers,
    canonicalDisplay: `${kanaAnswers[0]} (${meaningAnswers[0]})`,
    explanationVi,
    trapTag
  };
}

/**
 * Builds the 2 standard tests per Minna lesson (Test X.1 Grammar & Test X.2 Vocab/Kanji).
 */
export function buildLessonExamPair(
  lessonId: number,
  topicVi: string,
  grammarQuestions: readonly ExamQuestion[],
  vocabQuestions: readonly ExamQuestion[]
): readonly [ExamPaper, ExamPaper] {
  return [
    {
      id: `exam-${lessonId}-1`,
      lessonId,
      category: 'lesson-grammar',
      title: `Đề ${lessonId}.1 — Ngữ pháp & Mẫu câu`,
      subtitle: topicVi,
      maxScore: grammarQuestions.length,
      passScore: Math.ceil(grammarQuestions.length * 0.8),
      timeLimitMinutes: 12,
      questions: grammarQuestions
    },
    {
      id: `exam-${lessonId}-2`,
      lessonId,
      category: 'lesson-vocab-kanji',
      title: `Đề ${lessonId}.2 — Từ vựng, Kanji & Sửa lỗi`,
      subtitle: topicVi,
      maxScore: vocabQuestions.length,
      passScore: Math.ceil(vocabQuestions.length * 0.8),
      timeLimitMinutes: 12,
      questions: vocabQuestions
    }
  ];
}
