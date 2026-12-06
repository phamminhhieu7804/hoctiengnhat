export type ExamCategory =
  'lesson-grammar' | 'lesson-vocab-kanji' | 'mini-test-c1' | 'mock-jlpt-n5' | 'placement-jlpt';

export type QuestionFormat = 'choice' | 'fill' | 'kanji-reading';

export interface ExamQuestion {
  readonly id: string;
  readonly sectionLabel: string;
  readonly format: QuestionFormat;
  readonly prompt: string;
  readonly subPrompt?: string;
  readonly options?: readonly string[];
  readonly acceptedAnswers: readonly string[]; // Với trắc nghiệm là đáp án chữ cái hoặc nội dung; với tự luận là các biến thể hợp lệ
  readonly acceptedMeaningVi?: readonly string[]; // Cho câu hỏi phần Kanji yêu cầu viết Hiragana + Nghĩa
  readonly canonicalDisplay: string;
  readonly explanationVi: string;
  readonly trapTag?: string;
}

export interface ExamPaper {
  readonly id: string;
  readonly lessonId: number; // 1..25, 101 (Mini Test C1), 102 (Mock JLPT N5)
  readonly category: ExamCategory;
  readonly title: string;
  readonly subtitle: string;
  readonly maxScore: number;
  readonly passScore: number;
  readonly timeLimitMinutes: number;
  readonly proctored?: boolean;
  readonly targetUnlockLesson?: number;
  readonly placementSourceLesson?: number;
  readonly placementGoalLesson?: number;
  readonly placementVariant?: number;
  readonly mockMixSeed?: number;
  readonly questions: readonly ExamQuestion[];
}

export interface QuestionResult {
  readonly questionId: string;
  readonly userAnswer: string;
  readonly userMeaning?: string;
  readonly isCorrect: boolean;
  readonly canonicalDisplay: string;
  readonly explanationVi: string;
}

export interface ExamAttempt {
  readonly id: string;
  readonly examId: string;
  readonly lessonId: number;
  readonly category: ExamCategory;
  readonly score: number;
  readonly maxScore: number;
  readonly passed: boolean;
  readonly durationSeconds: number;
  readonly completedAt: number;
  readonly results: readonly QuestionResult[];
}

export interface MistakeRecord {
  readonly id: string;
  readonly examId: string;
  readonly lessonId: number;
  readonly questionId: string;
  readonly prompt: string;
  readonly userAnswer: string;
  readonly correctAnswer: string;
  readonly explanationVi: string;
  readonly trapTag?: string;
  readonly createdAt: number;
  readonly resolved: boolean;
}
