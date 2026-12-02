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

export const KANJI_DICTIONARY: readonly KanjiEntry[] = [
  ...KANJI_GROUP_1,
  ...KANJI_GROUP_2,
  ...KANJI_GROUP_3,
  ...KANJI_GROUP_4,
  ...KANJI_GROUP_5,
  ...KANJI_GROUP_6,
  ...KANJI_GROUP_7,
  ...KANJI_GROUP_8,
  ...KANJI_GROUP_9
];

export const KANJI_MAP: ReadonlyMap<string, KanjiEntry> = new Map(
  KANJI_DICTIONARY.map((entry) => [entry.char, entry])
);

/**
 * Returns all Kanji entries introduced or used in a specific lesson (1..13).
 */
export function getKanjiByLesson(lessonId: number): KanjiEntry[] {
  return KANJI_DICTIONARY.filter((entry) => entry.lessonIds.includes(lessonId));
}

/**
 * Finds Minna vocabulary items (from lessons 1..13) that contain the specified Kanji character.
 */
export function getSampleVocabForKanji(char: string, maxItems = 6): VocabItem[] {
  return ALL_VOCAB.filter(
    (item) =>
      (item.kanji?.includes(char) ?? false) || item.altJapanese.some((alt) => alt.includes(char))
  ).slice(0, maxItems);
}
