const HAS_KANJI_RE = /[\u4e00-\u9faf]/;

/**
 * Strips bracket notes such as "［với...］" or "[ở...]" from dictionary display strings.
 */
export function stripBracketHint(raw: string): string {
  return raw.split('[')[0].trim();
}

/**
 * Returns true if the given string contains at least one CJK Kanji character.
 */
export function hasKanjiChar(text: string | null | undefined): boolean {
  return Boolean(text && HAS_KANJI_RE.test(text));
}

/**
 * Formats "Kanji (Kana)" ONLY when real Kanji exists and differs from reading (1 Kanji + 1 Hira);
 * never outputs duplicate Hiragana like "わたしたち (わたしたち)".
 */
export function formatJaWithKana(
  kanji: string | null | undefined,
  kana: string,
  style: 'ascii' | 'full' = 'ascii'
): string {
  const cleanKana = stripBracketHint(kana);
  const cleanKanji = kanji ? stripBracketHint(kanji) : '';
  if (cleanKanji && cleanKanji !== cleanKana && hasKanjiChar(cleanKanji)) {
    return style === 'full' ? `${cleanKanji}（${cleanKana}）` : `${cleanKanji} (${cleanKana})`;
  }
  return cleanKana;
}
