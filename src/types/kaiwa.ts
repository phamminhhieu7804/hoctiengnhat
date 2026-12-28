export interface GrammarKaiwaTurn {
  readonly speaker: string;
  readonly role: 'A' | 'B';
  readonly ja: string;
  readonly kana?: string;
  readonly vi: string;
  readonly highlight?: string;
}

export interface GrammarKaiwaReplyIdea {
  readonly labelJa: string;
  readonly answerJa: string;
  readonly answerKana: string;
  readonly answerVi: string;
}

export interface GrammarKaiwaData {
  readonly grammarId: string;
  readonly lessonId: number;
  readonly situationVi: string;
  readonly turns: readonly GrammarKaiwaTurn[];
  readonly substitutions: readonly string[];
  readonly replyPrompt: {
    readonly ja: string;
    readonly vi: string;
    readonly ideas: readonly GrammarKaiwaReplyIdea[];
    readonly tipVi: string;
  };
}
