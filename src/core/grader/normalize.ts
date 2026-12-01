/**
 * Normalizes Vietnamese input or target definitions for meaning comparison.
 * Keeps Vietnamese diacritics intact while removing parenthetical notes and punctuation.
 */
export function normalizeVietnamese(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/[〜~…]/g, ' ')
    .replace(/[.,!?;:'"“”‘’\-_/\\|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Converts Katakana characters (ァ-ヶ) to Hiragana (ぁ-ゖ) for Kana-tolerant matching.
 */
export function katakanaToHiragana(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 0x30a1 && code <= 0x30f6) {
        return String.fromCharCode(code - 0x60);
      }
      return ch;
    })
    .join('');
}

/**
 * Normalizes Japanese text by applying NFKC, removing whitespace, brackets, and punctuation.
 */
export function normalizeJapanese(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/[〜~。、.,!?？！・「」『』()\s]/g, '')
    .trim();
}
