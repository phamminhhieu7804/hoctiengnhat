import { describe, expect, it } from 'vitest';
import {
  GRAMMAR_CHECKPOINTS,
  buildCheckpointExercise,
  buildLessonPassExam,
  buildLessonTrapQuiz
} from '../src/core/grammar/grammar-practice-engine';
import { ALL_TRAP_DRILLS, getTrapDrillsByLesson } from '../src/data/grammar/trap-drills';

describe('JLPT Mondai 1-6 Checkpoint Engine & 25-lesson Trap Drills', () => {
  it('covers all 25 lessons with >= 2 trap or star-sort JLPT drills per lesson', () => {
    expect(ALL_TRAP_DRILLS.length).toBeGreaterThanOrEqual(50);
    for (let lessonId = 1; lessonId <= 25; lessonId++) {
      const list = getTrapDrillsByLesson(lessonId);
      expect(list.length).toBeGreaterThanOrEqual(2);
      for (const item of list) {
        expect(item.options).toHaveLength(4);
        expect(item.correctIndex).toBeGreaterThanOrEqual(0);
        expect(item.correctIndex).toBeLessThan(4);
        if (item.kind === 'star-sort') {
          expect(item.segments).toHaveLength(4);
          expect(item.starSlotIndex).toBeGreaterThanOrEqual(0);
          expect(item.starSlotIndex).toBeLessThan(4);
        }
      }
    }
  });

  it('builds 12 mixed JLPT Mondai questions per 5-grammar checkpoint', () => {
    for (const cp of GRAMMAR_CHECKPOINTS) {
      const qs = buildCheckpointExercise(cp, 0);
      expect(qs).toHaveLength(12);
      expect(qs.filter((q) => q.kind === 'grammar')).toHaveLength(5);
      expect(qs.filter((q) => q.kind === 'vocab')).toHaveLength(3);
      expect(qs.some((q) => q.kind === 'kanji-read')).toBe(true);
      expect(qs.some((q) => q.kind === 'kanji-write')).toBe(true);
      expect(qs.some((q) => q.kind === 'star-sort')).toBe(true);
      expect(qs.some((q) => q.kind === 'reading')).toBe(true);
    }
  });

  it('builds lesson trap quiz and consolidated Lesson Pass Exam for every lesson', () => {
    for (let lessonId = 1; lessonId <= 25; lessonId++) {
      const traps = buildLessonTrapQuiz(lessonId);
      expect(traps.length).toBeGreaterThanOrEqual(2);
      const passExam = buildLessonPassExam(lessonId);
      expect(passExam.length).toBeGreaterThanOrEqual(10);
      expect(passExam.some((q) => q.kind === 'reading')).toBe(true);
      expect(passExam.some((q) => q.kind === 'star-sort')).toBe(true);
    }
  });
});
