import { ALL_TRAP_DRILLS, getTrapDrillsByLesson } from '../../data/grammar/trap-drills';
import { ALL_READINGS, getReadingByLesson } from '../../data/reading';
import { ALL_VOCAB, VOCAB_BY_LESSON } from '../../data/vocab';
import type { JlptTrapDrill } from '../../types/curriculum';
import type { VocabItem } from '../../types/vocab';
import type { MixedExerciseQuestion } from './grammar-practice-engine';

function pickKanjiVocabPool(lessonIds: readonly number[]): VocabItem[] {
  const local = lessonIds
    .flatMap((id) => VOCAB_BY_LESSON[id] ?? [])
    .filter((v) => v.kanji && /[\u4e00-\u9faf]/.test(v.kanji) && !v.kanji.includes('〜'));
  if (local.length >= 4) return local;
  return ALL_VOCAB.filter(
    (v) => v.kanji && /[\u4e00-\u9faf]/.test(v.kanji) && !v.kanji.includes('〜')
  );
}

function pickUniqueStrings(
  candidates: readonly string[],
  exclude: string,
  count: number,
  seed: number
): string[] {
  const unique = Array.from(new Set(candidates.filter((c) => c && c !== exclude)));
  const out: string[] = [];
  if (unique.length === 0) return out;
  for (let i = 0; i < unique.length && out.length < count; i++) {
    out.push(unique[(seed + i * 3) % unique.length]);
  }
  return out;
}

/**
 * Builds Mondai 1 (Kanji reading in Kana) multiple-choice question for a lesson range.
 */
export function buildKanjiReadQuestion(
  lessonIds: readonly number[],
  seed: number
): MixedExerciseQuestion {
  const pool = pickKanjiVocabPool(lessonIds);
  const target = pool[(seed * 5) % pool.length];
  const allKana = ALL_VOCAB.filter((v) => v.kanji && v.kana !== target.kana).map((v) => v.kana);
  const distractors = pickUniqueStrings(allKana, target.kana, 3, seed);
  const slot = seed % 4;
  const options = [...distractors];
  options.splice(slot, 0, target.kana);
  return {
    id: `q-kjread-${target.id}-${seed}`,
    kind: 'kanji-read',
    badge: `Mondai 1 • Đọc Kanji (Bài ${target.lessonId})`,
    prompt: `Cách đọc đúng của 「${target.kanji}」 (${target.meaningVi}) là gì?`,
    subPrompt: target.noteVi,
    audioText: target.kana,
    options,
    correctIndex: slot,
    explanationVi: `「${target.kanji}」 đọc là ${target.kana} (${target.meaningVi}).`,
    sourceLessonId: target.lessonId
  };
}

/**
 * Builds Mondai 2 (Hiragana -> Kanji orthography) multiple-choice question.
 */
export function buildKanjiWriteQuestion(
  lessonIds: readonly number[],
  seed: number
): MixedExerciseQuestion {
  const pool = pickKanjiVocabPool(lessonIds);
  const target = pool[(seed * 7 + 1) % pool.length];
  const targetKanji = target.kanji ?? target.kana;
  const allKanji = ALL_VOCAB.filter(
    (v) => v.kanji && /[\u4e00-\u9faf]/.test(v.kanji) && v.kanji !== targetKanji
  ).map((v) => v.kanji ?? '');
  const distractors = pickUniqueStrings(allKanji, targetKanji, 3, seed + 2);
  const slot = (seed + 1) % 4;
  const options = [...distractors];
  options.splice(slot, 0, targetKanji);
  return {
    id: `q-kjwrite-${target.id}-${seed}`,
    kind: 'kanji-write',
    badge: `Mondai 2 • Viết Kanji (Bài ${target.lessonId})`,
    prompt: `Chọn chữ Hán đúng cho từ 「${target.kana}」 (${target.meaningVi})`,
    audioText: target.kana,
    options,
    correctIndex: slot,
    explanationVi: `「${target.kana}」 viết bằng Kanji là ${targetKanji}.`,
    sourceLessonId: target.lessonId
  };
}

function buildTrapAudio(drill: JlptTrapDrill): string {
  if (drill.segments) {
    let idx = 0;
    const filled = drill.promptJa.replace(/＿＿|★/g, () => drill.segments?.[idx++] ?? '');
    if (idx > 0) return filled.replace(/\s+/g, ' ').trim();
    return drill.segments.join(' ');
  }
  const ans = drill.options[drill.correctIndex] ?? '';
  return drill.promptJa.replace(/（[^）]*）/g, ans.split('/')[0].trim());
}

/**
 * Converts a JlptTrapDrill (trap or star-sort) into a uniform MixedExerciseQuestion.
 */
export function trapDrillToQuestion(drill: JlptTrapDrill): MixedExerciseQuestion {
  return {
    id: `q-${drill.id}`,
    kind: drill.kind,
    badge: drill.badge,
    prompt: drill.promptJa,
    subPrompt: drill.promptVi,
    audioText: buildTrapAudio(drill),
    options: drill.options,
    correctIndex: drill.correctIndex,
    explanationVi: drill.explanationVi,
    sourceLessonId: drill.lessonId,
    segments: drill.segments,
    starSlotIndex: drill.starSlotIndex
  };
}

/**
 * Builds a JLPT ★ Star Ordering question for the given lesson range.
 */
export function buildStarSortQuestion(
  lessonIds: readonly number[],
  seed: number
): MixedExerciseQuestion {
  const stars = ALL_TRAP_DRILLS.filter(
    (d) => d.kind === 'star-sort' && lessonIds.includes(d.lessonId)
  );
  const fallbackStars = ALL_TRAP_DRILLS.filter((d) => d.kind === 'star-sort');
  const pool = stars.length > 0 ? stars : fallbackStars;
  const picked = pool[seed % pool.length];
  return trapDrillToQuestion(picked);
}

/**
 * Builds one Mondai 6 reading comprehension question from 25 Bài đọc hiểu.
 */
export function buildReadingQuestion(
  lessonId: number,
  seed: number,
  qIndex?: number
): MixedExerciseQuestion {
  const passage = getReadingByLesson(lessonId) ?? ALL_READINGS[0];
  const q = passage.questions[qIndex ?? seed % passage.questions.length];
  return {
    id: `q-read-${q.id}-${seed}`,
    kind: 'reading',
    badge: `Đọc hiểu Bài ${passage.lessonId} • ${passage.titleVi}`,
    prompt: q.promptJa,
    subPrompt: q.promptVi,
    audioText: q.promptJa,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
    sourceLessonId: passage.lessonId,
    passageParagraphs: passage.paragraphsJa
  };
}

/**
 * Returns all trap & ★ star-sort questions for a lesson's dedicated Trap Lab.
 */
export function buildLessonTrapQuestions(lessonId: number): readonly MixedExerciseQuestion[] {
  return getTrapDrillsByLesson(lessonId).map(trapDrillToQuestion);
}
