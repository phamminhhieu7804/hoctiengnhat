import type { GrammarKaiwaData, GrammarKaiwaTurn } from '../../types/kaiwa';

export type TurnSpec = readonly [
  speaker: string,
  role: 'A' | 'B',
  ja: string,
  kana: string,
  vi: string,
  highlight?: string
];

export type IdeaSpec = readonly [
  labelJa: string,
  answerJa: string,
  answerKana: string,
  answerVi: string
];

export interface ReplySpec {
  readonly ja: string;
  readonly vi: string;
  readonly ideas: readonly IdeaSpec[];
  readonly tipVi: string;
}

export function buildKaiwa(
  grammarId: string,
  lessonId: number,
  situationVi: string,
  turns: readonly TurnSpec[],
  substitutions: readonly string[],
  reply: ReplySpec
): GrammarKaiwaData {
  return {
    grammarId,
    lessonId,
    situationVi,
    turns: turns.map(([speaker, role, ja, kana, vi, highlight]): GrammarKaiwaTurn => {
      const base = { speaker, role, ja, kana, vi };
      return highlight ? { ...base, highlight } : base;
    }),
    substitutions,
    replyPrompt: {
      ja: reply.ja,
      vi: reply.vi,
      ideas: reply.ideas.map(([labelJa, answerJa, answerKana, answerVi]) => ({
        labelJa,
        answerJa,
        answerKana,
        answerVi
      })),
      tipVi: reply.tipVi
    }
  };
}
