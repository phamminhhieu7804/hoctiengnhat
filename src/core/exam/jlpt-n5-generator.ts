import { ALL_TRAP_DRILLS } from '../../data/grammar/trap-drills';
import { getLessonGuide } from '../../data/guides';
import { ALL_READINGS } from '../../data/reading';
import { ALL_SENTENCES } from '../../data/sentences';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamPaper, ExamQuestion } from '../../types/exam';
import type { VocabItem } from '../../types/vocab';
import { formatJaWithKana, hasKanjiChar, stripBracketHint } from '../grader/format-term';
import { createSeededRng, shuffleArray } from '../session/shuffle';
import {
  findMaskedReadingSentence,
  shuffleQuestionOptions,
  shuffleSectionedQuestions
} from './exam-shuffler';
import { buildMondai2FromVocab } from './jlpt-mondai2-kanji';

export const MOCK_EXAM_SET_COUNT = 15;

const PHONETIC_SWAPS: ReadonlyArray<[string, string]> = [
  ['きゅう', 'く'],
  ['く', 'きゅう'],
  ['しゃ', 'しゅ'],
  ['しゃ', 'しょ'],
  ['きゃ', 'きゅ'],
  ['っ', 'つ'],
  ['ょう', 'ょ'],
  ['ゅう', 'ゅ'],
  ['おう', 'お'],
  ['が', 'か'],
  ['だ', 'た'],
  ['じ', 'し'],
  ['づ', 'つ'],
  ['ば', 'は']
];

function collectRealKanaPool(reading: string): string[] {
  const pool: string[] = [];
  for (const v of ALL_VOCAB) {
    const k = stripBracketHint(v.kana).trim();
    if (!k || k === reading || /[～〜・\s()/]/.test(k)) continue;
    if (!pool.includes(k)) pool.push(k);
  }
  return pool;
}

function makePhoneticDistractors(reading: string, seed: number): string[] {
  const realPool = collectRealKanaPool(reading);
  const similarLen = realPool.filter(
    (k) =>
      Math.abs(k.length - reading.length) <= 1 &&
      (k[0] === reading[0] || k.slice(-1) === reading.slice(-1))
  );
  const out: string[] = [];
  for (let i = 0; i < similarLen.length && out.length < 2; i++) {
    const pick = similarLen[(seed * 3 + i * 5) % similarLen.length];
    if (!out.includes(pick)) out.push(pick);
  }
  for (let i = 0; i < PHONETIC_SWAPS.length && out.length < 3; i++) {
    const [a, b] = PHONETIC_SWAPS[(i + seed) % PHONETIC_SWAPS.length];
    if (reading.includes(a)) {
      const mut = reading.replace(a, b);
      if (mut !== reading && !out.includes(mut)) out.push(mut);
    }
  }
  for (let i = 0; i < realPool.length && out.length < 3; i++) {
    const fallback = realPool[(seed * 13 + i * 17) % realPool.length];
    if (!out.includes(fallback)) out.push(fallback);
  }
  return out.slice(0, 3);
}

export function buildVocabReadingQuestion(v: VocabItem, id: string, idx: number): ExamQuestion {
  const cleanKana = stripBracketHint(v.kana);
  const cleanKanji = v.kanji ? stripBracketHint(v.kanji) : cleanKana;
  const wrongs = makePhoneticDistractors(cleanKana, idx);
  const pos = (idx + v.lessonId) % 4;
  const opts = [...wrongs];
  opts.splice(pos, 0, cleanKana);
  const sentencePrompt = findMaskedReadingSentence(cleanKanji, cleanKana, v.lessonId);
  return {
    id,
    sectionLabel: 'Từ vựng • Mondai 1 (Đọc Kanji)',
    format: 'choice',
    prompt: sentencePrompt ?? `Từ 【${cleanKanji}】 (${v.meaningVi}) đọc Hiragana là gì?`,
    options: opts,
    acceptedAnswers: [cleanKana],
    canonicalDisplay: formatJaWithKana(v.kanji, v.kana),
    explanationVi: `${formatJaWithKana(v.kanji, v.kana)} — nghĩa: "${v.meaningVi}".`
  };
}

function buildKanjiOrKanaBadge(v: VocabItem): string {
  const cleanKana = stripBracketHint(v.kana);
  const cleanKanji = v.kanji ? stripBracketHint(v.kanji) : '';
  if (cleanKanji && cleanKanji !== cleanKana && hasKanjiChar(cleanKanji)) {
    return `【${cleanKanji}】 (${cleanKana})`;
  }
  return `【${cleanKana}】`;
}

