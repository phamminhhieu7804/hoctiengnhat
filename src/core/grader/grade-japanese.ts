import type { TranslationSentence } from '../../types/sentence';
import type { GradeResult } from '../../types/session';
import type { VocabItem } from '../../types/vocab';
import { katakanaToHiragana, normalizeJapanese } from './normalize';
import { romajiToHiragana } from './romaji-to-kana';

function collectVocabTargets(vocab: VocabItem): string[] {
  const rawTargets: string[] = [vocab.kana, ...vocab.altJapanese];
  if (vocab.kanji) {
    rawTargets.push(vocab.kanji);
    for (const part of vocab.kanji.split(/[、／,]/)) {
      rawTargets.push(part);
    }
  }

  const optionalStripped = vocab.kana.replace(/\[[^\]]*\]/g, '');
  const optionalExpanded = vocab.kana.replace(/\[|\]/g, '');
  rawTargets.push(optionalStripped, optionalExpanded);

  return Array.from(new Set(rawTargets.map(normalizeJapanese).filter(Boolean)));
}

function matchAgainstTargets(rawInput: string, targets: string[], useRomaji: boolean): GradeResult {
  const converted = useRomaji ? romajiToHiragana(rawInput) : rawInput;
  const normInput = normalizeJapanese(converted);
  if (!normInput) {
    return { isCorrect: false, matchType: 'mismatch', normalizedInput: normInput };
  }

  const exact = targets.find((t) => t === normInput);
  if (exact) {
    return {
      isCorrect: true,
      matchType: 'exact',
      normalizedInput: normInput,
      matchedTarget: exact
    };
  }

  const hiraInput = katakanaToHiragana(normInput);
  const hiraMatch = targets.find((t) => katakanaToHiragana(t) === hiraInput);
  if (hiraMatch) {
    return {
      isCorrect: true,
      matchType: 'synonym',
      normalizedInput: normInput,
      matchedTarget: hiraMatch
    };
  }

  return { isCorrect: false, matchType: 'mismatch', normalizedInput: normInput };
}

/**
 * Grades a Japanese vocabulary input (supporting Kana, Kanji, and optional Romaji->Kana).
 */
export function gradeJapaneseVocab(
  input: string,
  vocab: VocabItem,
  useRomaji = false
): GradeResult {
  return matchAgainstTargets(input, collectVocabTargets(vocab), useRomaji);
}

/**
 * Grades a Japanese translation sentence against canonical and accepted variants.
 */
export function gradeJapaneseSentence(
  input: string,
  sentence: TranslationSentence,
  useRomaji = false
): GradeResult {
  const targets = Array.from(
    new Set(
      [sentence.canonicalJa, sentence.canonicalKana, ...sentence.acceptedJa]
        .map(normalizeJapanese)
        .filter(Boolean)
    )
  );
  return matchAgainstTargets(input, targets, useRomaji);
}
