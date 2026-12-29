import type { GrammarKaiwaData, GrammarKaiwaReplyIdea } from '../../types/kaiwa';

export type KwTurn = readonly [
  speaker: string,
  role: 'A' | 'B',
  ja: string,
  kana: string,
  vi: string,
  highlight?: string
];

export type KwIdea = readonly [
  labelJa: string,
  answerJa: string,
  answerKana: string,
  answerVi: string
];

export type KwPrompt = readonly [ja: string, vi: string, ideas: readonly KwIdea[], tipVi: string];

/** Builds a typed GrammarKaiwaData entry from compact tuples. */
export function kw(
  grammarId: string,
  lessonId: number,
  situationVi: string,
  turns: readonly KwTurn[],
  substitutions: readonly string[],
  replyPrompt: KwPrompt
): GrammarKaiwaData {
  const ideas: readonly GrammarKaiwaReplyIdea[] = replyPrompt[2].map(
    ([labelJa, answerJa, answerKana, answerVi]) => ({ labelJa, answerJa, answerKana, answerVi })
  );
  return {
    grammarId,
    lessonId,
    situationVi,
    turns: turns.map(([speaker, role, ja, kana, vi, highlight]) => ({
      speaker,
      role,
      ja,
      kana,
      vi,
      ...(highlight ? { highlight } : {})
    })),
    substitutions,
    replyPrompt: {
      ja: replyPrompt[0],
      vi: replyPrompt[1],
      ideas,
      tipVi: replyPrompt[3]
    }
  };
}
