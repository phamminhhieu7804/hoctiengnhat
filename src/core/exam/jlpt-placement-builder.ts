import { LESSON_EXAMS } from '../../data/exams';
import { ALL_TRAP_DRILLS } from '../../data/grammar/trap-drills';
import { getLessonGuide } from '../../data/guides';
import { N5_CORE_KANJI, N5_CORE_KANJI_BY_LESSON } from '../../data/kanji';
import { ALL_READINGS } from '../../data/reading';
import { ALL_SENTENCES } from '../../data/sentences';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamPaper, ExamQuestion } from '../../types/exam';
import type { LessonProgress } from '../../types/progress';
import { hasKanjiChar, stripBracketHint } from '../grader/format-term';
import { createSeededRng, shuffleArray } from '../session/shuffle';
import { shuffleSectionedQuestions } from './exam-shuffler';
import { buildMondai2ForKanjiChar } from './jlpt-mondai2-kanji';
import { buildVocabMeaningQuestion, buildVocabReadingQuestion } from './jlpt-n5-generator';
import {
  buildKanjiWorkbookQuestionsForLesson,
  buildVerbFormQuestionsForLesson,
  buildWorkbookQuestionsForLesson
} from './jlpt-placement-helpers';

export { buildCumulativePlacementExam } from './jlpt-placement-cumulative';

export interface PlacementLessonStatus {
  readonly lessonId: number;
  readonly passed: boolean;
}

export interface PlacementChecklistSummary {
  readonly goalTargetLesson: number;
  readonly items: readonly PlacementLessonStatus[];
  readonly passedCount: number;
  readonly totalRequired: number;
  readonly nextLessonId: number | null;
  readonly allPassed: boolean;
}

export function isLessonMasteredForPlacement(
  lessonId: number,
  passedLessonTestIds: readonly number[],
  lessonProgress: Readonly<Record<number, LessonProgress>>
): boolean {
  return (
    passedLessonTestIds.includes(lessonId) || Boolean(lessonProgress[lessonId]?.passedFullLesson)
  );
}

/**
 * Computes the highest lesson (1..25) unlocked sequentially by passing every preceding lesson.
 */
export function computeContiguousUnlockedLesson(
  passedLessonTestIds: readonly number[],
  lessonProgress: Readonly<Record<number, LessonProgress>>
): number {
  let unlocked = 1;
  while (
    unlocked < 25 &&
    isLessonMasteredForPlacement(unlocked, passedLessonTestIds, lessonProgress)
  ) {
    unlocked++;
  }
  return unlocked;
}

/**
 * Builds the 1..N-1 prerequisite checklist needed to unlock targetLessonId.
 */
export function getPlacementChecklist(
  passedLessonTestIds: readonly number[],
  lessonProgress: Readonly<Record<number, LessonProgress>>,
  targetLessonId: number
): PlacementChecklistSummary {
  const goal = Math.max(2, Math.min(25, targetLessonId));
  const items: PlacementLessonStatus[] = [];
  for (let lid = 1; lid < goal; lid++) {
    items.push({
      lessonId: lid,
      passed: isLessonMasteredForPlacement(lid, passedLessonTestIds, lessonProgress)
    });
  }
  const passedCount = items.filter((i) => i.passed).length;
  const next = items.find((i) => !i.passed)?.lessonId ?? null;
  return {
    goalTargetLesson: goal,
    items,
    passedCount,
    totalRequired: items.length,
    nextLessonId: next,
    allPassed: next === null
  };
}

function collectLessonUniqueKanji(lessonId: number): string[] {
  const seen = new Set<string>(N5_CORE_KANJI_BY_LESSON[lessonId] ?? []);
  const learnedKanji = new Set(
    N5_CORE_KANJI.filter((k) => k.lessonIds.some((id) => id <= lessonId)).map((k) => k.char)
  );
  for (const v of ALL_VOCAB) {
    if (v.lessonId !== lessonId) continue;
    const clean = stripBracketHint(v.kanji ?? '');
    for (const ch of clean) {
      if (learnedKanji.has(ch)) seen.add(ch);
    }
  }
  return [...seen];
}

