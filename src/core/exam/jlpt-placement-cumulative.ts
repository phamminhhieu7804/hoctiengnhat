import { ALL_TRAP_DRILLS } from '../../data/grammar/trap-drills';
import { getLessonGuide } from '../../data/guides';
import { N5_CORE_KANJI_BY_LESSON } from '../../data/kanji';
import { ALL_READINGS } from '../../data/reading';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamPaper, ExamQuestion } from '../../types/exam';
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

function collectGrammarSampleForJump(
  lid: number,
  variant: number,
  grammarQuota: number,
  rng: () => number
): ExamQuestion[] {
  const guideDrills = (getLessonGuide(lid)?.grammarPoints ?? [])
    .filter((gp) => gp.drill)
    .map((gp) => ({
      id: `jmp-g-${gp.id}`,
      sectionLabel: `Ngữ pháp • Bài ${lid}`,
      format: 'choice' as const,
      prompt: `${gp.drill!.promptJa} (${gp.drill!.promptVi})`,
      options: gp.drill!.options,
      acceptedAnswers: [gp.drill!.options[gp.drill!.correctIndex]],
      canonicalDisplay: gp.drill!.options[gp.drill!.correctIndex],
      explanationVi: `${gp.pattern}: ${gp.drill!.hintVi}`
    }));
  const wb = buildWorkbookQuestionsForLesson(lid, grammarQuota, variant, rng);
  const verbs = buildVerbFormQuestionsForLesson(lid, lid >= 14 ? 1 : 0, variant, rng);
  const traps = ALL_TRAP_DRILLS.filter((d) => d.lessonId === lid)
    .slice(0, 1)
    .map((st) => ({
      id: `jmp-trap-${st.id}`,
      sectionLabel: `${st.kind === 'star-sort' ? 'Sắp xếp ★' : 'Bẫy JLPT'} • Bài ${lid}`,
      format: 'choice' as const,
      prompt: `${st.promptVi} (${st.promptJa})`,
      options: st.options,
      acceptedAnswers: [st.options[st.correctIndex]],
      canonicalDisplay: st.options[st.correctIndex],
      explanationVi: st.explanationVi
    }));
  return [...shuffleArray(guideDrills, rng).slice(0, 1), ...wb, ...verbs, ...traps];
}

function collectLessonSampleForJump(
  lid: number,
  variant: number,
  vocabQuota: number,
  grammarQuota: number,
  rng: () => number
): { vocabQs: ExamQuestion[]; kanjiQs: ExamQuestion[]; grammarQs: ExamQuestion[] } {
  const lessonVocab = shuffleArray(
    ALL_VOCAB.filter((v) => v.lessonId === lid),
    rng
  );
  const distractPool = ALL_VOCAB.filter((v) => v.lessonId <= Math.max(2, lid));
  const kanjiVocab = lessonVocab.filter(
    (v) => hasKanjiChar(stripBracketHint(v.kanji ?? '')) && stripBracketHint(v.kana).length > 0
  );
  const vocabQs: ExamQuestion[] = [
    ...lessonVocab
      .slice(0, vocabQuota)
      .map((v, i) => buildVocabMeaningQuestion(v, distractPool, `jmp-vm-${lid}-${v.id}`, i)),
    ...kanjiVocab
      .slice(0, Math.max(1, vocabQuota - 1))
      .map((v, i) => buildVocabReadingQuestion(v, `jmp-vr-${lid}-${v.id}`, i + variant))
  ];
  const coreChars = shuffleArray(N5_CORE_KANJI_BY_LESSON[lid] ?? [], rng);
  const used = new Set<string>();
  const m2 = coreChars
    .slice(0, 2)
    .map((ch, i) =>
      buildMondai2ForKanjiChar(ch, lid, coreChars, `jmp-kj-${lid}-${ch}`, i, used, variant)
    )
    .filter((q): q is ExamQuestion => q !== null);
  const kw = buildKanjiWorkbookQuestionsForLesson(lid, 1, variant, rng);
  return {
    vocabQs,
    kanjiQs: [...m2, ...kw],
    grammarQs: collectGrammarSampleForJump(lid, variant, grammarQuota, rng)
  };
}

