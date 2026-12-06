import { N5_VERB_CONJUGATIONS, type VerbConjugationItem } from '../../data/conjugation';
import { getLessonGuide } from '../../data/guides';
import { formatJaWithKana } from '../grader/format-term';
import { classifyVerbHint } from './conjugation-engine';
import {
  getLessonFormFocus,
  getTargetFormDisplay,
  type LessonTargetVerbForm
} from './lesson-form-templates';
import { LESSON_GRAMMAR_APPLY_BANK } from './lesson-grammar-bank';

export type VerbDrillKind = 'group' | 'meaning' | 'conjugate' | 'grammar-apply';

export interface LessonVerbDrillQuestion {
  readonly id: string;
  readonly kind: VerbDrillKind;
  readonly badgeLabel: string;
  readonly prompt: string;
  readonly audioText: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
}

export interface GroupedLessonVerbs {
  readonly all: readonly VerbConjugationItem[];
  readonly group1: readonly VerbConjugationItem[];
  readonly group2: readonly VerbConjugationItem[];
  readonly group3: readonly VerbConjugationItem[];
}

export function groupLessonVerbs(lessonId: number): GroupedLessonVerbs {
  const all = N5_VERB_CONJUGATIONS.filter((v) => v.lessonId === lessonId);
  return {
    all,
    group1: all.filter((v) => v.group === 1),
    group2: all.filter((v) => v.group === 2),
    group3: all.filter((v) => v.group === 3)
  };
}

function verbLabel(v: VerbConjugationItem): string {
  return formatJaWithKana(v.kanji, v.masu);
}

function buildWrongConjugations(
  v: VerbConjugationItem,
  targetForm: LessonTargetVerbForm,
  correct: string
): string[] {
  const stem = v.masu.replace(/ます$/, '');
  const pre = stem.slice(-1);
  const base = stem.slice(0, -1);
  const pool: string[] =
    targetForm === 'nai'
      ? [`${base}あない`, `${stem}ない`, `${base}わない`, `${stem}らない`]
      : targetForm === 'dict'
        ? [`${stem}る`, `${base}う`, `${base}く`, `${base}す`]
        : targetForm === 'tara'
          ? [`${v.te}ら`, `${v.dict}たら`, `${stem}たら`, `${v.nai}ら`]
          : targetForm === 'stem'
            ? [`${v.dict}たい`, `${v.te}たい`, `${v.masu}たい`, `${base}たい`]
            : targetForm === 'ta'
              ? [`${stem}た`, `${base}った`, `${base}いた`, `${base}んだ`]
              : [`${stem}て`, `${base}って`, `${base}いて`, `${base}んで`];
  const unique = Array.from(new Set(pool)).filter((x) => x !== correct && x.length > 1);
  const fallbacks = [
    `${stem}${pre === 'き' ? 'いで' : 'て'}`,
    v.masu,
    `${stem}らない`,
    `${base}す`
  ];
  for (const fb of fallbacks) {
    if (unique.length >= 3) break;
    if (fb !== correct && !unique.includes(fb)) unique.push(fb);
  }
  return unique.slice(0, 3);
}

function buildGroupQuestion(v: VerbConjugationItem): LessonVerbDrillQuestion {
  const hint = classifyVerbHint(v.masu);
  const form = getLessonFormFocus(v.lessonId);
  return {
    id: `grp-${v.id}`,
    kind: 'group',
    badgeLabel: '1. Nhận diện Nhóm từ',
    prompt: `Động từ 「${verbLabel(v)}」 (${v.meaningVi}) thuộc nhóm nào?`,
    audioText: v.masu,
    options: ['Nhóm I', 'Nhóm II', 'Nhóm III'],
    correctIndex: v.group - 1,
    explanationVi: `${v.noteVi ?? hint.tipVi} • ${form.formLabel}: ${getTargetFormDisplay(v, form.targetForm)}.`
  };
}

function buildMeaningQuestion(v: VerbConjugationItem, idx: number): LessonVerbDrillQuestion {
  const pool = N5_VERB_CONJUGATIONS.filter((o) => o.meaningVi !== v.meaningVi);
  const distractors: string[] = [];
  for (let i = 0; i < pool.length && distractors.length < 3; i++) {
    const candidate = pool[(i * 7 + idx * 5 + v.lessonId) % pool.length].meaningVi;
    if (!distractors.includes(candidate)) distractors.push(candidate);
  }
  const pos = (idx + v.lessonId) % 4;
  const options = [...distractors];
  options.splice(pos, 0, v.meaningVi);
  return {
    id: `mng-${v.id}`,
    kind: 'meaning',
    badgeLabel: '2. Nghĩa của động từ',
    prompt: `Động từ 「${verbLabel(v)}」 (Nhóm ${v.group}) có nghĩa là gì?`,
    audioText: v.masu,
    options,
    correctIndex: pos,
    explanationVi: `${verbLabel(v)} = ${v.meaningVi} • Thể て: ${v.te} • Thể ない: ${v.nai}.`
  };
}

