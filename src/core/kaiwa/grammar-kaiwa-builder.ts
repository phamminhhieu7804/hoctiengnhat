import { getLessonGuide } from '../../data/guides';
import { CURATED_GRAMMAR_KAIWA_L18 } from '../../data/kaiwa/grammar-kaiwa-l18';
import type { GrammarPoint } from '../../types/curriculum';
import type { GrammarKaiwaData, GrammarKaiwaTurn } from '../../types/kaiwa';

function buildGuideDialogueTurns(lessonId: number): GrammarKaiwaTurn[] {
  const lines = getLessonGuide(lessonId)?.dialogue.lines ?? [];
  const out: GrammarKaiwaTurn[] = [];
  for (const [i, l] of lines.slice(0, 2).entries()) {
    if (!l.ja) continue;
    out.push({ speaker: l.speaker, role: i === 0 ? 'A' : 'B', ja: l.ja, kana: l.kana, vi: l.vi });
  }
  return out;
}

function buildFallbackTurns(gp: GrammarPoint, lessonId: number): GrammarKaiwaTurn[] {
  const [ex0, ex1] = gp.examples;
  if (!ex0) return buildGuideDialogueTurns(lessonId);
  const lines: GrammarKaiwaTurn[] = [
    {
      speaker: '佐藤',
      role: 'A',
      ja: `今日の 文型「${gp.pattern}」は どう 使いますか。`,
      kana: 'きょうの ぶんけいは どう つかいますか。',
      vi: `Mẫu "${gp.meaningVi}" dùng như thế nào nhỉ?`
    },
    { speaker: 'ミラー', role: 'B', ja: ex0.ja, kana: ex0.kana, vi: ex0.vi }
  ];
  if (ex1) {
    lines.push(
      {
        speaker: '佐藤',
        role: 'A',
        ja: 'たとえば、こんな 言い方も できますか。',
        kana: 'たとえば、こんな いいかたも できますか。',
        vi: 'Ví dụ nói thêm như thế này cũng được chứ?'
      },
      { speaker: 'ミラー', role: 'B', ja: ex1.ja, kana: ex1.kana, vi: ex1.vi }
    );
  }
  return lines;
}

/**
 * Returns a curated 4-turn Kaiwa dialogue for a grammar point when available,
 * or composes a grounded practice dialogue from the point's own textbook examples.
 */
export function getGrammarKaiwa(gp: GrammarPoint, lessonId: number): GrammarKaiwaData {
  const curated = CURATED_GRAMMAR_KAIWA_L18[gp.id];
  if (curated) return curated;
  const ideas = gp.examples.slice(0, 3).map((ex, i) => ({
    labelJa: `Câu mẫu ${i + 1}`,
    answerJa: ex.ja,
    answerKana: ex.kana ?? ex.ja,
    answerVi: ex.vi
  }));
  const substitutions = gp.examples
    .map((ex) => ex.ja.replace(/[。！]$/u, '').slice(0, 22))
    .slice(0, 3);
  return {
    grammarId: gp.id,
    lessonId,
    situationVi: `Áp dụng mẫu: ${gp.meaningVi}`,
    turns: buildFallbackTurns(gp, lessonId),
    substitutions,
    replyPrompt: {
      ja: `「${gp.pattern}」を使って、文を 一つ 言ってみましょう。`,
      vi: `Hãy thử đặt 1 câu với mẫu "${gp.meaningVi}".`,
      ideas,
      tipVi: gp.explanationVi.split('\n')[0]?.slice(0, 140) || gp.meaningVi
    }
  };
}
