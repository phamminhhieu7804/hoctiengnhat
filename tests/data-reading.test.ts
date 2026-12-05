import { describe, expect, it } from 'vitest';
import { ALL_READINGS, getReadingByLesson } from '../src/data/reading';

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
    for (const passage of ALL_READINGS) {
      expect(passage.titleJa.trim().length).toBeGreaterThan(0);
      expect(passage.titleVi.trim().length).toBeGreaterThan(0);
      expect(passage.paragraphsJa.length).toBeGreaterThanOrEqual(2);
      expect(passage.paragraphsKana.length).toBe(passage.paragraphsJa.length);
      expect(passage.glossary.length).toBeGreaterThanOrEqual(2);
      expect(passage.questions.length).toBeGreaterThanOrEqual(2);
      for (const q of passage.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanationVi.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
