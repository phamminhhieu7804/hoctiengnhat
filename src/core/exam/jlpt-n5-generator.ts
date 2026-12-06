import { ALL_TRAP_DRILLS } from '../../data/grammar/trap-drills';
import { getLessonGuide } from '../../data/guides';
import { KANJI_DICTIONARY } from '../../data/kanji';
import { ALL_READINGS } from '../../data/reading';
import { ALL_SENTENCES } from '../../data/sentences';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamPaper, ExamQuestion } from '../../types/exam';
import type { VocabItem } from '../../types/vocab';
import { formatJaWithKana, hasKanjiChar, stripBracketHint } from '../grader/format-term';

function makePhoneticDistractors(reading: string, seed: number): string[] {
  const swaps: ReadonlyArray<[string, string]> = [
    ['きゅう', 'く'],
    ['く', 'きゅう'],
    ['っ', 'つ'],
    ['ょう', 'ょ'],
    ['ゅう', 'ゅ'],
    ['が', 'か'],
    ['だ', 'た'],
    ['じ', 'し'],
    ['づ', 'つ'],
    ['ば', 'は']
  ];
  const out: string[] = [];
  for (let i = 0; i < swaps.length && out.length < 3; i++) {
    const [a, b] = swaps[(i + seed) % swaps.length];
    if (reading.includes(a)) {
      const mut = reading.replace(a, b);
      if (mut !== reading && !out.includes(mut)) out.push(mut);
    }
  }
  const suffixes = ['ます', 'こと', 'さん', 'もの'];
  let idx = 0;
  while (out.length < 3) {
    const alt =
      idx === 0 && reading.length > 2
        ? `${reading.slice(0, -1)}る`
        : `${reading.slice(0, 2)}${suffixes[idx % suffixes.length]}`;
    if (alt !== reading && !out.includes(alt)) out.push(alt);
    idx++;
  }
  return out;
}

