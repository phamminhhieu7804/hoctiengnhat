import { describe, expect, it } from 'vitest';
import { LESSONS } from '../src/data/lessons';
import { ALL_VOCAB, getVocabByLesson } from '../src/data/vocab';

describe('Minna N5 547-vocab dataset integrity', () => {
  it('contains all 13 lessons and exact total of 547 vocabulary items', () => {
    expect(LESSONS).toHaveLength(13);
    expect(ALL_VOCAB).toHaveLength(547);

    const expectedCounts = [28, 37, 37, 48, 50, 48, 38, 48, 44, 43, 51, 44, 31];
    expectedCounts.forEach((count, index) => {
      const lessonId = index + 1;
      expect(getVocabByLesson(lessonId)).toHaveLength(count);
      expect(LESSONS[index].vocabCount).toBe(count);
    });
  });

  it('has unique IDs and non-empty kana and Vietnamese meanings', () => {
    const ids = new Set(ALL_VOCAB.map((v) => v.id));
    expect(ids.size).toBe(547);

    for (const item of ALL_VOCAB) {
      expect(item.kana.trim().length).toBeGreaterThan(0);
      expect(item.acceptedMeaningsVi.length).toBeGreaterThan(0);
    }
  });
});
