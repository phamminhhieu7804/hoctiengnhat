import type { VocabItem } from '../../types/vocab';
import { DEFAULT_CHUNK_SIZE, buildVocabChunks } from '../session/chunk-builder';

export { DEFAULT_CHUNK_SIZE, buildVocabChunks, type VocabChunk } from '../session/chunk-builder';

export interface HanVietPart {
  readonly char: string;
  readonly hanViet: string;
}

export type VocabLessonFilter = number | 'all';
export type VocabCardDirection = 'ja-to-vi' | 'vi-to-ja';

const CJK_CHAR_PATTERN = /[\u4E00-\u9FAF]/g;

/**
 * Extracts unique Kanji characters from a word and resolves their Hán Việt readings.
 */
export function extractKanjiHanViet(
  kanji: string | null,
  lookup: (char: string) => string | undefined
): HanVietPart[] {
  if (!kanji) return [];
  const seen = new Set<string>();
  const parts: HanVietPart[] = [];

  for (const char of kanji.match(CJK_CHAR_PATTERN) ?? []) {
    if (seen.has(char)) continue;
    seen.add(char);
    const hanViet = lookup(char);
    if (hanViet) parts.push({ char, hanViet });
  }
  return parts;
}

/**
 * Formats extracted Hán Việt parts into a compact uppercase string (e.g. "HỘI · XÃ").
 */
export function formatHanVietLine(parts: readonly HanVietPart[]): string {
  return parts.map((part) => part.hanViet).join(' · ');
}

/**
 * Clamps the user-configured chunk size into a safe interactive range [1, 100].
 */
export function clampChunkSize(rawValue: number): number {
  if (!Number.isFinite(rawValue)) return DEFAULT_CHUNK_SIZE;
  return Math.min(100, Math.max(1, Math.trunc(rawValue)));
}

/**
 * Returns vocabulary items for a single lesson or concatenated in order across the lesson range.
 */
export function getVocabPoolForLesson(
  filter: VocabLessonFilter,
  vocabByLesson: Readonly<Record<number, readonly VocabItem[]>>,
  minLesson: number,
  maxLesson: number
): VocabItem[] {
  if (filter !== 'all') {
    return [...(vocabByLesson[filter] ?? [])];
  }
  const pool: VocabItem[] = [];
  for (let id = minLesson; id <= maxLesson; id += 1) {
    pool.push(...(vocabByLesson[id] ?? []));
  }
  return pool;
}

/**
 * Returns a shuffled copy of items using Fisher-Yates without mutating the input array.
 */
export function shuffleVocabItems<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Splits a lesson pool into sequential chunks of `chunkSize` words.
 */
export function buildVocabSummaryChunks(items: readonly VocabItem[], chunkSize: number) {
  return buildVocabChunks(items, clampChunkSize(chunkSize));
}