function buildCuratedGrammarQuestions(lessonId: number, rng: () => number): ExamQuestion[] {
  const bankQs = LESSON_EXAMS.filter((e) => e.lessonId === lessonId)
    .flatMap((e) => e.questions)
    .filter((q) => q.format !== 'kanji-reading');
  const pickedBank = shuffleArray(bankQs, rng)
    .slice(0, 4)
    .map((q) => ({ ...q, id: `pl-bank-${q.id}` }));
  const lessonSents = shuffleArray(
    ALL_SENTENCES.filter((s) => s.lessonId === lessonId),
    rng
  );
  const equivQs: ExamQuestion[] = lessonSents.slice(0, 3).map((s, i) => {
    const opts = [s.canonicalJa];
    for (let j = 1; j < lessonSents.length && opts.length < 4; j++) {
      const alt = lessonSents[(i + j) % lessonSents.length].canonicalJa;
      if (!opts.includes(alt)) opts.push(alt);
    }
    return {
      id: `pl${lessonId}-m4-${s.id}`,
      sectionLabel: `Mondai 4 (Câu tương đương) • Bài ${lessonId}`,
      format: 'choice',
      prompt: `Chọn câu tiếng Nhật diễn đạt đúng nghĩa: "${s.promptVi}"`,
      options: shuffleArray(opts, rng),
      acceptedAnswers: [s.canonicalJa],
      canonicalDisplay: s.canonicalJa,
      explanationVi: `${s.canonicalJa} (${s.canonicalKana}) = ${s.promptVi}.`
    };
  });
  return [...pickedBank, ...equivQs];
}

function buildLessonGrammarAndTrapQuestions(
  lessonId: number,
  variant: number,
  rng: () => number
): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  const guide = getLessonGuide(lessonId);
  for (const gp of guide?.grammarPoints ?? []) {
    if (!gp.drill) continue;
    out.push({
      id: `pl-g-${gp.id}`,
      sectionLabel: `Ngữ pháp • Bài ${lessonId}`,
      format: 'choice',
      prompt: `${gp.drill.promptJa} (${gp.drill.promptVi})`,
      options: gp.drill.options,
      acceptedAnswers: [gp.drill.options[gp.drill.correctIndex]],
      canonicalDisplay: gp.drill.options[gp.drill.correctIndex],
      explanationVi: `${gp.pattern}: ${gp.drill.hintVi}`
    });
  }
  for (const st of ALL_TRAP_DRILLS.filter((d) => d.lessonId === lessonId)) {
    const ans = st.options[st.correctIndex];
    out.push({
      id: `pl-trap-${st.id}`,
      sectionLabel: `${st.kind === 'star-sort' ? 'Sắp xếp ★' : 'Bẫy JLPT'} • Bài ${lessonId}`,
      format: 'choice',
      prompt: `${st.promptVi} — ${st.promptJa}`,
      options: st.options,
      acceptedAnswers: [ans],
      canonicalDisplay: ans,
      explanationVi: st.explanationVi
    });
  }
  return [
    ...out,
    ...buildWorkbookQuestionsForLesson(lessonId, 6, variant, rng),
    ...buildVerbFormQuestionsForLesson(lessonId, 4, variant, rng),
    ...buildCuratedGrammarQuestions(lessonId, rng)
  ];
}

function buildLessonReadingQuestions(lessonId: number): ExamQuestion[] {
  const passage = ALL_READINGS.find((r) => r.lessonId === lessonId);
  if (!passage) return [];
  const body = passage.paragraphsJa.join('\n');
  return passage.questions.map((rq, idx) => ({
    id: `pl-read-${passage.id}-${idx}`,
    sectionLabel: `Đọc hiểu • Bài ${lessonId}`,
    format: 'choice' as const,
    prompt: `【${passage.titleVi}】 ${body}\n\nCâu hỏi: ${rq.promptJa}`,
    options: rq.options,
    acceptedAnswers: [rq.options[rq.correctIndex]],
    canonicalDisplay: rq.options[rq.correctIndex],
    explanationVi: rq.explanationVi
  }));
}

