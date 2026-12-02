import {
  COUNTER_TRAP_DRILLS,
  N5_VERB_CONJUGATIONS,
  type CounterExceptionItem,
  type VerbConjugationItem
} from '../../data/conjugation';
import { katakanaToHiragana, normalizeJapanese } from '../grader/normalize';

export type VerbFormKey = 'masu' | 'te' | 'nai' | 'dict' | 'ta';

export const VERB_FORM_LABELS: Readonly<Record<VerbFormKey, string>> = {
  masu: 'Thể ます (Lịch sự)',
  te: 'Thể て (Yêu cầu / Nối)',
  nai: 'Thể ない (Cấm / Phủ định)',
  dict: 'Thể từ điển (Khả năng / Trước khi)',
  ta: 'Thể た (Kinh nghiệm / Điều kiện)'
};

export interface ConjugationChallenge {
  readonly id: string;
  readonly kind: 'verb' | 'counter';
  readonly basePrompt: string;
  readonly subHint: string;
  readonly targetFormLabel: string;
  readonly expectedKana: string;
  readonly trapNote?: string;
}

/**
 * Generates interactive drill cards for the 5-form Verb Lab and Counter Exception Lab.
 */
export function buildConjugationChallenges(
  targetForms: readonly VerbFormKey[] = ['te', 'nai', 'dict', 'ta'],
  exceptionsOnly: boolean = false
): ConjugationChallenge[] {
  const verbs: readonly VerbConjugationItem[] = exceptionsOnly
    ? N5_VERB_CONJUGATIONS.filter((v) => v.isException)
    : N5_VERB_CONJUGATIONS;

  const list: ConjugationChallenge[] = [];
  for (const verb of verbs) {
    for (const form of targetForms) {
      list.push({
        id: `${verb.id}-${form}`,
        kind: 'verb',
        basePrompt: verb.masu,
        subHint: `Bài ${verb.lessonId} • Nhóm ${verb.group} • "${verb.meaningVi}"`,
        targetFormLabel: VERB_FORM_LABELS[form],
        expectedKana: verb[form],
        trapNote: verb.noteVi
      });
    }
  }
  return list;
}

/**
 * Generates counter exception challenges (time, dates, floors, hundreds/thousands).
 */
export function buildCounterChallenges(
  category: CounterExceptionItem['category'] | 'all' = 'all'
): ConjugationChallenge[] {
  const items =
    category === 'all'
      ? COUNTER_TRAP_DRILLS
      : COUNTER_TRAP_DRILLS.filter((c) => c.category === category);

  return items.map((c) => ({
    id: c.id,
    kind: 'counter',
    basePrompt: c.prompt,
    subHint: c.meaningVi,
    targetFormLabel: 'Đọc biến âm Hiragana',
    expectedKana: c.kana,
    trapNote: c.trapNote
  }));
}

/**
 * Evaluates learner input against a conjugation or counter target using Kana normalization.
 */
export function checkConjugationAnswer(userInput: string, expected: string): boolean {
  const a = katakanaToHiragana(normalizeJapanese(userInput));
  const b = katakanaToHiragana(normalizeJapanese(expected));
  return Boolean(a) && a === b;
}
