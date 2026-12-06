import { ALL_TRAP_DRILLS } from '../../data/grammar/trap-drills';
import { getLessonGuide } from '../../data/guides';
import { KANJI_DICTIONARY } from '../../data/kanji';
import { ALL_READINGS } from '../../data/reading';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamPaper, ExamQuestion } from '../../types/exam';
import type { LessonProgress } from '../../types/progress';
import { hasKanjiChar } from '../grader/format-term';
import { buildVocabMeaningQuestion, buildVocabReadingQuestion } from './jlpt-n5-generator';
import { buildMondai2ForKanjiChar } from './jlpt-mondai2-kanji';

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
  const seen = new Set<string>();
  const validSet = new Set(KANJI_DICTIONARY.map((k) => k.char));
  const coreChars = getLessonGuide(lessonId)?.coreKanjiChars ?? [];
  for (const ch of coreChars) if (validSet.has(ch)) seen.add(ch);
  for (const v of ALL_VOCAB) {
    if (v.lessonId !== lessonId) continue;
    const text = [v.kanji ?? '', ...(v.altJapanese ?? [])].join('');
    for (const ch of text) if (validSet.has(ch)) seen.add(ch);
  }
  return [...seen];
}

function buildLessonGrammarAndTrapQuestions(lessonId: number): ExamQuestion[] {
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
  return out;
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

/**
 * Generates a focused, full-coverage JLPT exam (no Listening) for a single lesson:
 * 100% of that lesson's vocabulary, 100% of its Kanji, and all of its grammar/★/reading drills.
 */
export function buildLessonPlacementExam(lessonId: number, goalTargetLesson?: number): ExamPaper {
  const lid = Math.max(1, Math.min(25, lessonId));
  const lessonVocab = ALL_VOCAB.filter((v) => v.lessonId === lid);
  const distractPool = ALL_VOCAB.filter((v) => v.lessonId <= Math.max(2, lid));
  const kanjiChars = collectLessonUniqueKanji(lid);

  const vocabQs = lessonVocab.map((v, i) =>
    hasKanjiChar(v.kanji) && i % 2 === 1
      ? buildVocabReadingQuestion(v, `pl${lid}-vr-${v.id}`, i)
      : buildVocabMeaningQuestion(v, distractPool, `pl${lid}-vm-${v.id}`, i)
  );
  const usedKanjiWords = new Set<string>();
  const kanjiQs = kanjiChars
    .map((ch, i) =>
      buildMondai2ForKanjiChar(ch, lid, kanjiChars, `pl${lid}-kj-${ch}`, i, usedKanjiWords)
    )
    .filter((x): x is ExamQuestion => x !== null);
  const grammarQs = buildLessonGrammarAndTrapQuestions(lid);
  const readingQs = buildLessonReadingQuestions(lid);

  const questions = [...vocabQs, ...kanjiQs, ...grammarQs, ...readingQs];
  return {
    id: `exam-placement-lesson-${lid}`,
    lessonId: lid,
    category: 'placement-jlpt',
    title: `Test Đầy Đủ Bài ${lid} (Mở khóa lộ trình${goalTargetLesson ? ` → Bài ${goalTargetLesson}` : ''})`,
    subtitle: `Phủ 100% Từ vựng (${vocabQs.length} từ) + Chữ Hán (${kanjiQs.length} chữ) + Ngữ pháp & Đọc hiểu Bài ${lid} (Đạt ≥ 85%)`,
    maxScore: questions.length,
    passScore: Math.ceil(questions.length * 0.85),
    timeLimitMinutes: Math.max(20, Math.round(questions.length * 0.6)),
    proctored: true,
    placementSourceLesson: lid,
    placementGoalLesson: goalTargetLesson,
    questions
  };
}
