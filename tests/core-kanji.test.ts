import { describe, expect, it } from 'vitest';
import { buildKanjiLessonExercises } from '../src/core/kanji/kanji-exercises';
import { gradeKanjiHanViet, gradeKanjiReading } from '../src/core/kanji/kanji-quiz';
import { getN5KanjiByLesson } from '../src/data/kanji';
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

  it('builds 4-format Kanji exercises for every N5 lesson with unique 4-choice options', () => {
    for (let lid = 1; lid <= 25; lid++) {
      const entries = getN5KanjiByLesson(lid);
      const questions = buildKanjiLessonExercises(entries, lid, 'all', 1);
      expect(questions.length).toBeGreaterThanOrEqual(12);
      const kinds = new Set(questions.map((q) => q.kind));
      expect(kinds).toEqual(new Set(['read-kana', 'choose-kanji', 'han-viet', 'write-recall']));
      for (const q of questions) {
        if (q.kind !== 'write-recall') {
          expect(q.options).toHaveLength(4);
          expect(new Set(q.options).size).toBe(4);
          expect(q.options).toContain(q.correctOption);
        }
      }
    }
    const hvOnly = buildKanjiLessonExercises(getN5KanjiByLesson(1), 1, 'han-viet', 2);
    expect(hvOnly.every((q) => q.kind === 'han-viet')).toBe(true);
  });
});
