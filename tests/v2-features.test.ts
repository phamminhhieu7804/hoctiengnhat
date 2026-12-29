import { describe, expect, it } from 'vitest';
import { buildGrammarRedrillQuestions } from '../src/core/grammar/grammar-redrill-builder';
import { CURATED_KAIWA_COUNT, getGrammarKaiwa } from '../src/core/kaiwa/grammar-kaiwa-builder';
import { findVocabContextExample, getVocabHanVietBreakdown } from '../src/core/vocab/vocab-context';
import { GRAMMAR_L18 } from '../src/data/grammar/grammar-l18';
import { ALL_LESSON_GUIDES } from '../src/data/guides';
import { LESSON_18_VOCAB } from '../src/data/vocab/lesson-18';

describe('v2 Features: Grammar Re-drill, Per-Grammar Kaiwa, Vocab Context & L18 fix', () => {
  it('fixes duplicate 寝る in Lesson 18 g18-4 drill options', () => {
    const g184 = GRAMMAR_L18.find((g) => g.id === 'g18-4')!;
    expect(g184.drill?.promptJa).not.toContain('寝る（');
    expect(g184.drill?.options[g184.drill.correctIndex]).toBe('寝る まえに');
  });

  it('builds shuffled re-drill questions for a single grammar pattern', () => {
    const g182 = GRAMMAR_L18.find((g) => g.id === 'g18-2')!;
    const q1 = buildGrammarRedrillQuestions(g182, GRAMMAR_L18, 0);
    const q2 = buildGrammarRedrillQuestions(g182, GRAMMAR_L18, 3);
    expect(q1.length).toBeGreaterThanOrEqual(3);
    expect(q1.every((q) => q.correctIndex >= 0 && q.correctIndex < q.options.length)).toBe(true);
    expect(q2.every((q) => q.correctIndex >= 0 && q.correctIndex < q.options.length)).toBe(true);
  });

  it('provides curated 4-turn Kaiwa for all 147 grammar patterns across 25 lessons', () => {
    expect(CURATED_KAIWA_COUNT).toBe(147);
    for (const guide of ALL_LESSON_GUIDES) {
      for (const gp of guide.grammarPoints) {
        const kw = getGrammarKaiwa(gp, guide.lessonId);
        expect(kw.turns.length).toBe(4);
        expect(kw.turns[0].ja).not.toContain('今日の 文型');
        expect(kw.substitutions.length).toBeGreaterThanOrEqual(2);
        expect(kw.replyPrompt.ideas.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('resolves Han-Viet breakdown and contextual example for Lesson 18 vocab', () => {
    const shumi = LESSON_18_VOCAB.find((v) => v.kanji === '趣味')!;
    const hv = getVocabHanVietBreakdown(shumi.kanji);
    expect(hv?.full).toBe('THÚ VỊ');
    const ctx = findVocabContextExample(shumi);
    expect(ctx?.ja).toContain('趣味');
  });
});
