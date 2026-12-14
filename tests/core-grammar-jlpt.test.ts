import { describe, expect, it } from 'vitest';
import {
  ALL_TYPING_FORMS,
  CORE_FIVE_FORMS,
  EXTENDED_PATTERN_FORMS,
  checkVerbTypingAnswer,
  computeTargetVerbForm
} from '../src/core/conjugation/verb-typing-engine';
import {
  GRAMMAR_CHECKPOINTS,
  buildCheckpointExercise,
  buildLessonTrapQuiz
} from '../src/core/grammar/grammar-practice-engine';
import { N5_VERB_CONJUGATIONS } from '../src/data/conjugation';
import {
  ALL_GRAMMAR_WORKBOOK,
  getGrammarWorkbookByLesson
} from '../src/data/grammar/grammar-workbook';
import {
  PASS_EXAM_SET_COUNT,
  buildLessonPassExamSets,
  computeStrictPassThreshold
} from '../src/core/grammar/lesson-pass-builder';
import { ALL_TRAP_DRILLS, getTrapDrillsByLesson } from '../src/data/grammar/trap-drills';

describe('JLPT Lesson Checkpoints & 25-lesson Trap Drills', () => {
  it('covers all 25 lessons with >= 2 trap or star-sort JLPT drills per lesson', () => {
    expect(ALL_TRAP_DRILLS.length).toBeGreaterThanOrEqual(50);
    for (let lessonId = 1; lessonId <= 25; lessonId++) {
      const list = getTrapDrillsByLesson(lessonId);
      expect(list.length).toBeGreaterThanOrEqual(2);
      for (const item of list) {
        expect(item.options).toHaveLength(4);
        if (item.kind === 'star-sort') {
          expect(item.segments).toHaveLength(4);
          expect(item.starSlotIndex).toBeLessThan(4);
        }
      }
    }
  });

  it('builds strictly single-lesson Mondai 1-6 checkpoints (L14 never includes L13)', () => {
    const cp14 = GRAMMAR_CHECKPOINTS.find((c) => c.anchorLessonId === 14);
    expect(cp14).toBeDefined();
    if (!cp14) return;
    const qs = buildCheckpointExercise(cp14, 0);
    expect(qs.every((q) => q.sourceLessonId === 14)).toBe(true);
    expect(qs.some((q) => q.kind === 'kanji-read')).toBe(true);
    expect(qs.some((q) => q.kind === 'star-sort')).toBe(true);
    expect(qs.some((q) => q.kind === 'reading')).toBe(true);
  });
});

describe('Cumulative 5-Set Pass Exams (> 95% Pass Requirement)', () => {
  it('pre-builds 5 non-duplicate 25-question cumulative sets (Bài 1..N) with >95% threshold', () => {
    expect(computeStrictPassThreshold(25)).toBe(24);
    const sets14 = buildLessonPassExamSets(14);
    expect(sets14).toHaveLength(PASS_EXAM_SET_COUNT);
    const promptSignatures = new Set<string>();
    for (const s of sets14) {
      expect(s.questions).toHaveLength(25);
      expect(s.passThreshold).toBe(24);
      const lessons = new Set(s.questions.map((q) => q.sourceLessonId));
      expect(lessons.has(14)).toBe(true);
      expect(lessons.size).toBeGreaterThanOrEqual(5);
      for (const lid of lessons) expect(lid).toBeLessThanOrEqual(14);
      promptSignatures.add(s.questions.map((q) => q.prompt).join('|'));
    }
    expect(promptSignatures.size).toBe(5);
    expect(buildLessonTrapQuiz(14).length).toBeGreaterThanOrEqual(4);
  });

  it('aligns verb typing forms to 5 textbook forms plus nakatta/tara/temo across all groups', () => {
    expect(CORE_FIVE_FORMS).toEqual(['stem', 'te', 'nai', 'dict', 'ta']);
    expect(EXTENDED_PATTERN_FORMS).toEqual(['nakatta', 'tara', 'temo']);
    expect(ALL_TYPING_FORMS).toHaveLength(8);
    const kimasu = N5_VERB_CONJUGATIONS.find((v) => v.id === 'v-kimasu')!;
    expect(computeTargetVerbForm(kimasu, 'nakatta')).toBe('こなかった');
    expect(checkVerbTypingAnswer('konakatta', kimasu, 'nakatta').isCorrect).toBe(true);
    expect(checkVerbTypingAnswer('来なかった', kimasu, 'nakatta').isCorrect).toBe(true);
    const tabemasu = N5_VERB_CONJUGATIONS.find((v) => v.masu === 'たべます')!;
    expect(computeTargetVerbForm(tabemasu, 'nakatta')).toBe('たべなかった');
    expect(checkVerbTypingAnswer('tabenakatta', tabemasu, 'nakatta').isCorrect).toBe(true);
  });

  it('provides full grammar workbook exercises (1300+ items) for every lesson (1..25)', () => {
    expect(ALL_GRAMMAR_WORKBOOK.length).toBeGreaterThanOrEqual(1250);
    for (let lid = 1; lid <= 25; lid++) {
      const items = getGrammarWorkbookByLesson(lid);
      expect(items.length).toBeGreaterThanOrEqual(30);
      for (const q of items) {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanationVi.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
