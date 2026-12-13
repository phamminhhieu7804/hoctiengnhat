import { N5_VERB_CONJUGATIONS, type VerbConjugationItem } from '../../data/conjugation';
import { katakanaToHiragana, normalizeJapanese } from '../grader/normalize';
import { romajiToHiragana } from '../grader/romaji-to-kana';
import { classifyVerbHint } from './conjugation-engine';

export type TypingVerbForm = 'stem' | 'te' | 'nai' | 'dict' | 'ta' | 'nakatta' | 'tara' | 'temo';

export const CORE_FIVE_FORMS: readonly TypingVerbForm[] = ['stem', 'te', 'nai', 'dict', 'ta'];
export const EXTENDED_PATTERN_FORMS: readonly TypingVerbForm[] = ['nakatta', 'tara', 'temo'];
export const ALL_TYPING_FORMS: readonly TypingVerbForm[] = [
  ...CORE_FIVE_FORMS,
  ...EXTENDED_PATTERN_FORMS
];

export type VerbTypingScope = 'lesson-with-exceptions' | 'all-n5' | 'exceptions-only';

export interface FormLectureMeta {
  readonly form: TypingVerbForm;
  readonly label: string;
  readonly shortBadge: string;
  readonly group1Rule: string;
  readonly group2Rule: string;
  readonly group3Rule: string;
}

const GROUP2_EXCEPTIONS_NOTE =
  'Ngoại lệ cột い bắt buộc thuộc (vẫn chia Nhóm II): 起きます・見ます・います・借ります・できます・浴びます・降ります(xuống xe)・着ます(mặc)・足ります.';

