import { describe, expect, it } from 'vitest';
import { classifyVerbHint } from '../src/core/conjugation/conjugation-engine';
import {
  buildLessonVerbDrillQuestions,
  groupLessonVerbs
} from '../src/core/conjugation/lesson-verb-drill';
import { N5_VERB_CONJUGATIONS } from '../src/data/conjugation';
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

  it('tags every Minna verb with Nhóm I/II/III and covers all 21 Lesson 14 verbs in conjugation bank', () => {
    const untagged = ALL_VOCAB.filter((v) => {
      const base = v.kana.split('[')[0].trim();
      if (!base.endsWith('ます')) return false;
      if (base.includes('ございます') || base.includes('おねがいします')) return false;
      return !/Nhóm (I|II|III)\b/.test(v.noteVi ?? '');
    });
    expect(untagged).toEqual([]);
    expect(N5_VERB_CONJUGATIONS.length).toBeGreaterThanOrEqual(90);

    const l14Conjs = N5_VERB_CONJUGATIONS.filter((v) => v.lessonId === 14);
    expect(l14Conjs.length).toBeGreaterThanOrEqual(21);
  });
});

describe('Verb classification helper rules', () => {
  it('classifies Group 1, Group 2 cột い exceptions, and Group 3 Hiragana>=3 / Katakana+します', () => {
    expect(classifyVerbHint('べんきょうします').group).toBe(3);
    expect(classifyVerbHint('さんぽします').group).toBe(3);
    expect(classifyVerbHint('コピーします').group).toBe(3);
    expect(classifyVerbHint('テニスをします').group).toBe(3);
    expect(classifyVerbHint('はなします').group).toBe(1);
    expect(classifyVerbHint('かします').group).toBe(1);
    expect(classifyVerbHint('おもいだします').group).toBe(1);
    expect(classifyVerbHint('おきます')).toMatchObject({ group: 2, isException: true });
    expect(classifyVerbHint('みます')).toMatchObject({ group: 2, isException: true });
    expect(classifyVerbHint('たべます')).toMatchObject({ group: 2, isException: false });
  });

  it('builds grouped lists and 4-stage verb/form/grammar drills across all conjugation lessons (L14-L25)', () => {
    for (let lessonId = 14; lessonId <= 25; lessonId++) {
      const grouped = groupLessonVerbs(lessonId);
      expect(grouped.all.length).toBeGreaterThanOrEqual(2);
      expect(grouped.group1.length + grouped.group2.length + grouped.group3.length).toBe(
        grouped.all.length
      );
      const qs = buildLessonVerbDrillQuestions(lessonId);
      const kinds = new Set(qs.map((q) => q.kind));
      expect(kinds.has('group')).toBe(true);
      expect(kinds.has('meaning')).toBe(true);
      expect(kinds.has('conjugate')).toBe(true);
      expect(kinds.has('grammar-apply')).toBe(true);
    }
  });
});