function hasMeaningOverlap(a: VocabItem, b: VocabItem): boolean {
  const setA = new Set(a.acceptedMeaningsVi.map((m) => m.toLowerCase()));
  return b.acceptedMeaningsVi.some((m) => setA.has(m.toLowerCase()));
}

export function buildVocabMeaningQuestion(
  v: VocabItem,
  pool: readonly VocabItem[],
  id: string,
  idx: number
): ExamQuestion {
  const label = formatJaWithKana(v.kanji, v.kana);
  const safePool = pool.filter((c) => c.id !== v.id && !hasMeaningOverlap(v, c));
  const distractSource = safePool.length >= 3 ? safePool : pool;
  const wrongs: string[] = [];
  for (let i = 0; i < distractSource.length && wrongs.length < 3; i++) {
    const candidate =
      distractSource[(i * 11 + idx * 7 + v.lessonId) % distractSource.length].meaningVi;
    if (candidate !== v.meaningVi && !wrongs.includes(candidate)) wrongs.push(candidate);
  }
  while (wrongs.length < 3) wrongs.push(`Nghĩa khác #${wrongs.length + 1}`);
  const pos = (idx * 3 + v.lessonId) % 4;
  const opts = [...wrongs];
  opts.splice(pos, 0, v.meaningVi);
  return {
    id,
    sectionLabel: 'Từ vựng • Mondai 3 (Nghĩa & Ngữ cảnh)',
    format: 'choice',
    prompt: `Ghi hoặc chọn nghĩa đúng của từ ${buildKanjiOrKanaBadge(v)}:`,
    options: opts,
    acceptedAnswers: [v.meaningVi],
    acceptedMeaningVi: [v.meaningVi, ...v.acceptedMeaningsVi],
    canonicalDisplay: `${label} = ${v.meaningVi}`,
    explanationVi: `${label} nghĩa là "${v.meaningVi}" (Bài ${v.lessonId}).`
  };
}

function buildSentenceEquivQuestions(
  maxLesson: number,
  setIdx: number,
  count: number,
  rng: () => number
): ExamQuestion[] {
  const sentences = shuffleArray(
    ALL_SENTENCES.filter((s) => s.lessonId <= maxLesson),
    rng
  );
  return sentences.slice(0, count).map((s, i) => {
    const opts = [s.canonicalJa];
    for (let j = 1; j < sentences.length && opts.length < 4; j++) {
      const alt = sentences[(i + j * 5) % sentences.length].canonicalJa;
      if (!opts.includes(alt)) opts.push(alt);
    }
    return {
      id: `n5s${setIdx}-m4-${i}`,
      sectionLabel: 'Từ vựng • Mondai 4 (Câu tương đương)',
      format: 'choice' as const,
      prompt: `Chọn câu tiếng Nhật diễn đạt đúng nghĩa: "${s.promptVi}"`,
      options: shuffleArray(opts, rng),
      acceptedAnswers: [s.canonicalJa],
      canonicalDisplay: s.canonicalJa,
      explanationVi: `${s.canonicalJa} (${s.canonicalKana}) = ${s.promptVi} (Bài ${s.lessonId}).`
    };
  });
}

function buildReadingDrills(maxLesson: number, setIdx: number, rng: () => number): ExamQuestion[] {
  return shuffleArray(
    ALL_READINGS.filter((r) => r.lessonId <= maxLesson),
    rng
  )
    .slice(0, 4)
    .map((p, i) => {
      const rq = p.questions[(setIdx + i) % p.questions.length];
      return {
        id: `n5s${setIdx}-r-${i}`,
        sectionLabel: 'Đọc hiểu • Mondai 4–6 (Đọc hiểu)',
        format: 'choice' as const,
        prompt: `【${p.titleVi} — Bài ${p.lessonId}】 ${p.paragraphsJa.join('\n')}\n\nCâu hỏi: ${rq.promptJa} (${rq.promptVi})`,
        options: rq.options,
        acceptedAnswers: [rq.options[rq.correctIndex]],
        canonicalDisplay: rq.options[rq.correctIndex],
        explanationVi: rq.explanationVi
      };
    });
}

