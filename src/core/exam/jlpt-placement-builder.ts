import { ALL_TRAP_DRILLS } from '../../data/grammar/trap-drills';
import { getLessonGuide } from '../../data/guides';
import { KANJI_DICTIONARY } from '../../data/kanji';
import { ALL_READINGS } from '../../data/reading';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamPaper, ExamQuestion } from '../../types/exam';
import { hasKanjiChar } from '../grader/format-term';
import {
  buildKanjiRecognitionQuestion,
  buildVocabMeaningQuestion,
  buildVocabReadingQuestion
} from './jlpt-n5-generator';

function collectUniqueScopedKanji(maxLesson: number): string[] {
  const seen = new Set<string>();
  const validSet = new Set(KANJI_DICTIONARY.map((k) => k.char));
  for (const v of ALL_VOCAB) {
    if (v.lessonId > maxLesson) continue;
    const text = [v.kanji ?? '', ...(v.altJapanese ?? [])].join('');
    for (const ch of text) {
      if (validSet.has(ch) && !seen.has(ch)) seen.add(ch);
    }
  }
  return [...seen];
}

function buildGrammarAndReadingPart(maxLesson: number): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  for (let lid = 1; lid <= maxLesson; lid++) {
    const g = getLessonGuide(lid);
    if (!g) continue;
    for (const gp of g.grammarPoints) {
      if (!gp.drill) continue;
      out.push({
        id: `pl-g-${gp.id}`,
        sectionLabel: `Ngữ pháp • Bài ${lid}`,
        format: 'choice',
        prompt: `${gp.drill.promptJa} (${gp.drill.promptVi})`,
        options: gp.drill.options,
        acceptedAnswers: [gp.drill.options[gp.drill.correctIndex]],
        canonicalDisplay: gp.drill.options[gp.drill.correctIndex],
        explanationVi: `${gp.pattern}: ${gp.drill.hintVi}`
      });
    }
  }
  for (const st of ALL_TRAP_DRILLS.filter(
    (s) => s.kind === 'star-sort' && s.lessonId <= maxLesson
  )) {
    const starText = st.options[st.correctIndex];
    out.push({
      id: `pl-star-${st.id}`,
      sectionLabel: `Sắp xếp ★ • Bài ${st.lessonId}`,
      format: 'choice',
      prompt: `${st.promptVi} — ${st.promptJa}`,
      options: st.options,
      acceptedAnswers: [starText],
      canonicalDisplay: starText,
      explanationVi: st.explanationVi
    });
  }
  for (const p of ALL_READINGS.filter((r) => r.lessonId <= maxLesson)) {
    const rq = p.questions[0];
    if (!rq) continue;
    out.push({
      id: `pl-read-${p.id}`,
      sectionLabel: `Đọc hiểu • Bài ${p.lessonId}`,
      format: 'choice',
      prompt: `【${p.titleVi}】 ${p.paragraphsJa.join('\n')}\n\nCâu hỏi: ${rq.promptJa}`,
      options: rq.options,
      acceptedAnswers: [rq.options[rq.correctIndex]],
      canonicalDisplay: rq.options[rq.correctIndex],
      explanationVi: rq.explanationVi
    });
  }
  return out;
}

/**
 * Generates the FULL Placement Unlock JLPT Exam (no Listening) covering 100% of unique vocabulary, 100% of Kanji, and all JLPT grammar/star/reading points from Lesson 1 through targetLessonId - 1.
 */
export function buildFullPlacementExam(targetLessonId: number): ExamPaper {
  const target = Math.max(2, Math.min(25, targetLessonId));
  const upToLesson = target - 1;
  const scopedVocab = ALL_VOCAB.filter((v) => v.lessonId <= upToLesson);
  const kanjiChars = collectUniqueScopedKanji(upToLesson);

  const vocabQs = scopedVocab.map((v, i) =>
    hasKanjiChar(v.kanji) && i % 2 === 1
      ? buildVocabReadingQuestion(v, `pl-vr-${v.id}`, i)
      : buildVocabMeaningQuestion(v, scopedVocab, `pl-vm-${v.id}`, i)
  );
  const kanjiQs = kanjiChars
    .map((ch, i) => buildKanjiRecognitionQuestion(ch, kanjiChars, `pl-kj-${ch}`, i))
    .filter((x): x is ExamQuestion => x !== null);
  const grammarReadingQs = buildGrammarAndReadingPart(upToLesson);

  const questions = [...vocabQs, ...kanjiQs, ...grammarReadingQs];
  return {
    id: `exam-placement-to-l${target}`,
    lessonId: 102,
    category: 'placement-jlpt',
    title: `Kiểm Tra Vượt Cấp JLPT để chọn học Bài ${target}`,
    subtitle: `Phủ FULL 100% Từ vựng (${vocabQs.length} từ) + Chữ Hán (${kanjiQs.length} chữ) + Ngữ pháp & Đọc hiểu Bài 1→${upToLesson} (Không Nghe • Đạt ≥ 85%)`,
    maxScore: questions.length,
    passScore: Math.ceil(questions.length * 0.85),
    timeLimitMinutes: Math.max(25, Math.min(105, Math.round(questions.length * 0.35))),
    proctored: true,
    targetUnlockLesson: target,
    questions
  };
}