export function buildVocabReadingQuestion(v: VocabItem, id: string, idx: number): ExamQuestion {
  const cleanKana = stripBracketHint(v.kana);
  const cleanKanji = v.kanji ? stripBracketHint(v.kanji) : cleanKana;
  const wrongs = makePhoneticDistractors(cleanKana, idx);
  const pos = (idx + v.lessonId) % 4;
  const opts = [...wrongs];
  opts.splice(pos, 0, cleanKana);
  return {
    id,
    sectionLabel: 'Từ vựng • Mondai 1 (Đọc Kanji)',
    format: 'choice',
    prompt: `Từ 【${cleanKanji}】 (Bài ${v.lessonId} • "${v.meaningVi}") đọc Hiragana là gì?`,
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

export function buildVocabMeaningQuestion(
  v: VocabItem,
  pool: readonly VocabItem[],
  id: string,
  idx: number
): ExamQuestion {
  const label = formatJaWithKana(v.kanji, v.kana);
  const wrongs: string[] = [];
  for (let i = 0; i < pool.length && wrongs.length < 3; i++) {
    const candidate = pool[(i * 11 + idx * 7 + v.lessonId) % pool.length].meaningVi;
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

export function buildKanjiRecognitionQuestion(
  char: string,
  poolChars: readonly string[],
  id: string,
  idx: number
): ExamQuestion | null {
  const entry = KANJI_DICTIONARY.find((k) => k.char === char);
  if (!entry) return null;
  const readingHint = entry.kunyomi[0] ?? entry.onyomi[0] ?? '';
  const target = `${entry.hanViet} — ${entry.meaningVi}`;
  const wrongs: string[] = [];
  for (let i = 0; i < KANJI_DICTIONARY.length && wrongs.length < 3; i++) {
    const pickChar = poolChars[(idx + i * 5) % poolChars.length];
    const k =
      KANJI_DICTIONARY.find((x) => x.char === pickChar) ??
      KANJI_DICTIONARY[(i * 13 + idx) % KANJI_DICTIONARY.length];
    const lbl = `${k.hanViet} — ${k.meaningVi}`;
    if (k.char !== char && !wrongs.includes(lbl)) wrongs.push(lbl);
  }
  const pos = (idx * 2 + 1) % 4;
  const opts = [...wrongs];
  opts.splice(pos, 0, target);
  return {
    id,
    sectionLabel: 'Chữ Hán • Mondai 2 (Hán Việt & Âm đọc)',
    format: 'choice',
    prompt: `Chữ Hán 【${entry.char}】 (âm ${readingHint}) mang âm Hán Việt & nghĩa nào?`,
    options: opts,
    acceptedAnswers: [target],
    acceptedMeaningVi: [target, entry.hanViet, entry.meaningVi],
    canonicalDisplay: `${entry.char}: ${target}`,
    explanationVi: `${entry.char} [${entry.hanViet}] = ${entry.meaningVi} (On: ${entry.onyomi.join('・') || '-'}; Kun: ${entry.kunyomi.join('・') || '-'}).`
  };
}

function buildSectionQuestionsForSet(maxLesson: number, setIdx: number): ExamQuestion[] {
  const scopedVocab = ALL_VOCAB.filter((v) => v.lessonId <= maxLesson);
  const kanjiVocab = scopedVocab.filter((v) => v.kanji && /[\u4e00-\u9faf]/.test(v.kanji));
  const out: ExamQuestion[] = [];

  for (let i = 0; i < 6 && kanjiVocab.length > 0; i++) {
    const v = kanjiVocab[(setIdx * 17 + i * 5) % kanjiVocab.length];
    out.push(buildVocabReadingQuestion(v, `n5s${setIdx}-m1-${i}`, setIdx * 10 + i));
  }
  const meaningPool = kanjiVocab.length >= 6 ? kanjiVocab : scopedVocab;
  for (let i = 0; i < 6 && meaningPool.length > 0; i++) {
    const v = meaningPool[(setIdx * 23 + i * 7) % meaningPool.length];
    out.push(buildVocabMeaningQuestion(v, scopedVocab, `n5s${setIdx}-m3-${i}`, setIdx * 10 + i));
  }
  const sentences = ALL_SENTENCES.filter((s) => s.lessonId <= maxLesson);
  for (let i = 0; i < 3 && sentences.length > 0; i++) {
    const s = sentences[(setIdx * 13 + i * 4) % sentences.length];
    const opts = [s.canonicalJa];
    for (let j = 1; j <= 3; j++) {
      const alt = sentences[(setIdx * 13 + i * 4 + j * 9) % sentences.length]?.canonicalJa;
      if (alt && !opts.includes(alt)) opts.push(alt);
    }
    const pos = (i + setIdx) % opts.length;
    const swapped = [...opts];
    [swapped[0], swapped[pos]] = [swapped[pos], swapped[0]];
    out.push({
      id: `n5s${setIdx}-m4-${i}`,
      sectionLabel: 'Từ vựng • Mondai 4 (Câu tương đương)',
      format: 'choice',
      prompt: `Chọn câu tiếng Nhật diễn đạt đúng nghĩa: "${s.promptVi}"`,
      options: swapped,
      acceptedAnswers: [s.canonicalJa],
      canonicalDisplay: s.canonicalJa,
      explanationVi: `${s.canonicalJa} (${s.canonicalKana}) = ${s.promptVi} (Bài ${s.lessonId}).`
    });
  }
  return out;
}

function buildGrammarDrillsForSet(maxLesson: number, setIdx: number): ExamQuestion[] {
  const gpList = [];
  for (let lid = 1; lid <= maxLesson; lid++) {
    const g = getLessonGuide(lid);
    if (g) for (const gp of g.grammarPoints) if (gp.drill) gpList.push(gp);
  }
  const out: ExamQuestion[] = [];
  for (let i = 0; i < 9 && gpList.length > 0; i++) {
    const gp = gpList[(setIdx * 11 + i * 3) % gpList.length];
    const d = gp.drill!;
    out.push({
      id: `n5s${setIdx}-g1-${i}`,
      sectionLabel: 'Ngữ pháp • Mondai 1 (Chọn ngữ pháp)',
      format: 'choice',
      prompt: `${d.promptJa} (${d.promptVi})`,
      options: d.options,
      acceptedAnswers: [d.options[d.correctIndex]],
      canonicalDisplay: d.options[d.correctIndex],
      explanationVi: `${gp.pattern}: ${d.hintVi}`
    });
  }
  return out;
}

function buildStarDrillsForSet(maxLesson: number, setIdx: number): ExamQuestion[] {
  const stars = ALL_TRAP_DRILLS.filter((d) => d.kind === 'star-sort' && d.lessonId <= maxLesson);
  const out: ExamQuestion[] = [];
  for (let i = 0; i < 4 && stars.length > 0; i++) {
    const st = stars[(setIdx * 5 + i) % stars.length];
    const starText = st.options[st.correctIndex];
    out.push({
      id: `n5s${setIdx}-g2-${i}`,
      sectionLabel: 'Ngữ pháp • Mondai 2 (Sắp xếp câu ★)',
      format: 'choice',
      prompt: `${st.promptVi} — ${st.promptJa}`,
      options: st.options,
      acceptedAnswers: [starText],
      canonicalDisplay: starText,
      explanationVi: st.explanationVi
    });
  }
  return out;
}

function buildReadingDrillsForSet(maxLesson: number, setIdx: number): ExamQuestion[] {
  const readings = ALL_READINGS.filter((r) => r.lessonId <= maxLesson);
  const out: ExamQuestion[] = [];
  for (let i = 0; i < 4 && readings.length > 0; i++) {
    const p = readings[(setIdx * 3 + i) % readings.length];
    const rq = p.questions[(setIdx + i) % p.questions.length];
    const body = p.paragraphsJa.join('\n');
    out.push({
      id: `n5s${setIdx}-r-${i}`,
      sectionLabel: 'Đọc hiểu • Mondai 4–6 (Đọc hiểu)',
      format: 'choice',
      prompt: `【${p.titleVi} — Bài ${p.lessonId}】 ${body}\n\nCâu hỏi: ${rq.promptJa} (${rq.promptVi})`,
      options: rq.options,
      acceptedAnswers: [rq.options[rq.correctIndex]],
      canonicalDisplay: rq.options[rq.correctIndex],
      explanationVi: rq.explanationVi
    });
  }
  return out;
}

function buildGrammarStarReadingForSet(maxLesson: number, setIdx: number): ExamQuestion[] {
  return [
    ...buildGrammarDrillsForSet(maxLesson, setIdx),
    ...buildStarDrillsForSet(maxLesson, setIdx),
    ...buildReadingDrillsForSet(maxLesson, setIdx)
  ];
}

/**
 * Generates 6 distinct JLPT N5 mock exams aligned strictly with the July 2024 non-listening structure and constrained to learned lessons (1..scopeMaxLesson).
 */
export function buildJlptMockPapers(scopeMaxLesson: number = 25): ExamPaper[] {
  const clamped = Math.max(1, Math.min(25, scopeMaxLesson));
  return Array.from({ length: 6 }, (_, idx) => {
    const questions = [
      ...buildSectionQuestionsForSet(clamped, idx + 1),
      ...buildGrammarStarReadingForSet(clamped, idx + 1)
    ];
    return {
      id: `exam-jlpt-gen-${clamped}-set-${idx + 1}`,
      lessonId: 102,
      category: 'mock-jlpt-n5',
      title: `Bộ Đề Luyện Thi JLPT N5 #${idx + 1} (Bài 1–${clamped})`,
      subtitle: `${questions.length} câu theo chuẩn T7-2024 (Không Nghe): Đọc/Viết Kanji, Từ vựng, Ngữ pháp ★ & Đọc hiểu Bài 1→${clamped}`,
      maxScore: questions.length,
      passScore: Math.ceil(questions.length * 0.8),
      timeLimitMinutes: 55,
      proctored: true,
      questions
    };
  });
}
