import type { KanjiEntry } from '../../types/kanji';
import type { GradeResult } from '../../types/session';
import { katakanaToHiragana, normalizeJapanese, normalizeVietnamese } from '../grader/normalize';
import { romajiToHiragana } from '../grader/romaji-to-kana';

function stripOkuriganaDot(reading: string): string {
  return reading.replace(/\./g, '').trim();
}

/**
 * Grades a learner's Sino-Vietnamese (Âm Hán Việt) input for a Kanji character.
 */
export function gradeKanjiHanViet(input: string, entry: KanjiEntry): GradeResult {
  const normInput = normalizeVietnamese(input);
  if (!normInput) {
    return { isCorrect: false, matchType: 'mismatch', normalizedInput: normInput };
  }

  const targets = entry.hanViet
    .split(/[,/;]/)
    .map((part) => normalizeVietnamese(part))
    .filter(Boolean);

  const matched = targets.find((target) => target === normInput);
  if (matched) {
    return {
      isCorrect: true,
      matchType: 'exact',
      normalizedInput: normInput,
      matchedTarget: entry.hanViet
    };
  }

  return { isCorrect: false, matchType: 'mismatch', normalizedInput: normInput };
}

/**
 * Grades an On'yomi or Kun'yomi reading entered in Kana or Romaji for a Kanji character.
 */
export function gradeKanjiReading(
  input: string,
  entry: KanjiEntry,
  useRomaji = false
): GradeResult {
  const converted = useRomaji ? romajiToHiragana(input) : input;
  const normInput = normalizeJapanese(converted);
  if (!normInput) {
    return { isCorrect: false, matchType: 'mismatch', normalizedInput: normInput };
  }

  const readings = [...entry.onyomi, ...entry.kunyomi]
    .map((r) => normalizeJapanese(stripOkuriganaDot(r)))
    .filter(Boolean);

  const hiraInput = katakanaToHiragana(normInput);
  const matched = readings.find((r) => r === normInput || katakanaToHiragana(r) === hiraInput);

  return matched
    ? { isCorrect: true, matchType: 'exact', normalizedInput: normInput, matchedTarget: matched }
    : { isCorrect: false, matchType: 'mismatch', normalizedInput: normInput };
}
