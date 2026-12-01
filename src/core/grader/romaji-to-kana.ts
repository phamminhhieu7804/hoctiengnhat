import { ROMAJI_TABLE, VOWELS } from './romaji-table';

function matchPrefix(lower: string, index: number): { kana: string; length: number } | null {
  for (const len of [4, 3, 2, 1]) {
    const slice = lower.slice(index, index + len);
    if (slice.length === len && ROMAJI_TABLE[slice]) {
      return { kana: ROMAJI_TABLE[slice], length: len };
    }
  }
  return null;
}

function isDoubleConsonant(lower: string, index: number): boolean {
  const curr = lower[index];
  const next = lower[index + 1];
  return (
    Boolean(curr && next) &&
    curr === next &&
    curr >= 'a' &&
    curr <= 'z' &&
    curr !== 'n' &&
    !VOWELS.has(curr)
  );
}

function handleStandaloneN(lower: string, index: number): { kana: string; step: number } | null {
  if (lower[index] !== 'n') return null;
  const next = lower[index + 1];
  if (next === "'") return { kana: 'ん', step: 2 };
  if (next === 'n') return { kana: 'ん', step: 1 };
  if (!next || (!VOWELS.has(next) && next !== 'y')) return { kana: 'ん', step: 1 };
  return null;
}

/**
 * Converts Latin Romaji text into Hiragana while preserving existing Kana or Kanji.
 */
export function romajiToHiragana(input: string): string {
  const lower = input.toLowerCase();
  let out = '';
  let i = 0;

  while (i < lower.length) {
    if (isDoubleConsonant(lower, i)) {
      out += 'っ';
      i += 1;
      continue;
    }
    const nMatch = handleStandaloneN(lower, i);
    if (nMatch) {
      out += nMatch.kana;
      i += nMatch.step;
      continue;
    }
    const matched = matchPrefix(lower, i);
    if (matched) {
      out += matched.kana;
      i += matched.length;
      continue;
    }
    out += input[i];
    i += 1;
  }

  return out;
}
