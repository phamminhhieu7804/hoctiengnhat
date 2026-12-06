import type {
  ExamAttempt,
  ExamPaper,
  ExamQuestion,
  MistakeRecord,
  QuestionResult
} from '../../types/exam';
import { katakanaToHiragana, normalizeJapanese, normalizeVietnamese } from '../grader/normalize';
import { isVietnameseAnswerOptions, matchVietnameseAnswerInput } from './vietnamese-answer';

export interface SubmittedAnswerInput {
  readonly answer: string;
  readonly meaningVi?: string;
}

function isJapaneseMatch(userText: string, accepted: readonly string[]): boolean {
  const normUser = katakanaToHiragana(normalizeJapanese(userText));
  if (!normUser) return false;
  return accepted.some((ans) => {
    const normTarget = katakanaToHiragana(normalizeJapanese(ans));
    return normUser === normTarget;
  });
}

function isVietnameseMatch(userText: string, acceptedMeanings: readonly string[]): boolean {
  const normUser = normalizeVietnamese(userText);
  if (!normUser) return false;
  return acceptedMeanings.some((m) => {
    const normTarget = normalizeVietnamese(m);
    return (
      normUser === normTarget || normUser.includes(normTarget) || normTarget.includes(normUser)
    );
  });
}

function isChoiceCorrect(q: ExamQuestion, ans: string): boolean {
  if (!ans) return false;
  if (q.acceptedAnswers.some((a) => a.trim() === ans)) return true;
  if (q.options?.some((o) => o.trim() === ans)) return false;
  if (!isVietnameseAnswerOptions(q.options)) return false;
  return matchVietnameseAnswerInput(ans, [...q.acceptedAnswers, ...(q.acceptedMeaningVi ?? [])]);
}

/**
 * Evaluates a single exam question across choice, Japanese fill, and dual Kanji reading/meaning formats.
 */
export function gradeExamQuestion(
  q: ExamQuestion,
  submission: SubmittedAnswerInput
): QuestionResult {
  const ans = (submission.answer ?? '').trim();
  const meaning = (submission.meaningVi ?? '').trim();

  let isCorrect = false;
  if (q.format === 'choice') {
    isCorrect = isChoiceCorrect(q, ans);
  } else if (q.format === 'fill') {
    isCorrect = isJapaneseMatch(ans, q.acceptedAnswers);
  } else {
    const kanaOk = isJapaneseMatch(ans, q.acceptedAnswers);
    const meaningRequired = q.acceptedMeaningVi ?? [];
    const meaningOk = meaningRequired.length === 0 || isVietnameseMatch(meaning, meaningRequired);
    isCorrect = kanaOk && meaningOk;
  }

  return {
    questionId: q.id,
    userAnswer: q.format === 'kanji-reading' ? `${ans} / ${meaning}`.trim() : ans,
    userMeaning: meaning || undefined,
    isCorrect,
    canonicalDisplay: q.canonicalDisplay,
    explanationVi: q.explanationVi
  };
}

/**
 * Grades an entire ExamPaper, returning both the ExamAttempt summary and any MistakeRecords for the notebook.
 */
export function gradeExamPaper(
  paper: ExamPaper,
  answers: Readonly<Record<string, SubmittedAnswerInput>>,
  durationSeconds: number,
  now: number = Date.now()
): { attempt: ExamAttempt; mistakes: MistakeRecord[] } {
  const results: QuestionResult[] = [];
  const mistakes: MistakeRecord[] = [];
  let score = 0;

  for (const q of paper.questions) {
    const res = gradeExamQuestion(q, answers[q.id] ?? { answer: '', meaningVi: '' });
    results.push(res);
    if (res.isCorrect) {
      score++;
    } else {
      mistakes.push({
        id: `err-${paper.id}-${q.id}-${now}`,
        examId: paper.id,
        lessonId: paper.lessonId,
        questionId: q.id,
        prompt: q.prompt,
        userAnswer: res.userAnswer || '(Bỏ trống)',
        correctAnswer: q.canonicalDisplay,
        explanationVi: q.explanationVi,
        trapTag: q.trapTag,
        createdAt: now,
        resolved: false
      });
    }
  }

  const attempt: ExamAttempt = {
    id: `attempt-${paper.id}-${now}`,
    examId: paper.id,
    lessonId: paper.lessonId,
    category: paper.category,
    score,
    maxScore: paper.maxScore,
    passed: score >= paper.passScore,
    durationSeconds,
    completedAt: now,
    results
  };

  return { attempt, mistakes };
}
