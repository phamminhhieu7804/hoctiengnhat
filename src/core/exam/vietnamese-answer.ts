import { normalizeVietnamese } from '../grader/normalize';

const JAPANESE_SCRIPT_RE = /[\u3040-\u30ff\u4e00-\u9faf]/;
const LATIN_ALPHA_RE = /[a-zA-ZÀ-ỹ]/;

function foldVietnamese(text: string): string {
  return normalizeVietnamese(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

/**
 * Returns true when an option list represents Vietnamese meanings (Latin text without Kana/Kanji).
 */
export function isVietnameseAnswerOptions(options?: readonly string[]): boolean {
  if (!options || options.length < 2) return false;
  const nonEmpty = options.filter((o) => o.trim().length > 0);
  if (nonEmpty.length === 0) return false;
  return nonEmpty.every((o) => !JAPANESE_SCRIPT_RE.test(o) && LATIN_ALPHA_RE.test(o));
}

function expandNormalizedTargets(accepted: readonly string[]): string[] {
  const targets = new Set<string>();
  for (const raw of accepted) {
    const full = normalizeVietnamese(raw);
    if (full) targets.add(full);
    const parts = raw
      .replace(/\([^)]*\)/g, '')
      .replace(/\[[^\]]*\]/g, '')
      .split(/[,/;—-]/)
      .map((part) => normalizeVietnamese(part))
      .filter(Boolean);
    for (const p of parts) targets.add(p);
  }
  return [...targets];
}

/**
 * Grades free-text Vietnamese keyboard input against accepted canonical meanings & synonyms.
 * Accepts both full accented Vietnamese and unaccented ASCII typing (when switching between Japanese/Vietnamese IME).
 */
export function matchVietnameseAnswerInput(userText: string, accepted: readonly string[]): boolean {
  const normUser = normalizeVietnamese(userText);
  if (!normUser) return false;
  const foldedUser = foldVietnamese(normUser);
  return expandNormalizedTargets(accepted).some(
    (target) => target === normUser || foldVietnamese(target) === foldedUser
  );
}