function buildGrammarAndReadingSections(
  maxLesson: number,
  setIdx: number,
  rng: () => number
): ExamQuestion[][] {
  const gpList = [];
  for (let lid = 1; lid <= maxLesson; lid++) {
    const g = getLessonGuide(lid);
    if (g) for (const gp of g.grammarPoints) if (gp.drill) gpList.push(gp);
  }
  const grammarQs = shuffleArray(gpList, rng)
    .slice(0, 9)
    .map((gp, i) => {
      const d = gp.drill!;
      return {
        id: `n5s${setIdx}-g1-${i}`,
        sectionLabel: 'Ngữ pháp • Mondai 1 (Chọn ngữ pháp)',
        format: 'choice' as const,
        prompt: `${d.promptJa} (${d.promptVi})`,
        options: d.options,
        acceptedAnswers: [d.options[d.correctIndex]],
        canonicalDisplay: d.options[d.correctIndex],
        explanationVi: `${gp.pattern}: ${d.hintVi}`
      };
    });
  const starQs = shuffleArray(
    ALL_TRAP_DRILLS.filter((d) => d.kind === 'star-sort' && d.lessonId <= maxLesson),
    rng
  )
    .slice(0, 4)
    .map((st, i) => ({
      id: `n5s${setIdx}-g2-${i}`,
      sectionLabel: 'Ngữ pháp • Mondai 2 (Sắp xếp câu ★)',
      format: 'choice' as const,
      prompt: `${st.promptVi} — ${st.promptJa}`,
      options: st.options,
      acceptedAnswers: [st.options[st.correctIndex]],
      canonicalDisplay: st.options[st.correctIndex],
      explanationVi: st.explanationVi
    }));
  return [grammarQs, starQs, buildReadingDrills(maxLesson, setIdx, rng)];
}

function buildSingleMockPaper(clamped: number, setIdx: number, mixSeed: number): ExamPaper {
  const rng = createSeededRng(clamped * 1009 + setIdx * 7919 + mixSeed * 31337);
  const scoped = ALL_VOCAB.filter((v) => v.lessonId <= clamped);
  const kanjiV = shuffleArray(
    scoped.filter((v) => v.kanji && /[\u4e00-\u9faf]/.test(v.kanji)),
    rng
  );
  const m1 = kanjiV
    .slice(0, 7)
    .map((v, i) => buildVocabReadingQuestion(v, `n5s${setIdx}-m1-${i}`, setIdx * 10 + i));
  const m2 = shuffleArray(kanjiV, rng)
    .slice(0, 6)
    .map((v, i) => buildMondai2FromVocab(v, [], `n5s${setIdx}-m2-${i}`, setIdx * 10 + i, clamped))
    .filter((q): q is ExamQuestion => q !== null);
  const m3 = shuffleArray(scoped, rng)
    .slice(0, 7)
    .map((v, i) => buildVocabMeaningQuestion(v, scoped, `n5s${setIdx}-m3-${i}`, setIdx * 10 + i));
  const m4 = buildSentenceEquivQuestions(clamped, setIdx, 4, rng);
  const [g1, g2, rd] = buildGrammarAndReadingSections(clamped, setIdx, rng);
  const questions = shuffleSectionedQuestions([m1, m2, m3, m4, g1, g2, rd], rng).map((q) =>
    shuffleQuestionOptions(q, rng)
  );
  return {
    id:
      mixSeed === 0
        ? `exam-jlpt-gen-${clamped}-set-${setIdx}`
        : `exam-jlpt-gen-${clamped}-set-${setIdx}-m${mixSeed}`,
    lessonId: 102,
    category: 'mock-jlpt-n5',
    title: `Bộ Đề Luyện Thi JLPT N5 #${setIdx} (Bài 1–${clamped})`,
    subtitle: `${questions.length} câu chuẩn T7-2024 (Đã xáo): Đọc/Chọn Kanji, Từ vựng, Câu, Ngữ pháp ★ & Đọc hiểu Bài 1→${clamped}`,
    maxScore: questions.length,
    passScore: Math.ceil(questions.length * 0.8),
    timeLimitMinutes: 55,
    proctored: true,
    mockMixSeed: mixSeed,
    questions
  };
}

/**
 * Generates 15 distinct, freshly shuffled JLPT N5 mock exams scoped to learned lessons (1..scopeMaxLesson).
 */
export function buildJlptMockPapers(scopeMaxLesson: number = 25, mixSeed: number = 0): ExamPaper[] {
  const clamped = Math.max(1, Math.min(25, scopeMaxLesson));
  return Array.from({ length: MOCK_EXAM_SET_COUNT }, (_, idx) =>
    buildSingleMockPaper(clamped, idx + 1, mixSeed)
  );
}