function buildLessonVocabAndKanji(lid: number, variant: number, rng: () => number) {
  const lessonVocab = ALL_VOCAB.filter((v) => v.lessonId === lid);
  const distractPool = ALL_VOCAB.filter((v) => v.lessonId <= Math.max(2, lid));
  const kanjiChars = shuffleArray(collectLessonUniqueKanji(lid), rng);
  const vocabReadQs = lessonVocab
    .filter(
      (v) => hasKanjiChar(stripBracketHint(v.kanji ?? '')) && stripBracketHint(v.kana).length > 0
    )
    .map((v, i) => buildVocabReadingQuestion(v, `pl${lid}-vr-${v.id}`, i + variant * 3));
  const vocabMeaningQs = lessonVocab.map((v, i) =>
    buildVocabMeaningQuestion(v, distractPool, `pl${lid}-vm-${v.id}`, i + variant * 5)
  );
  const usedKanjiWords = new Set<string>();
  const kanjiM2Qs = kanjiChars
    .slice(0, 14)
    .map((ch, i) =>
      buildMondai2ForKanjiChar(
        ch,
        lid,
        kanjiChars,
        `pl${lid}-kj-${ch}`,
        i + variant,
        usedKanjiWords,
        variant
      )
    )
    .filter((x): x is ExamQuestion => x !== null);
  const kanjiWbQs = buildKanjiWorkbookQuestionsForLesson(lid, 6, variant, rng);
  return { vocabReadQs, vocabMeaningQs, kanjiQs: [...kanjiM2Qs, ...kanjiWbQs] };
}

/**
 * Generates a full-coverage, strictly scoped JLPT-format exam for a single lesson:
 * 100% vocab meanings & readings, core Kanji + Bài Tập Chữ Hán, Sách BT Ngữ pháp, Verbs, Traps & Reading.
 */
export function buildLessonPlacementExam(
  lessonId: number,
  goalTargetLesson?: number,
  variant: number = 0
): ExamPaper {
  const lid = Math.max(1, Math.min(25, lessonId));
  const rng = createSeededRng(lid * 1301 + (variant + 1) * 7919);
  const { vocabReadQs, vocabMeaningQs, kanjiQs } = buildLessonVocabAndKanji(lid, variant, rng);
  const grammarQs = buildLessonGrammarAndTrapQuestions(lid, variant, rng);
  const readingQs = buildLessonReadingQuestions(lid);
  const questions = shuffleSectionedQuestions(
    [vocabReadQs, kanjiQs, vocabMeaningQs, grammarQs, readingQs],
    rng
  );
  const goalTxt = goalTargetLesson ? ` → Bài ${goalTargetLesson}` : '';
  return {
    id: variant === 0 ? `exam-placement-lesson-${lid}` : `exam-placement-lesson-${lid}-v${variant}`,
    lessonId: lid,
    category: 'placement-jlpt',
    title: `Test Đầy Đủ Bài ${lid} (Mở khóa lộ trình${goalTxt}) • Mã đề #${variant + 1}`,
    subtitle: `Phủ 100% Từ vựng (${vocabMeaningQs.length} nghĩa + ${vocabReadQs.length} đọc) + Chữ Hán (${kanjiQs.length} câu) + BT Ngữ pháp & Đọc hiểu Bài ${lid} • Đã xáo`,
    maxScore: questions.length,
    passScore: Math.ceil(questions.length * 0.85),
    timeLimitMinutes: 90,
    proctored: true,
    placementSourceLesson: lid,
    placementGoalLesson: goalTargetLesson,
    placementVariant: variant,
    questions
  };
}
