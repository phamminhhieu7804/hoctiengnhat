import { buildMondai2ForKanjiChar } from '../exam/jlpt-mondai2-kanji';
import { stripBracketHint } from '../grader/format-term';
import { createSeededRng, shuffleArray } from '../session/shuffle';
import {
  ALL_KANJI_BOOK_QUIZZES,
  N5_CORE_KANJI,
  getBookQuizByLesson,
  getBookQuizByUnit,
  getSampleVocabForKanji,
  type KanjiBookQuizItem
} from '../../data/kanji';
import type { KanjiEntry } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';

export type KanjiExerciseKind = 'read-kana' | 'choose-kanji' | 'han-viet' | 'write-recall';
export type KanjiExerciseFilter = 'book-quiz' | 'all' | KanjiExerciseKind;

export interface KanjiExerciseQuestion {
  readonly id: string;
  readonly entry: KanjiEntry;
  readonly kind: KanjiExerciseKind;
  readonly kindLabel: string;
  readonly prompt: string;
  readonly subPrompt?: string;
  readonly options?: readonly string[];
  readonly correctOption?: string;
  readonly answerDisplay: string;
  readonly explanationVi: string;
}

const KANA_DAKUTEN_SWAPS: Readonly<Record<string, string>> = {
  か: 'が',
  き: 'ぎ',
  く: 'ぐ',
  け: 'げ',
  こ: 'ご',
  さ: 'ざ',
  し: 'じ',
  す: 'ず',
  せ: 'ぜ',
  そ: 'ぞ',
  た: 'だ',
  ち: 'ぢ',
  つ: 'っ',
  て: 'で',
  と: 'ど',
  は: 'ば',
  ひ: 'び',
  ふ: 'ぶ',
  へ: 'べ',
  ほ: 'ぼ',
  が: 'か',
  ぎ: 'き',
  ぐ: 'く',
  ざ: 'さ',
  じ: 'し',
  だ: 'た',
  ば: 'は'
};

