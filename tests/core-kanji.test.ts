import { describe, expect, it } from 'vitest';
import { gradeKanjiHanViet, gradeKanjiReading } from '../src/core/kanji/kanji-quiz';
import type { KanjiEntry } from '../src/types/kanji';

const kanjiStart: KanjiEntry = {
  char: '起',
  lessonIds: [4],
  hanViet: 'KHỞI',
  onyomi: ['キ'],
  kunyomi: ['お.きる'],
  meaningVi: 'thức dậy, khởi đầu',
  strokeCount: 10
};

describe('Kanji quiz grader', () => {
  it('grades Han-Viet reading case-insensitively with proper Vietnamese tones', () => {
    expect(gradeKanjiHanViet('khởi', kanjiStart).isCorrect).toBe(true);
    expect(gradeKanjiHanViet('KHỞI', kanjiStart).isCorrect).toBe(true);
    expect(gradeKanjiHanViet('khoi', kanjiStart).isCorrect).toBe(false);
  });

  it('grades On and Kun readings in Kana or Romaji', () => {
    expect(gradeKanjiReading('キ', kanjiStart).isCorrect).toBe(true);
    expect(gradeKanjiReading('き', kanjiStart).isCorrect).toBe(true);
    expect(gradeKanjiReading('おきる', kanjiStart).isCorrect).toBe(true);
    expect(gradeKanjiReading('okiru', kanjiStart, true).isCorrect).toBe(true);
    expect(gradeKanjiReading('ねる', kanjiStart).isCorrect).toBe(false);
  });
});
