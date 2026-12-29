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

export interface KaiwaSpec {
  readonly id: string;
  readonly lessonId: number;
  readonly situationVi: string;
  readonly turns: readonly TurnTuple[];
  readonly substitutions: readonly string[];
  readonly promptJa: string;
  readonly promptVi: string;
  readonly ideas: readonly IdeaTuple[];
  readonly tipVi: string;
}

function toTurn([speaker, role, ja, kana, vi, highlight]: TurnTuple): GrammarKaiwaTurn {
  return highlight ? { speaker, role, ja, kana, vi, highlight } : { speaker, role, ja, kana, vi };
}

function toIdea([labelJa, answerJa, answerKana, answerVi]: IdeaTuple): GrammarKaiwaReplyIdea {
  return { labelJa, answerJa, answerKana, answerVi };
}

export function makeKaiwa(spec: KaiwaSpec): GrammarKaiwaData {
  return {
    grammarId: spec.id,
    lessonId: spec.lessonId,
    situationVi: spec.situationVi,
    turns: spec.turns.map(toTurn),
    substitutions: spec.substitutions,
    replyPrompt: {
      ja: spec.promptJa,
      vi: spec.promptVi,
      ideas: spec.ideas.map(toIdea),
      tipVi: spec.tipVi
    }
  };
}
