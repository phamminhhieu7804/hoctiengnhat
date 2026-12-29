import type { ReadingPassage } from '../../types/curriculum';
import { PLUS_ALPHA_L20_L22 } from './plus-alpha-s2a';
import { PLUS_ALPHA_L24_L25 } from './plus-alpha-s2b';

/**
 * Authentic "Plus Alpha" (プラスアルファ) reading passages for Minna no Nihongo Lessons 20, 21, 22, 24, 25.
 * Uses distinct `-pa` IDs so they never collide with main `read-lXX` passages.
 */
export const PLUS_ALPHA_S2: readonly ReadingPassage[] = [
  ...PLUS_ALPHA_L20_L22,
  ...PLUS_ALPHA_L24_L25
];