export const TYPING_FORM_LECTURES: Readonly<Record<TypingVerbForm, FormLectureMeta>> = {
  te: {
    form: 'te',
    label: 'Thể て (Vて · Bài 14–16, 24)',
    shortBadge: '2. Thể て',
    group1Rule:
      'Bỏ ます rồi nhìn chữ ngay trước ます: い・ち・り → って (買います→かって); み・び・に → んで (飲みます→のんで); き → いて (書きます→かいて | NGOẠI LỆ: 行きます→いって); ぎ → いで (急ぎます→いそいで); し → して (話します→はなして).',
    group2Rule: `Bỏ ます rồi cộng trực tiếp て (食べます→たべて, 閉めます→しめて). ${GROUP2_EXCEPTIONS_NOTE} (VD: 起きます→おきて, 見ます→みて, 借ります→かりて).`,
    group3Rule:
      'します → して (勉強します→べんきょうして, コピーします→コピーして); きます(来ます) → きて.'
  },
  nai: {
    form: 'nai',
    label: 'Thể ない (Vない · Bài 17)',
    shortBadge: '3. Thể ない',
    group1Rule:
      'Đổi chữ trước ます từ cột い sang cột あ cùng hàng rồi + ない (書きます→かかない, 飲みます→のまない). NGOẠI LỆ: い → わない (買います→かわない, 払います→はらわない); あります → ない.',
    group2Rule: `Chỉ bỏ ます rồi + ない (食べます→たべない, 忘れます→わすれない). ${GROUP2_EXCEPTIONS_NOTE} (VD: 起きます→おきない, 見ます→みない).`,
    group3Rule:
      'します → しない (残業します→ざんぎょうしない); きます(来ます) → こない (đọc là こない).'
  },
  dict: {
    form: 'dict',
    label: 'Thể từ điển (Vる · Bài 18)',
    shortBadge: '4. Từ điển (Vる)',
    group1Rule:
      'Đổi chữ trước ます từ cột い sang cột う cùng hàng (き→く 書く, ぎ→ぐ 泳ぐ, し→す 話す, ち→つ 待つ, み/び/に→む/ぶ/ぬ 読む, り→る 帰る, い→う 買う).',
    group2Rule: `Bỏ ます rồi + る (食べます→たべる, 集めます→あつめる). ${GROUP2_EXCEPTIONS_NOTE} (VD: できます→できる, 見ます→みる).`,
    group3Rule: 'します → する (運転します→うんてんする); きます(来ます) → くる.'
  },
  ta: {
    form: 'ta',
    label: 'Thể た (Vた · Bài 19)',
    shortBadge: '5. Thể た',
    group1Rule:
      'Chia giống hệt Thể て nhưng đổi て→た và で→だ: い・ち・り→った (待った); み・び・に→んだ (飲んだ); き→いた (書いた | 行きます→いった); ぎ→いだ (急いだ); し→した (話した).',
    group2Rule: `Bỏ ます rồi + た (食べます→たべた, 覚えます→おぼえた). ${GROUP2_EXCEPTIONS_NOTE} (VD: 起きます→おきた, 見ます→みた).`,
    group3Rule: 'します → した (掃除します→そうじした); きます(来ます) → きた.'
  },
  nakatta: {
    form: 'nakatta',
    label: 'Thể thông thường QK phủ định (Vなかった · Bài 20)',
    shortBadge: 'QK Phủ định (Vなかった)',
    group1Rule:
      'Đổi từ Thể ない (cột あ + ない) bỏ い thành かった (書きます→かかない→かかなかった; 買います→かわない→かわなかった; あります→なかった).',
    group2Rule: `Bỏ ます rồi + なかった (食べます→たべなかった; 起きます→おきなかった). ${GROUP2_EXCEPTIONS_NOTE}`,
    group3Rule:
      'します → しなかった (勉強します→べんきょうしなかった); きます(来ます) → こなかった.'
  },
  tara: {
    form: 'tara',
    label: 'Mẫu điều kiện Vたら (= Thể た + ら · Bài 25)',
    shortBadge: 'Mẫu Vたら (Thể た+ら)',
    group1Rule:
      'Không phải thể riêng — lấy trực tiếp Thể た của Nhóm I rồi gắn ら (着きます → ついた + ら = ついたら; 降ります → ふったら; 行きます → いったら).',
    group2Rule: `Bỏ ます + たら (考えます → かんがえたら; 起きます → おきたら). ${GROUP2_EXCEPTIONS_NOTE}`,
    group3Rule: 'します → したら (案内します→あんないしたら); きます(来ます) → きたら.'
  },
  temo: {
    form: 'temo',
    label: 'Mẫu nhượng bộ Vても (= Thể て + も · Bài 25)',
    shortBadge: 'Mẫu Vても (Thể て+も)',
    group1Rule:
      'Không phải thể riêng — lấy trực tiếp Thể て của Nhóm I rồi gắn も (雨が 降ります → ふっても; 急ぎます → いそいでも).',
    group2Rule: `Bỏ ます + ても (考えます → かんがえても; 見ます → みても). ${GROUP2_EXCEPTIONS_NOTE}`,
    group3Rule: 'します → しても (練習します→れんしゅうしても); きます(来ます) → きても.'
  },
  stem: {
    form: 'stem',
    label: 'Thể ます (Bỏ ます · Bài 4–13)',
    shortBadge: '1. Thể ます (bỏ ます)',
    group1Rule:
      'Theo SGK Minna tr.229, Thể ます dùng cho ましょう・ませんか・たいです・に 行きます. Chỉ cần bỏ đuôi ます (飲みます→のみ[たい], 泳ぎます→およぎ[に]).',
    group2Rule: `Bỏ đuôi ます rồi gắn たい hoặc に (食べます→たべ[たい], 見ます→み[たい], 借ります→かり[たい]).`,
    group3Rule: 'します → し[たい] (結婚します→けっこんし[たい]); きます → き[たい].'
  }
};

export function computeTargetVerbForm(v: VerbConjugationItem, form: TypingVerbForm): string {
  if (form === 'nakatta') return v.nai.replace(/ない$/, 'なかった');
  if (form === 'tara') return `${v.ta}ら`;
  if (form === 'temo') return `${v.te}も`;
  if (form === 'stem') return v.masu.replace(/ます$/, '');
  return v[form];
}

export function deriveKanjiTargetForm(v: VerbConjugationItem, form: TypingVerbForm): string | null {
  if (!v.kanji) return null;
  const target = computeTargetVerbForm(v, form);
  if (v.kanji.endsWith('来ます')) {
    return `${v.kanji.slice(0, -3)}来${target.slice(v.masu.length - 2)}`;
  }
  let lcp = 0;
  while (lcp < v.masu.length && lcp < target.length && v.masu[lcp] === target[lcp]) {
    lcp++;
  }
  const masuRest = v.masu.slice(lcp);
  const targetSuffix = target.slice(lcp);
  if (masuRest && v.kanji.endsWith(masuRest)) {
    return `${v.kanji.slice(0, v.kanji.length - masuRest.length)}${targetSuffix}`;
  }
  return null;
}

