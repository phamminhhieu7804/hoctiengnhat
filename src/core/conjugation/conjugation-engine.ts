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

export interface VerbClassificationHint {
  readonly group: 1 | 2 | 3;
  readonly isException: boolean;
  readonly tipVi: string;
}

const GROUP2_I_EXCEPTIONS = new Set([
  'おきます',
  'みます',
  'います',
  'かります',
  'できます',
  'あびます',
  'おります',
  'たります'
]);
const E_ROW_KANA = new Set('えけせてねへめれげぜでべぺ'.split(''));
const KATAKANA_RE = /[\u30A0-\u30FF]/;
const HIRAGANA_RE = /[\u3041-\u3096]/g;
const COMPOUND_G1_SHIMASU = ['おもいだします', 'とりだします', 'ひきだします'];

function classifyShimasuVerb(clean: string): VerbClassificationHint {
  if (COMPOUND_G1_SHIMASU.includes(clean)) {
    return {
      group: 1,
      isException: true,
      tipVi: 'Động từ ghép (VD: 思い+出します) thuộc Nhóm I.'
    };
  }
  const beforeShimasu = clean.slice(0, -3).replace(/を$/, '').trim();
  if (KATAKANA_RE.test(beforeShimasu)) {
    return {
      group: 3,
      isException: false,
      tipVi: 'Katakana + (を)します luôn thuộc Nhóm III.'
    };
  }
  const hiraCount = (beforeShimasu.match(HIRAGANA_RE) ?? []).length;
  if (hiraCount >= 3) {
    return {
      group: 3,
      isException: false,
      tipVi: `Có ${hiraCount} chữ Hiragana (≥3) trước します → Nhóm III.`
    };
  }
  return { group: 1, isException: false, tipVi: 'Chỉ có 1–2 chữ Hiragana trước します → Nhóm I.' };
}

/**
 * Classifies a polite ます-form Japanese verb into Group 1, 2, or 3 using N5 recognition rules.
 */
export function classifyVerbHint(masuForm: string): VerbClassificationHint {
  const clean = masuForm.split('[')[0].trim();
  if (clean === 'きます' || clean === '来ます' || clean === 'します') {
    return {
      group: 3,
      isException: false,
      tipVi: 'Động từ bất quy tắc Nhóm III (きます・します).'
    };
  }
  if (clean === '着ます') {
    return { group: 2, isException: true, tipVi: 'Ngoại lệ Nhóm II (cột い: 着[き]ます).' };
  }
  if (GROUP2_I_EXCEPTIONS.has(clean)) {
    return {
      group: 2,
      isException: true,
      tipVi: 'Ngoại lệ Nhóm II dù âm trước ます thuộc cột い!'
    };
  }
  if (clean.endsWith('します')) return classifyShimasuVerb(clean);
  const stem = clean.endsWith('ます') ? clean.slice(0, -2) : clean;
  const preChar = stem.slice(-1);
  if (E_ROW_KANA.has(preChar)) {
    return {
      group: 2,
      isException: false,
      tipVi: `Âm 「${preChar}」 trước ます thuộc cột え → Nhóm II.`
    };
  }
  return {
    group: 1,
    isException: false,
    tipVi: `Âm 「${preChar}」 trước ます thuộc cột い → Nhóm I.`
  };
}

/**
 * Evaluates learner input against a conjugation or counter target using Kana normalization.
 */
export function checkConjugationAnswer(userInput: string, expected: string): boolean {
  const a = katakanaToHiragana(normalizeJapanese(userInput));
  const b = katakanaToHiragana(normalizeJapanese(expected));
  return Boolean(a) && a === b;
}