function kataToHira(text: string): string {
  return text.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

function buildKanjiSummaryLine(entry: KanjiEntry): string {
  const on = entry.onyomi.join('・') || '—';
  const kun = entry.kunyomi.join('・') || '—';
  return `${entry.char} [${entry.hanViet}] (${entry.meaningVi}) • On: ${on} | Kun: ${kun}`;
}

function mutateKanaPhonetic(kana: string, seed: number): string[] {
  const out: string[] = [];
  const chars = [...kana];
  for (let i = 0; i < chars.length; i++) {
    const swapped = KANA_DAKUTEN_SWAPS[chars[(i + seed) % chars.length]];
    if (swapped) {
      const idx = (i + seed) % chars.length;
      const copy = [...chars];
      copy[idx] = swapped;
      out.push(copy.join(''));
    }
  }
  if (kana.length >= 2) {
    out.push(
      `${kana.slice(0, -1)}う`,
      `${kana}い`,
      kana.replace(/っ/, ''),
      kana.replace(/う$/, '')
    );
  }
  return out.filter((s) => s.length > 0 && s !== kana);
}

function pickBestSample(entry: KanjiEntry): VocabItem | undefined {
  const samples = getSampleVocabForKanji(entry.char, 6);
  return samples.find((s) => {
    const kj = stripBracketHint(s.kanji ?? '').trim();
    const kn = stripBracketHint(s.kana).trim();
    return kj.includes(entry.char) && kn.length > 0 && !/[～〜・\s()/]/.test(kj);
  });
}

function buildReadKanaQuestion(
  entry: KanjiEntry,
  pool: readonly KanjiEntry[],
  seed: number
): KanjiExerciseQuestion {
  const sample = pickBestSample(entry);
  const targetWord = sample ? stripBracketHint(sample.kanji ?? entry.char).trim() : entry.char;
  const fallbackKana =
    entry.kunyomi[0]?.replace(/\./g, '') ?? kataToHira(entry.onyomi[0] ?? 'かん');
  const correctKana = sample ? stripBracketHint(sample.kana).trim() : fallbackKana;
  const wrongs = mutateKanaPhonetic(correctKana, seed);
  const extraKana = [...pool, ...N5_CORE_KANJI].map(
    (e) => e.kunyomi[0]?.replace(/\./g, '') ?? kataToHira(e.onyomi[0] ?? '')
  );
  const distinctWrongs: string[] = [];
  for (const w of [...wrongs, ...extraKana]) {
    if (w && w !== correctKana && !distinctWrongs.includes(w)) distinctWrongs.push(w);
    if (distinctWrongs.length >= 3) break;
  }
  const rng = createSeededRng(seed + entry.char.charCodeAt(0));
  const options = shuffleArray([correctKana, ...distinctWrongs.slice(0, 3)], rng);
  return {
    id: `ex-read-${entry.char}-${seed}`,
    entry,
    kind: 'read-kana',
    kindLabel: 'Dạng 1 • Đọc Kanji → Hiragana',
    prompt: `Chọn cách đọc Hiragana đúng cho 「${targetWord}」:`,
    subPrompt: sample
      ? `Nghĩa: ${sample.meaningVi} • [${entry.hanViet}]`
      : `Nghĩa: ${entry.meaningVi}`,
    options,
    correctOption: correctKana,
    answerDisplay: `${targetWord} → ${correctKana}`,
    explanationVi: buildKanjiSummaryLine(entry)
  };
}

function buildChooseKanjiQuestion(
  entry: KanjiEntry,
  lessonId: number,
  poolChars: readonly string[],
  seed: number
): KanjiExerciseQuestion {
  const q = buildMondai2ForKanjiChar(entry.char, lessonId, poolChars, `ex-kj-${entry.char}`, seed);
  const options = q?.options ?? [entry.char];
  const correct = q?.acceptedAnswers[0] ?? entry.char;
  return {
    id: `ex-choose-${entry.char}-${seed}`,
    entry,
    kind: 'choose-kanji',
    kindLabel: 'Dạng 2 • Chọn Chữ Hán đúng',
    prompt: q?.prompt ?? `Chọn chữ Hán cho 「${entry.meaningVi}」:`,
    subPrompt: `Gợi ý Hán Việt: ${entry.hanViet}`,
    options,
    correctOption: correct,
    answerDisplay: q?.canonicalDisplay ?? `${entry.char} (${entry.hanViet})`,
    explanationVi: buildKanjiSummaryLine(entry)
  };
}

function buildHanVietQuestion(
  entry: KanjiEntry,
  pool: readonly KanjiEntry[],
  seed: number
): KanjiExerciseQuestion {
  const label = (e: KanjiEntry) => `${e.hanViet} — ${e.meaningVi}`;
  const correct = label(entry);
  const rng = createSeededRng(seed * 7 + entry.char.charCodeAt(0));
  const candidates = shuffleArray(
    [...pool, ...N5_CORE_KANJI].filter((e) => e.char !== entry.char && e.hanViet !== entry.hanViet),
    rng
  );
  const wrongs: string[] = [];
  for (const c of candidates) {
    const text = label(c);
    if (text !== correct && !wrongs.includes(text)) wrongs.push(text);
    if (wrongs.length >= 3) break;
  }
  return {
    id: `ex-hv-${entry.char}-${seed}`,
    entry,
    kind: 'han-viet',
    kindLabel: 'Dạng 3 • Âm Hán Việt & Nghĩa',
    prompt: `Chữ Hán 「${entry.char}」 có Âm Hán Việt và nghĩa là gì?`,
    subPrompt: `${entry.strokeCount} nét • On: ${entry.onyomi.join('・') || '—'} • Kun: ${entry.kunyomi.join('・') || '—'}`,
    options: shuffleArray([correct, ...wrongs], rng),
    correctOption: correct,
    answerDisplay: correct,
    explanationVi: buildKanjiSummaryLine(entry)
  };
}

function buildWriteRecallQuestion(entry: KanjiEntry, seed: number): KanjiExerciseQuestion {
  return {
    id: `ex-write-${entry.char}-${seed}`,
    entry,
    kind: 'write-recall',
    kindLabel: 'Dạng 4 • Tự điền Ôn sâu',
    prompt: `Nhập Âm Hán Việt và 1 âm đọc (On/Kun) của 「${entry.char}」:`,
    subPrompt: `Nghĩa: ${entry.meaningVi} (${entry.strokeCount} nét)`,
    answerDisplay: buildKanjiSummaryLine(entry),
    explanationVi: buildKanjiSummaryLine(entry)
  };
}

const MIXED_KINDS: readonly KanjiExerciseKind[] = [
  'read-kana',
  'choose-kanji',
  'han-viet',
  'write-recall'
];

function mapBookQuizItem(
  item: KanjiBookQuizItem,
  entries: readonly KanjiEntry[],
  seed: number
): KanjiExerciseQuestion {
  const rng = createSeededRng(seed);
  const firstKanji = [...item.answer, ...item.promptJa].find((ch) => /[\u4e00-\u9faf]/.test(ch));
  const fallbackEntry =
    entries.find((e) => e.char === firstKanji) ?? entries[0] ?? N5_CORE_KANJI[0];
  const isReading = item.section === 'reading';
  const bookLabel =
    item.sourceBook === 'bt-chuhan' ? 'BT Chữ Hán' : `Sách Kanji Unit ${item.unitId}`;
  return {
    id: `${item.id}-s${seed}`,
    entry: fallbackEntry,
    kind: isReading ? 'read-kana' : 'choose-kanji',
    kindLabel: isReading ? `${bookLabel} • Phần Đọc` : `${bookLabel} • Phần Điền Kanji`,
    prompt: item.promptJa,
    subPrompt: item.readingHint
      ? `Chú âm gợi ý: [${item.readingHint}]`
      : isReading
        ? 'Chọn cách đọc đúng cho cụm từ 【...】'
        : 'Chọn chữ Hán đúng thay vào 【...】',
    options: shuffleArray([item.answer, ...item.distractors], rng),
    correctOption: item.answer,
    answerDisplay: item.answer,
    explanationVi: item.noteVi
  };
}

/**
 * Generates an interactive multi-format exercise set for a Kanji Unit/lesson or N5 pool.
 */
export function buildKanjiLessonExercises(
  entries: readonly KanjiEntry[],
  lessonId: number | 'all',
  filter: KanjiExerciseFilter = 'all',
  attemptSeed = 1,
  isBookScope = true
): KanjiExerciseQuestion[] {
  const rng = createSeededRng(attemptSeed * 31 + (lessonId === 'all' ? 99 : lessonId));
  if (filter === 'book-quiz') {
    const raw =
      lessonId === 'all'
        ? shuffleArray(ALL_KANJI_BOOK_QUIZZES, rng).slice(0, 20)
        : isBookScope
          ? getBookQuizByUnit(lessonId)
          : getBookQuizByLesson(lessonId);
    return raw.map((item, idx) => mapBookQuizItem(item, entries, attemptSeed * 17 + idx));
  }
  if (entries.length === 0) return [];
  const pool = shuffleArray(entries, rng);
  const targetPool = lessonId === 'all' ? pool.slice(0, 20) : expandLessonPool(pool, filter);
  const poolChars = entries.map((e) => e.char);
  const scopedLesson = lessonId === 'all' ? 1 : lessonId;

  return targetPool.map((entry, idx) => {
    const kind = filter === 'all' ? MIXED_KINDS[idx % MIXED_KINDS.length] : filter;
    const lid = entry.lessonIds[0] ?? scopedLesson;
    if (kind === 'read-kana') return buildReadKanaQuestion(entry, entries, attemptSeed + idx);
    if (kind === 'choose-kanji') return buildChooseKanjiQuestion(entry, lid, poolChars, idx + 1);
    if (kind === 'han-viet') return buildHanVietQuestion(entry, entries, attemptSeed + idx);
    return buildWriteRecallQuestion(entry, attemptSeed + idx);
  });
}

function expandLessonPool(
  shuffled: readonly KanjiEntry[],
  filter: KanjiExerciseFilter
): KanjiEntry[] {
  if (filter !== 'all' || shuffled.length >= 12) return [...shuffled];
  const out = [...shuffled];
  for (let i = 0; out.length < 12; i++) {
    out.push(shuffled[i % shuffled.length]);
  }
  return out;
}
