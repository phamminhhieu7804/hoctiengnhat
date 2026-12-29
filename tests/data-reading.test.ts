import { describe, expect, it } from 'vitest';
import { GWB_REVIEW_100_EXAM } from '../src/data/exams/gwb-review-100';
import { ALL_KANJI_WORKBOOK_QUIZZES, getBookQuizByLesson } from '../src/data/kanji';
import {
  ALL_READINGS,
  PLUS_ALPHA_READINGS,
  getPlusAlphaByLesson,
  getReadingByLesson
} from '../src/data/reading';

const PLUS_ALPHA_LESSONS = [11, 12, 14, 15, 18, 20, 21, 22, 24, 25] as const;

describe('25 N5 Lesson Reading Passages (25 Bài đọc hiểu sơ cấp & SGK)', () => {
  it('provides exactly 25 reading passages covering Lessons 1 to 25', () => {
    expect(ALL_READINGS).toHaveLength(25);
    for (let lessonId = 1; lessonId <= 25; lessonId++) {
      const passage = getReadingByLesson(lessonId);
      expect(passage).toBeDefined();
      expect(passage?.lessonId).toBe(lessonId);
    }
  });

  it('gives every passage Ja/Kana paragraphs, >= 2 glossary items, and >= 2 JLPT questions', () => {
    for (const passage of [...ALL_READINGS, ...PLUS_ALPHA_READINGS]) {
      expect(passage.titleJa.trim().length).toBeGreaterThan(0);
      expect(passage.titleVi.trim().length).toBeGreaterThan(0);
      expect(passage.paragraphsJa.length).toBeGreaterThanOrEqual(2);
      expect(passage.paragraphsKana.length).toBe(passage.paragraphsJa.length);
      expect(passage.glossary.length).toBeGreaterThanOrEqual(2);
      expect(passage.questions.length).toBeGreaterThanOrEqual(2);
      for (const q of passage.questions) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanationVi.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('provides all 10 Plus Alpha extension passages matching the textbook list', () => {
    expect(PLUS_ALPHA_READINGS).toHaveLength(10);
    for (const lessonId of PLUS_ALPHA_LESSONS) {
      const pa = getPlusAlphaByLesson(lessonId);
      expect(pa?.kind).toBe('plus-alpha');
      expect(pa?.id).toBe(`read-l${String(lessonId).padStart(2, '0')}-pa`);
    }
    expect(getPlusAlphaByLesson(1)).toBeUndefined();
  });
});

describe('GWB 100-point final review and Kanji review tests 1-2', () => {
  it('includes the 100-point official grammar review exam and Kanji review tests 1-2', () => {
    expect(GWB_REVIEW_100_EXAM.questions).toHaveLength(100);
    expect(GWB_REVIEW_100_EXAM.maxScore).toBe(100);
    const ids = new Set(GWB_REVIEW_100_EXAM.questions.map((q) => q.id));
    expect(ids.size).toBe(100);
    for (const q of GWB_REVIEW_100_EXAM.questions) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
    }
    expect(ALL_KANJI_WORKBOOK_QUIZZES.length).toBe(1282 + 185);
    expect(getBookQuizByLesson(6).some((q) => q.noteVi.includes('復習テスト1'))).toBe(true);
    expect(getBookQuizByLesson(12).some((q) => q.noteVi.includes('復習テスト2'))).toBe(true);
  });
});
