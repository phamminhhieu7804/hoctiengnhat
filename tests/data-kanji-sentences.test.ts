import { describe, expect, it } from 'vitest';
import { gradeJapaneseSentence } from '../src/core/grader/grade-japanese';
import { KANJI_DICTIONARY, KANJI_MAP, getSampleVocabForKanji } from '../src/data/kanji';
import { ALL_SENTENCES, getSentencesByLesson } from '../src/data/sentences';
import { ALL_VOCAB } from '../src/data/vocab';

describe('Kanji dictionary coverage across all 547 words', () => {
  it('covers 100% of unique Kanji characters appearing in vocab and alt forms', () => {
    const missing: string[] = [];
    for (const item of ALL_VOCAB) {
      const texts = [item.kanji ?? '', ...item.altJapanese];
      for (const txt of texts) {
        for (const ch of txt) {
          if (/[\u4e00-\u9faf]/.test(ch) && !KANJI_MAP.has(ch)) {
            missing.push(`${item.id}:${ch}`);
          }
        }
      }
    }
    expect(missing).toEqual([]);
    expect(KANJI_DICTIONARY.length).toBe(317);
  });

  it('has valid Han-Viet, On/Kun readings, and sample vocab for every Kanji', () => {
    for (const entry of KANJI_DICTIONARY) {
      expect(entry.hanViet.trim().length).toBeGreaterThan(0);
      expect(entry.onyomi.length + entry.kunyomi.length).toBeGreaterThan(0);
      expect(entry.strokeCount).toBeGreaterThan(0);
      expect(getSampleVocabForKanji(entry.char).length).toBeGreaterThan(0);
    }
  });
});

describe('195 translation sentences dataset', () => {
  it('has 15 sentences per lesson across all 13 lessons (195 total)', () => {
    expect(ALL_SENTENCES).toHaveLength(195);
    for (let lessonId = 1; lessonId <= 13; lessonId += 1) {
      expect(getSentencesByLesson(lessonId)).toHaveLength(15);
    }
    expect(new Set(ALL_SENTENCES.map((s) => s.id)).size).toBe(195);
  });

  it('grades every sentence canonical Ja and canonical Kana as correct', () => {
    for (const s of ALL_SENTENCES) {
      expect(gradeJapaneseSentence(s.canonicalJa, s).isCorrect).toBe(true);
      expect(gradeJapaneseSentence(s.canonicalKana, s).isCorrect).toBe(true);
    }
  });
});
