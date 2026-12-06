import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChoiceOrVietnameseTyping } from '../src/components/ChoiceOrVietnameseTyping';
import { gradeExamQuestion } from '../src/core/exam/exam-grader';
import { buildVocabMeaningQuestion } from '../src/core/exam/jlpt-n5-generator';
import { buildLessonPlacementExam } from '../src/core/exam/jlpt-placement-builder';
import { formatJaWithKana } from '../src/core/grader/format-term';
import { ALL_VOCAB } from '../src/data/vocab';
import { ExamRunnerScreen } from '../src/features/practice/ExamRunnerScreen';
import type { ExamPaper } from '../src/types/exam';

describe('Kanji + Hiragana Non-Duplicate Formatting', () => {
  it('never renders duplicate Hiragana when Kanji is absent, and shows 1 Kanji + 1 Hira when present', () => {
    expect(formatJaWithKana(null, 'わたしたち')).toBe('わたしたち');
    expect(formatJaWithKana('わたしたち', 'わたしたち')).toBe('わたしたち');
    expect(formatJaWithKana('学生', 'がくせい')).toBe('学生 (がくせい)');

    const watashitachi = ALL_VOCAB.find((v) => v.kana === 'わたしたち')!;
    const qPureKana = buildVocabMeaningQuestion(watashitachi, ALL_VOCAB, 'q-pure', 0);
    expect(qPureKana.prompt).not.toContain('【わたしたち】 (わたしたち)');
    expect(qPureKana.prompt).toContain('【わたしたち】');

    const gakusei = ALL_VOCAB.find((v) => v.kanji === '学生')!;
    const qKanji = buildVocabMeaningQuestion(gakusei, ALL_VOCAB, 'q-kj', 1);
    expect(qKanji.prompt).toContain('【学生】 (がくせい)');
  });

  it('guarantees zero duplicate 【X】 (X) prompts in per-lesson placement exams', () => {
    for (const lid of [1, 14]) {
      const placement = buildLessonPlacementExam(lid, 16);
      for (const q of placement.questions) {
        const m = q.prompt.match(/【([^】]+)】\s*\(([^)]+)\)/);
        if (m) expect(m[1].trim()).not.toBe(m[2].trim());
      }
    }
  });
});

describe('Vietnamese Keyboard Typing + Toggle 4 Choices', () => {
  it('grades keyboard-typed Vietnamese answers while rejecting wrong options', () => {
    const watashitachi = ALL_VOCAB.find((v) => v.kana === 'わたしたち')!;
    const q = buildVocabMeaningQuestion(watashitachi, ALL_VOCAB, 'q-vi', 0);
    expect(gradeExamQuestion(q, { answer: 'chúng tôi' }).isCorrect).toBe(true);
    expect(gradeExamQuestion(q, { answer: 'chung toi' }).isCorrect).toBe(true);
    expect(gradeExamQuestion(q, { answer: 'toi' }).isCorrect).toBe(false);
  });

  it('defaults to keyboard input on ChoiceOrVietnameseTyping and toggles 4 choices on demand', () => {
    const onChoose = vi.fn();
    render(
      <ChoiceOrVietnameseTyping
        questionKey="q1"
        options={['tôi', 'chúng tôi', 'công ty', 'bác sĩ']}
        correctIndex={1}
        selected={null}
        onChooseIndex={onChoose}
      />
    );
    expect(screen.getByPlaceholderText(/Nhập nghĩa tiếng Việt bằng bàn phím/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'chúng tôi' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Bật 4 đáp án/i }));
    expect(screen.getByRole('button', { name: 'chúng tôi' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'chúng tôi' }));
    expect(onChoose).toHaveBeenCalledWith(1);
  });
});

describe('ExamRunnerScreen Vietnamese Keyboard Submission', () => {
  it('accepts typed Vietnamese submission in ExamRunnerScreen and lets user toggle 4 choices', () => {
    const q = buildVocabMeaningQuestion(
      ALL_VOCAB.find((v) => v.kana === 'わたしたち')!,
      ALL_VOCAB,
      'q-test',
      0
    );
    const paper: ExamPaper = {
      id: 'test-vi',
      lessonId: 1,
      category: 'lesson-vocab-kanji',
      title: 'Test Nhập Tiếng Việt',
      subtitle: 'Kiểm tra gõ phím',
      maxScore: 1,
      passScore: 1,
      timeLimitMinutes: 5,
      questions: [q]
    };
    const onSubmit = vi.fn();
    render(
      <ExamRunnerScreen
        paper={paper}
        romajiEnabled={true}
        onBack={vi.fn()}
        onSubmitAttempt={onSubmit}
      />
    );

    const input = screen.getByPlaceholderText(/Nhập nghĩa tiếng Việt bằng bàn phím/i);
    fireEvent.change(input, { target: { value: 'chung toi' } });
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài & Chấm điểm/i }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].score).toBe(1);
  });
});
