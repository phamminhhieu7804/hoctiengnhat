import type { GrammarKaiwaData, GrammarKaiwaReplyIdea, GrammarKaiwaTurn } from '../../types/kaiwa';

export type TurnTuple = readonly [
  speaker: string,
  role: 'A' | 'B',
  ja: string,
  kana: string,
  vi: string,
  highlight?: string
];

export type IdeaTuple = readonly [
  labelJa: string,
  answerJa: string,
  answerKana: string,
  answerVi: string
];

export interface KaiwaEntrySpec {
  readonly grammarId: string;
  readonly lessonId: number;
  readonly situationVi: string;
  readonly turns: readonly TurnTuple[];
  readonly substitutions: readonly string[];
  readonly replyJa: string;
  readonly replyVi: string;
  readonly ideas: readonly IdeaTuple[];
  readonly tipVi: string;
}

const toTurn = ([speaker, role, ja, kana, vi, highlight]: TurnTuple): GrammarKaiwaTurn =>
  highlight !== undefined
    ? { speaker, role, ja, kana, vi, highlight }
    : { speaker, role, ja, kana, vi };

const toIdea = ([labelJa, answerJa, answerKana, answerVi]: IdeaTuple): GrammarKaiwaReplyIdea => ({
  labelJa,
  answerJa,
  answerKana,
  answerVi
});

export function buildKaiwaEntry(spec: KaiwaEntrySpec): GrammarKaiwaData {
  return {
    grammarId: spec.grammarId,
    lessonId: spec.lessonId,
    situationVi: spec.situationVi,
    turns: spec.turns.map(toTurn),
    substitutions: spec.substitutions,
    replyPrompt: {
      ja: spec.replyJa,
      vi: spec.replyVi,
      ideas: spec.ideas.map(toIdea),
      tipVi: spec.tipVi
    }
  };
}
