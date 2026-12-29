import { getLessonGuide } from '../../data/guides';
import { CURATED_GRAMMAR_KAIWA_L01_06 } from '../../data/kaiwa/grammar-kaiwa-l01-06';
import { CURATED_GRAMMAR_KAIWA_L07_12 } from '../../data/kaiwa/grammar-kaiwa-l07-12';
import { CURATED_GRAMMAR_KAIWA_L13_17 } from '../../data/kaiwa/grammar-kaiwa-l13-17';
import { CURATED_GRAMMAR_KAIWA_L18 } from '../../data/kaiwa/grammar-kaiwa-l18';
import { CURATED_GRAMMAR_KAIWA_L19_25 } from '../../data/kaiwa/grammar-kaiwa-l19-25';
import type { GrammarPoint } from '../../types/curriculum';
import type { GrammarKaiwaData, GrammarKaiwaTurn } from '../../types/kaiwa';

const ALL_CURATED_KAIWA: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L01_06,
  ...CURATED_GRAMMAR_KAIWA_L07_12,
  ...CURATED_GRAMMAR_KAIWA_L13_17,
  ...CURATED_GRAMMAR_KAIWA_L18,
  ...CURATED_GRAMMAR_KAIWA_L19_25
};

function buildGuideDialogueTurns(lessonId: number): GrammarKaiwaTurn[] {
  const lines = getLessonGuide(lessonId)?.dialogue.lines ?? [];
  const out: GrammarKaiwaTurn[] = [];
  for (const [i, l] of lines.slice(0, 2).entries()) {
    if (!l.ja) continue;
    out.push({ speaker: l.speaker, role: i === 0 ? 'A' : 'B', ja: l.ja, kana: l.kana, vi: l.vi });
  }
  return out;
}

/**
 * Returns the curated 4-turn Kaiwa dialogue for any of the 147 N5 grammar points.
 */
export function getGrammarKaiwa(gp: GrammarPoint, lessonId: number): GrammarKaiwaData {
  const curated = ALL_CURATED_KAIWA[gp.id];
  if (curated) return curated;
  const ideas = gp.examples.slice(0, 3).map((ex, i) => ({
    labelJa: `Câu mẫu ${i + 1}`,
    answerJa: ex.ja,
    answerKana: ex.kana ?? ex.ja,
    answerVi: ex.vi
  }));
  return {
    grammarId: gp.id,
    lessonId,
    situationVi: `Áp dụng mẫu: ${gp.meaningVi}`,
    turns: buildGuideDialogueTurns(lessonId),
    substitutions: gp.examples.map((ex) => ex.ja.replace(/[。！]$/u, '').slice(0, 22)).slice(0, 3),
    replyPrompt: {
      ja: `「${gp.pattern}」を使って、文を 一つ 言ってみましょう。`,
      vi: `Hãy thử đặt 1 câu với mẫu "${gp.meaningVi}".`,
      ideas,
      tipVi: gp.explanationVi.split('\n')[0]?.slice(0, 140) || gp.meaningVi
    }
  };
}

/** Total count of curated per-grammar Kaiwa dialogues across Lessons 1-25. */
export const CURATED_KAIWA_COUNT = Object.keys(ALL_CURATED_KAIWA).length;