const ASCII_INPUT_RE = /^[a-zA-Z\s\-']+$/;

export function toTypingKanaPreview(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (ASCII_INPUT_RE.test(trimmed)) {
    return romajiToHiragana(trimmed.replace(/\s+/g, '').replace(/-/g, 'ー'));
  }
  return trimmed;
}

function stripLongDash(text: string): string {
  return katakanaToHiragana(normalizeJapanese(text)).replace(/ー/g, '');
}

export interface TypingCheckResult {
  readonly isCorrect: boolean;
  readonly expectedKana: string;
  readonly expectedKanji: string | null;
  readonly previewKana: string;
}

/**
 * Grades a learner's conjugation answer accepting Hiragana, Katakana, Romaji, and Kanji+Okurigana.
 */
export function checkVerbTypingAnswer(
  rawInput: string,
  verb: VerbConjugationItem,
  form: TypingVerbForm
): TypingCheckResult {
  const expectedKana = computeTargetVerbForm(verb, form);
  const expectedKanji = deriveKanjiTargetForm(verb, form);
  const previewKana = toTypingKanaPreview(rawInput);

  const userNorm = katakanaToHiragana(normalizeJapanese(previewKana));
  const kanaNorm = katakanaToHiragana(normalizeJapanese(expectedKana));
  const kanjiNorm = expectedKanji ? katakanaToHiragana(normalizeJapanese(expectedKanji)) : '';

  const exactMatch =
    Boolean(userNorm) && (userNorm === kanaNorm || (Boolean(kanjiNorm) && userNorm === kanjiNorm));
  const dashInsensitiveKatakana =
    expectedKana.includes('ー') && stripLongDash(userNorm) === stripLongDash(kanaNorm);

  return {
    isCorrect: exactMatch || dashInsensitiveKatakana,
    expectedKana,
    expectedKanji,
    previewKana
  };
}

/**
 * Returns the verb drill pool: lesson verbs + mandatory Group 2 exceptions, exception-only, or the entire N5 verb bank.
 */
export function buildVerbTypingPool(
  scope: VerbTypingScope,
  lessonId?: number
): VerbConjugationItem[] {
  const dedupe = (list: readonly VerbConjugationItem[]) => {
    const seen = new Set<string>();
    return list.filter((v) => {
      const key = `${v.masu}::${v.meaningVi}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  if (scope === 'exceptions-only') {
    return dedupe(N5_VERB_CONJUGATIONS.filter((v) => v.isException));
  }
  if (scope === 'lesson-with-exceptions' && lessonId !== undefined) {
    const lessonVerbs = N5_VERB_CONJUGATIONS.filter((v) => v.lessonId === lessonId);
    const keyExceptions = N5_VERB_CONJUGATIONS.filter(
      (v) =>
        v.lessonId !== lessonId &&
        (v.group === 2 ? v.isException : v.id === 'v-ikimasu' || v.id === 'v-kimasu')
    );
    return dedupe([...lessonVerbs, ...keyExceptions]);
  }
  return dedupe(N5_VERB_CONJUGATIONS);
}

/**
 * Produces a step-by-step explanation of why the verb belongs to its group and how it transforms to the target form.
 */
export function explainVerbConjugationStep(v: VerbConjugationItem, form: TypingVerbForm): string {
  const hint = classifyVerbHint(v.masu);
  const target = computeTargetVerbForm(v, form);
  const kanjiNote = deriveKanjiTargetForm(v, form);
  const label = TYPING_FORM_LECTURES[form].shortBadge;
  const gName = v.group === 1 ? 'Nhóm I' : v.group === 2 ? 'Nhóm II' : 'Nhóm III';
  const baseWhy = v.noteVi ?? hint.tipVi;
  const stepHow =
    v.group === 2
      ? `Bỏ ます và gắn đuôi ${label}`
      : v.group === 3
        ? `Đổi theo quy tắc bất quy tắc Nhóm III`
        : `Đổi chữ trước ます theo quy tắc ${gName}`;
  const displayTarget = kanjiNote && kanjiNote !== target ? `${kanjiNote} (${target})` : target;
  return `${gName} (${baseWhy}) → ${stepHow}: ${v.masu} → ${displayTarget}. Nghĩa: "${v.meaningVi}".`;
}