function pickReadingSamplesForJump(
  fromLid: number,
  toLid: number,
  rng: () => number
): ExamQuestion[] {
  const candidates = ALL_READINGS.filter((r) => r.lessonId >= fromLid && r.lessonId <= toLid);
  if (candidates.length === 0) return [];
  const pickedPassages =
    candidates.length <= 2
      ? candidates
      : [candidates[Math.floor(candidates.length / 2)], candidates[candidates.length - 1]];
  const out: ExamQuestion[] = [];
  for (const passage of pickedPassages) {
    const body = passage.paragraphsJa.join('\n');
    const qs = shuffleArray(passage.questions, rng).slice(0, 2);
    for (const rq of qs) {
      out.push({
        id: `jmp-read-${rq.id}`,
        sectionLabel: `Đọc hiểu • Bài ${passage.lessonId}`,
        format: 'choice',
        prompt: `【${passage.titleVi}】 ${body}\n\nCâu hỏi: ${rq.promptJa}`,
        options: rq.options,
        acceptedAnswers: [rq.options[rq.correctIndex]],
        canonicalDisplay: rq.options[rq.correctIndex],
        explanationVi: rq.explanationVi
      });
    }
  }
  return out;
}

/**
 * Builds a single cumulative skip-ahead placement exam covering every lesson from `fromLesson` to `targetLesson - 1`.
 */
export function buildCumulativePlacementExam(
  fromLesson: number,
  targetLesson: number,
  variant: number = 0
): ExamPaper {
  const start = Math.max(1, Math.min(24, fromLesson));
  const goal = Math.max(start + 1, Math.min(25, targetLesson));
  const end = goal - 1;
  const span = end - start + 1;
  const rng = createSeededRng(start * 997 + goal * 313 + (variant + 1) * 4099);

  const vocabQuota = span <= 4 ? 3 : span <= 10 ? 2 : 1;
  const grammarQuota = span <= 5 ? 3 : span <= 12 ? 2 : 1;

  const vocabAll: ExamQuestion[] = [];
  const kanjiAll: ExamQuestion[] = [];
  const grammarAll: ExamQuestion[] = [];
  for (let lid = start; lid <= end; lid++) {
    const part = collectLessonSampleForJump(lid, variant, vocabQuota, grammarQuota, rng);
    vocabAll.push(...part.vocabQs);
    kanjiAll.push(...part.kanjiQs);
    grammarAll.push(...part.grammarQs);
  }
  const readingAll = pickReadingSamplesForJump(start, end, rng);
  const questions = shuffleSectionedQuestions(
    [vocabAll.slice(0, 20), kanjiAll.slice(0, 14), grammarAll.slice(0, 20), readingAll.slice(0, 4)],
    rng
  );

  return {
    id: `exam-jump-${start}-to-${goal}-v${variant}`,
    lessonId: end,
    category: 'placement-jlpt',
    title: `Thi Vượt Cấp Tổng Hợp (Bài ${start} → Bài ${end} • Mở khóa Bài ${goal}) • Mã đề #${variant + 1}`,
    subtitle: `Tổng hợp Từ vựng, Chữ Hán, Sách BT Ngữ pháp, Động từ & Đọc hiểu Bài ${start}–${end} • Đạt ≥ 85% mở khóa thẳng Bài ${goal}`,
    maxScore: questions.length,
    passScore: Math.ceil(questions.length * 0.85),
    timeLimitMinutes: Math.min(90, Math.max(45, questions.length)),
    proctored: true,
    targetUnlockLesson: goal,
    placementVariant: variant,
    questions
  };
}