function buildConjugationQuestion(
  v: VerbConjugationItem,
  focusForm: LessonTargetVerbForm,
  focusLabel: string,
  idx: number
): LessonVerbDrillQuestion {
  const resolvedForm =
    focusForm === 'plain' ? (['dict', 'nai', 'ta'] as const)[idx % 3] : focusForm;
  const askedLabel =
    focusForm === 'plain'
      ? resolvedForm === 'dict'
        ? 'Thể từ điển (Vる)'
        : resolvedForm === 'nai'
          ? 'Thể ない (Vない)'
          : 'Thể た (Vた)'
      : focusLabel;
  const expected =
    resolvedForm === 'tara'
      ? `${v.ta}ら`
      : resolvedForm === 'stem'
        ? `${v.masu.replace(/ます$/, '')}たい`
        : getTargetFormDisplay(v, resolvedForm);
  const wrongs = buildWrongConjugations(v, resolvedForm, expected);
  const pos = (idx * 3 + v.group) % 4;
  const options = [...wrongs];
  options.splice(pos, 0, expected);
  return {
    id: `cnj-${v.id}-${resolvedForm}`,
    kind: 'conjugate',
    badgeLabel: `3. Chia ${askedLabel}`,
    prompt: `Chia động từ 「${verbLabel(v)}」 (${v.meaningVi} • Nhóm ${v.group}) sang ${askedLabel}:`,
    audioText: expected,
    options,
    correctIndex: pos,
    explanationVi: `${v.masu} (Nhóm ${v.group}) → ${askedLabel}: 「${expected}」. ${v.noteVi ?? ''}`
  };
}

function buildGrammarApplyQuestions(lessonId: number): LessonVerbDrillQuestion[] {
  const curated = LESSON_GRAMMAR_APPLY_BANK[lessonId];
  if (curated && curated.length > 0) {
    return curated.map((c, idx) => {
      const correctOpt = c.options[c.correctIndex];
      const others = c.options.filter((_, i) => i !== c.correctIndex);
      const pos = (idx * 3 + lessonId) % 4;
      others.splice(pos, 0, correctOpt);
      return {
        id: c.id,
        kind: 'grammar-apply',
        badgeLabel: '4. Ứng dụng Ngữ pháp',
        prompt: c.prompt,
        audioText: c.audioText,
        options: others,
        correctIndex: pos,
        explanationVi: c.explanationVi
      };
    });
  }
  const guide = getLessonGuide(lessonId);
  return (guide?.grammarPoints ?? [])
    .filter((gp): gp is typeof gp & { drill: NonNullable<typeof gp.drill> } => Boolean(gp.drill))
    .slice(0, 2)
    .map((gp) => ({
      id: `gaf-${gp.id}`,
      kind: 'grammar-apply',
      badgeLabel: '4. Ứng dụng Ngữ pháp',
      prompt: `${gp.drill.promptVi} — ${gp.drill.promptJa}`,
      audioText: gp.examples[0]?.kana ?? gp.examples[0]?.ja ?? gp.pattern,
      options: gp.drill.options,
      correctIndex: gp.drill.correctIndex,
      explanationVi: gp.drill.hintVi
    }));
}

function pickBalancedVerbs(grouped: GroupedLessonVerbs, limit: number): VerbConjugationItem[] {
  const picked: VerbConjugationItem[] = [];
  const buckets = [grouped.group2, grouped.group3, grouped.group1];
  let round = 0;
  while (picked.length < Math.min(limit, grouped.all.length)) {
    let addedInRound = false;
    for (const b of buckets) {
      if (b[round]) {
        picked.push(b[round]);
        addedInRound = true;
        if (picked.length >= limit) break;
      }
    }
    if (!addedInRound) break;
    round++;
  }
  return picked;
}

/**
 * Generates an ordered 4-stage verb drill for a lesson: group classification, meanings, target form conjugation, and grammar application.
 */
export function buildLessonVerbDrillQuestions(lessonId: number): LessonVerbDrillQuestion[] {
  const grouped = groupLessonVerbs(lessonId);
  if (grouped.all.length === 0) return [];
  const focus = getLessonFormFocus(lessonId);
  const sample = pickBalancedVerbs(grouped, Math.min(6, grouped.all.length));

  const groupQs = sample.map(buildGroupQuestion);
  const meaningQs = pickBalancedVerbs(grouped, Math.min(5, grouped.all.length)).map(
    buildMeaningQuestion
  );
  const conjQs = focus.isConjugationLesson
    ? sample.map((v, i) => buildConjugationQuestion(v, focus.targetForm, focus.formLabel, i))
    : [];
  const grammarQs = buildGrammarApplyQuestions(lessonId);

  return [...groupQs, ...meaningQs, ...conjQs, ...grammarQs];
}
