import { describe, expect, it } from 'vitest';
import { gradeJapaneseVocab } from '../src/core/grader/grade-japanese';
import {
  GRAMMAR_CHECKPOINTS,
  buildCheckpointExercise
} from '../src/core/grammar/grammar-practice-engine';
import { ALL_LESSON_GUIDES } from '../src/data/guides';
import {
  ALL_KANJI_BOOK_QUIZZES,
  KANJI_BOOK_UNITS,
  KANJI_DICTIONARY,
  KANJI_LOOKALIKE_TRAPS,
  KANJI_MAP,
  KANJI_RADICAL_NOTES,
  N5_CORE_KANJI,
  getBookQuizByUnit,
  getKanjiByBookUnit,
  getSampleVocabForKanji
} from '../src/data/kanji';
import { LESSONS } from '../src/data/lessons';
import { ALL_SENTENCES, getSentencesByLesson } from '../src/data/sentences';
import { ALL_VOCAB } from '../src/data/vocab';

const REQUIRED_CORE_BOOK_KANJI = [
  '二',
  '三',
  '四',
  '五',
  '六',
  '七',
  '八',
  '九',
  '十',
  '東',
  '京',
  '門',
  '林',
  '森',
  '民'
] as const;

describe('Kanji dictionary coverage across all 896 words', () => {
  it('covers 100% of unique Kanji characters appearing in vocab and core textbook Kanji (511)', () => {
    const missing: string[] = [];
    for (const item of ALL_VOCAB) {
      const texts = [item.kanji ?? '', ...(item.altJapanese ?? [])].join('');
      for (const ch of texts) {
        if (/[\u4e00-\u9faf]/.test(ch) && !KANJI_MAP.has(ch)) {
          missing.push(`${ch} (${item.id})`);
        }
      }
    }
    for (const coreChar of REQUIRED_CORE_BOOK_KANJI) {
      if (!KANJI_MAP.has(coreChar)) missing.push(`${coreChar} (core-book)`);
    }
    expect(missing).toEqual([]);
    expect(KANJI_DICTIONARY.length).toBe(516);
    expect(KANJI_BOOK_UNITS).toHaveLength(20);
    expect(N5_CORE_KANJI.length).toBe(220);
    expect(new Set(N5_CORE_KANJI.map((k) => k.char)).size).toBe(220);
    for (let uid = 1; uid <= 20; uid++) {
      expect(getKanjiByBookUnit(uid).length).toBeGreaterThanOrEqual(8);
      const q = getBookQuizByUnit(uid);
      expect(q.length).toBeGreaterThanOrEqual(8);
      expect(q.some((x) => x.section === 'reading')).toBe(true);
      expect(q.some((x) => x.section === 'writing')).toBe(true);
    }
    expect(ALL_KANJI_BOOK_QUIZZES.length).toBeGreaterThanOrEqual(190);
    expect(KANJI_RADICAL_NOTES.length).toBeGreaterThanOrEqual(9);
    expect(KANJI_LOOKALIKE_TRAPS.length).toBeGreaterThanOrEqual(4);
  });

  it('has valid Han-Viet, On/Kun readings, and sample vocab for every Kanji', () => {
    for (const entry of KANJI_DICTIONARY) {
      expect(entry.hanViet.trim().length).toBeGreaterThan(0);
      expect(entry.meaningVi.trim().length).toBeGreaterThan(0);
      expect(entry.onyomi.length + entry.kunyomi.length).toBeGreaterThan(0);
      expect(getSampleVocabForKanji(entry.char).length).toBeGreaterThan(0);
    }
  });
});

describe('375 translation sentences dataset', () => {
  it('has 15 sentences per lesson across all 25 lessons (375 total)', () => {
    expect(ALL_SENTENCES).toHaveLength(375);
    for (let lessonId = 1; lessonId <= 25; lessonId++) {
      expect(getSentencesByLesson(lessonId)).toHaveLength(15);
    }
  });

  it('grades every sentence canonical Ja and canonical Kana as correct', () => {
    for (const sentence of ALL_SENTENCES) {
      const dummyItem = {
        id: sentence.id,
        lessonId: sentence.lessonId,
        order: sentence.order,
        kana: sentence.canonicalKana,
        kanji: sentence.canonicalJa,
        acceptedMeaningsVi: [sentence.promptVi],
        meaningVi: sentence.promptVi,
        altJapanese: sentence.acceptedJa
      };
      expect(gradeJapaneseVocab(sentence.canonicalJa, dummyItem).isCorrect).toBe(true);
      expect(gradeJapaneseVocab(sentence.canonicalKana, dummyItem).isCorrect).toBe(true);
    }
  });
});

describe('Complete un-merged N5 grammar inventory (147 points across 25 lessons)', () => {
  it('covers all 25 lessons with unique IDs and synced lesson summaries', () => {
    expect(ALL_LESSON_GUIDES).toHaveLength(25);
    expect(LESSONS).toHaveLength(25);
    const seenIds = new Set<string>();
    let totalPoints = 0;
    for (const guide of ALL_LESSON_GUIDES) {
      expect(guide.grammarPoints.length).toBeGreaterThanOrEqual(3);
      totalPoints += guide.grammarPoints.length;
      for (const gp of guide.grammarPoints) {
        expect(seenIds.has(gp.id)).toBe(false);
        seenIds.add(gp.id);
      }
      const lessonMeta = LESSONS.find((l) => l.id === guide.lessonId);
      expect(lessonMeta?.grammarSummary).toEqual(guide.grammarPoints.map((g) => g.pattern));
    }
    expect(totalPoints).toBe(147);
  });

  it('provides at least 3 example sentences and 4 drill options for every grammar point', () => {
    for (const guide of ALL_LESSON_GUIDES) {
      for (const gp of guide.grammarPoints) {
        expect(gp.pattern.trim().length).toBeGreaterThan(0);
        expect(gp.explanationVi.trim().length).toBeGreaterThan(0);
        expect(gp.examples.length).toBeGreaterThanOrEqual(3);
        expect(gp.drill?.options).toHaveLength(4);
      }
    }
  });

  it('builds strictly single-lesson JLPT checkpoints (zero cross-lesson bleed) across 25 lessons', () => {
    expect(GRAMMAR_CHECKPOINTS).toHaveLength(25);
    for (const cp of GRAMMAR_CHECKPOINTS) {
      expect(cp.lessonIds).toEqual([cp.anchorLessonId]);
      const questions = buildCheckpointExercise(cp, 0);
      expect(questions).toHaveLength(cp.items.length + 7);
      for (const q of questions) {
        expect(q.sourceLessonId).toBe(cp.anchorLessonId);
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      }
    }
  });
});
