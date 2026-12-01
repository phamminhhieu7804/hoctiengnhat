import type { VocabItem } from '../../types/vocab';

export interface VocabChunk {
  readonly chunkIndex: number;
  readonly label: string;
  readonly items: readonly VocabItem[];
}

export const DEFAULT_CHUNK_SIZE = 10;

/**
 * Splits a lesson's vocabulary list into sequential groups of 10 words (last group holds remainder).
 */
export function buildVocabChunks(
  items: readonly VocabItem[],
  chunkSize: number = DEFAULT_CHUNK_SIZE
): VocabChunk[] {
  const safeSize = Math.max(1, chunkSize);
  const chunks: VocabChunk[] = [];

  for (let start = 0; start < items.length; start += safeSize) {
    const slice = items.slice(start, start + safeSize);
    const chunkIndex = chunks.length;
    chunks.push({
      chunkIndex,
      label: `Nhóm ${chunkIndex + 1} (${slice.length} từ)`,
      items: slice
    });
  }

  return chunks;
}
