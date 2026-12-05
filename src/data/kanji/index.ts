import type { KanjiEntry } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';
import { ALL_VOCAB } from '../vocab';
import { KANJI_GROUP_1 } from './kanji-g1';
import { KANJI_GROUP_2 } from './kanji-g2';
import { KANJI_GROUP_3 } from './kanji-g3';
import { KANJI_GROUP_4 } from './kanji-g4';
import { KANJI_GROUP_5 } from './kanji-g5';
import { KANJI_GROUP_6 } from './kanji-g6';
import { KANJI_GROUP_7 } from './kanji-g7';
import { KANJI_GROUP_8 } from './kanji-g8';
import { KANJI_GROUP_9 } from './kanji-g9';
import {
  KANJI_CORE_BOOK_SAMPLES,
  KANJI_GROUP_10,
  KANJI_LOOKALIKE_TRAPS,
  KANJI_RADICAL_NOTES
} from './kanji-g10';

export { KANJI_LOOKALIKE_TRAPS, KANJI_RADICAL_NOTES };

export const KANJI_DICTIONARY: readonly KanjiEntry[] = [
  ...KANJI_GROUP_1,
  ...KANJI_GROUP_2,
  ...KANJI_GROUP_3,
  ...KANJI_GROUP_4,
  ...KANJI_GROUP_5,
  ...KANJI_GROUP_6,
  ...KANJI_GROUP_7,
  ...KANJI_GROUP_8,
  ...KANJI_GROUP_9,
  ...KANJI_GROUP_10
];

export const KANJI_MAP: ReadonlyMap<string, KanjiEntry> = new Map(
  KANJI_DICTIONARY.map((entry) => [entry.char, entry])
);

/**
 * Returns all Kanji entries introduced or used in a specific lesson (1..25).
 */
export function getKanjiByLesson(lessonId: number): KanjiEntry[] {
  return KANJI_DICTIONARY.filter((entry) => entry.lessonIds.includes(lessonId));
}

/**
 * Finds Minna and Kanji-book vocabulary items containing the specified Kanji character.
 */
export function getSampleVocabForKanji(char: string, maxItems = 6): VocabItem[] {
  const pool = [...ALL_VOCAB, ...KANJI_CORE_BOOK_SAMPLES];
  return pool
    .filter(
      (item) =>
        (item.kanji?.includes(char) ?? false) || item.altJapanese.some((alt) => alt.includes(char))
    )
    .slice(0, maxItems);
}
