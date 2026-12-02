import { describe, expect, it } from 'vitest';
import { ALL_LESSON_GUIDES } from '../src/data/guides';
import { LESSONS } from '../src/data/lessons';
import { ALL_VOCAB, getVocabByLesson } from '../src/data/vocab';

describe('Minna N5 25-lesson dataset integrity', () => {
  it('contains all 25 lessons, 25 guides, and exact total of 896 vocabulary items', () => {
    expect(LESSONS).toHaveLength(25);
    expect(ALL_LESSON_GUIDES).toHaveLength(25);
    expect(ALL_VOCAB).toHaveLength(896);

    const counted = LESSONS.reduce((sum, lesson) => {
      const items = getVocabByLesson(lesson.id);
      expect(items.length).toBe(lesson.vocabCount);
      return sum + items.length;
    }, 0);
    expect(counted).toBe(896);
  });

  it('has unique IDs and non-empty kana and Vietnamese meanings', () => {
    const ids = new Set(ALL_VOCAB.map((v) => v.id));
    expect(ids.size).toBe(896);

    for (const item of ALL_VOCAB) {
      expect(item.kana.trim().length).toBeGreaterThan(0);
      expect(item.meaningVi.trim().length).toBeGreaterThan(0);
      expect(item.acceptedMeaningsVi.length).toBeGreaterThan(0);
    }
  });
});
