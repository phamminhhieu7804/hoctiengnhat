import { N5_CORE_KANJI, KANJI_DICTIONARY } from '../../data/kanji';
import { ALL_SENTENCES } from '../../data/sentences';
import { ALL_VOCAB } from '../../data/vocab';
import type { ExamQuestion } from '../../types/exam';
import type { KanjiEntry } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';
import { hasKanjiChar, stripBracketHint } from '../grader/format-term';

const KANJI_CHAR_RE = /[\u4e00-\u9faf]/;

function kataToHira(text: string): string {
  return text.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

function getCleanVocabPair(v: VocabItem): { kanji: string; kana: string } | null {
  if (!v.kanji) return null;
  const kanji = stripBracketHint(v.kanji).trim();
  const kana = stripBracketHint(v.kana).trim();
  if (!kanji || !kana || !hasKanjiChar(kanji)) return null;
  if (/[～〜・\s()/]/.test(kanji) || /[～〜・\s()/]/.test(kana)) return null;
  return { kanji, kana };
}

export function findMaskedSentenceForKanji(
  targetKanji: string,
  targetKana: string,
  preferLessonId: number
): string | null {
  if (!targetKanji.trim() || !targetKana.trim()) return null;
  const ordered = [
    ...ALL_SENTENCES.filter((s) => s.lessonId === preferLessonId),
    ...ALL_SENTENCES.filter((s) => s.lessonId < preferLessonId)
  ];
  for (const s of ordered) {
    const idx = s.canonicalJa.indexOf(targetKanji);
    if (idx < 0 || !s.canonicalKana.includes(targetKana)) continue;
    const prev = idx > 0 ? s.canonicalJa[idx - 1] : '';
    const next =
      idx + targetKanji.length < s.canonicalJa.length
        ? s.canonicalJa[idx + targetKanji.length]
        : '';
    if (KANJI_CHAR_RE.test(prev) || KANJI_CHAR_RE.test(next)) continue;
    return `${s.canonicalJa.slice(0, idx)}【${targetKana}】${s.canonicalJa.slice(idx + targetKanji.length)}`;
  }
  return null;
}

function collectVocabDistractors(
  targetKanji: string,
  targetKana: string,
  stem: string,
  okuri: string,
  wrongs: string[]
) {
  const sameLen = ALL_VOCAB.filter((v) => {
    const pair = getCleanVocabPair(v);
    if (!pair || pair.kanji === targetKanji || pair.kana === targetKana) return false;
    if (pair.kanji.length !== targetKanji.length) return false;
    return !okuri || pair.kanji.endsWith(okuri);
  });
  for (const v of sameLen) {
    const pair = getCleanVocabPair(v);
    if (!pair || wrongs.includes(pair.kanji)) continue;
    const sharesChar = [...stem].some((c) => KANJI_CHAR_RE.test(c) && pair.kanji.includes(c));
    if (sharesChar) wrongs.push(pair.kanji);
    if (wrongs.length >= 3) return;
  }
  for (const v of sameLen) {
    const pair = getCleanVocabPair(v);
    if (pair && !wrongs.includes(pair.kanji)) wrongs.push(pair.kanji);
    if (wrongs.length >= 3) return;
  }
}

export function buildKanjiChoiceOptions(
  targetKanji: string,
  targetKana: string,
  poolChars: readonly string[],
  seed: number
): string[] {
  const okuriMatch = targetKanji.match(/([\u3040-\u309f]+)$/);
  const okuri = okuriMatch ? okuriMatch[1] : '';
  const stem = okuri ? targetKanji.slice(0, -okuri.length) : targetKanji;
  const wrongs: string[] = [];

  if (targetKanji.length > 1) {
    collectVocabDistractors(targetKanji, targetKana, stem, okuri, wrongs);
  }
  const allPool = poolChars.length > 3 ? poolChars : KANJI_DICTIONARY.map((k) => k.char);
  const kanjiIndices = [...stem]
    .map((c, idx) => (KANJI_CHAR_RE.test(c) ? idx : -1))
    .filter((i) => i >= 0);

  for (let i = 0; i < KANJI_DICTIONARY.length && wrongs.length < 3; i++) {
    const sub =
      i < allPool.length
        ? allPool[(seed * 3 + i) % allPool.length]
        : KANJI_DICTIONARY[(seed * 7 + i * 5) % KANJI_DICTIONARY.length].char;
    const posIdx = kanjiIndices.length > 0 ? kanjiIndices[i % kanjiIndices.length] : 0;
    if (stem[posIdx] === sub) continue;
    const alt = `${stem.slice(0, posIdx)}${sub}${stem.slice(posIdx + 1)}${okuri}`;
    if (alt !== targetKanji && !wrongs.includes(alt)) wrongs.push(alt);
  }
  const slot = (seed * 3 + 1) % 4;
  const options = wrongs.slice(0, 3);
  options.splice(slot, 0, targetKanji);
  return options;
}

/**
 * Builds a JLPT N5 Mondai 2 (Hiragana -> Select Kanji) question from a vocabulary item.
 */
export function buildMondai2FromVocab(
  v: VocabItem,
  poolChars: readonly string[],
  id: string,
  idx: number,
  preferLessonId: number = v.lessonId,
  kanjiEntry?: KanjiEntry
): ExamQuestion | null {
  const pair = getCleanVocabPair(v);
  if (!pair) return null;
  const masked = findMaskedSentenceForKanji(pair.kanji, pair.kana, preferLessonId);
  const prompt = masked ?? `Chọn chữ Hán đúng cho từ 【${pair.kana}】 (${v.meaningVi}):`;
  const options = buildKanjiChoiceOptions(pair.kanji, pair.kana, poolChars, idx + v.lessonId);
  const hvNote = kanjiEntry ? ` • ${kanjiEntry.char} [${kanjiEntry.hanViet}]` : '';
  return {
    id,
    sectionLabel: 'Chữ Hán • Mondai 2 (Chọn Kanji)',
    format: 'choice',
    prompt,
    options,
    acceptedAnswers: [pair.kanji],
    canonicalDisplay: `${pair.kanji} (${pair.kana})`,
    explanationVi: `${pair.kanji} (${pair.kana}) nghĩa là "${v.meaningVi}" (Bài ${v.lessonId}${hvNote}).`
  };
}

function getSingleCharFallbackTarget(entry: KanjiEntry): { kanji: string; kana: string } {
  const kun = entry.kunyomi[0];
  if (kun && kun.includes('.')) {
    const [stem, okuri] = kun.split('.');
    return { kanji: `${entry.char}${okuri}`, kana: `${stem}${okuri}` };
  }
  const kana = kun ?? kataToHira(entry.onyomi[0] ?? 'かんじ');
  return { kanji: entry.char, kana };
}

function buildSingleCharFallbackQuestion(
  entry: KanjiEntry,
  lessonId: number,
  poolChars: readonly string[],
  id: string,
  idx: number
): ExamQuestion {
  const fb = getSingleCharFallbackTarget(entry);
  const masked = findMaskedSentenceForKanji(fb.kanji, fb.kana, lessonId);
  const options = buildKanjiChoiceOptions(fb.kanji, fb.kana, poolChars, idx + lessonId);
  return {
    id,
    sectionLabel: 'Chữ Hán • Mondai 2 (Chọn Kanji)',
    format: 'choice',
    prompt: masked ?? `Chọn chữ Hán đúng cho 【${fb.kana}】 (${entry.meaningVi}):`,
    options,
    acceptedAnswers: [fb.kanji],
    canonicalDisplay: `${fb.kanji} (${fb.kana})`,
    explanationVi: `${entry.char} [${entry.hanViet}] = ${entry.meaningVi} (âm ${fb.kana}).`
  };
}

/**
 * Builds a JLPT N5 Mondai 2 (Select Kanji) question targeting a specific Kanji character strictly within lessonId scope.
 */
export function buildMondai2ForKanjiChar(
  char: string,
  lessonId: number,
  poolChars: readonly string[],
  id: string,
  idx: number,
  usedKanjiWords?: Set<string>,
  variantOffset: number = 0
): ExamQuestion | null {
  const n5Entry = N5_CORE_KANJI.find(
    (k) => k.char === char && k.lessonIds.some((id) => id <= lessonId)
  );
  const entry = n5Entry ?? KANJI_DICTIONARY.find((k) => k.char === char);
  if (!entry) return null;
  const scoped = [
    ...ALL_VOCAB.filter((v) => v.lessonId === lessonId),
    ...ALL_VOCAB.filter((v) => v.lessonId < lessonId)
  ];
  const candidates = scoped.filter((v) => {
    const pair = getCleanVocabPair(v);
    return pair && pair.kanji.includes(char) && !usedKanjiWords?.has(pair.kanji);
  });
  const withSentence = candidates.filter((v) => {
    const pair = getCleanVocabPair(v)!;
    return findMaskedSentenceForKanji(pair.kanji, pair.kana, lessonId) !== null;
  });
  const chosen =
    withSentence.length > 0
      ? withSentence[variantOffset % withSentence.length]
      : candidates[variantOffset % candidates.length];
  if (chosen) {
    const pair = getCleanVocabPair(chosen)!;
    usedKanjiWords?.add(pair.kanji);
    return buildMondai2FromVocab(chosen, poolChars, id, idx, lessonId, entry);
  }
  if (!n5Entry) return null;
  return buildSingleCharFallbackQuestion(n5Entry, lessonId, poolChars, id, idx);
}
