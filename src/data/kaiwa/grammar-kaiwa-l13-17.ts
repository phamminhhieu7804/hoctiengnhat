import type { GrammarKaiwaData } from '../../types/kaiwa';
import { CURATED_GRAMMAR_KAIWA_L13 } from './grammar-kaiwa-l13';
import { CURATED_GRAMMAR_KAIWA_L14 } from './grammar-kaiwa-l14';
import { CURATED_GRAMMAR_KAIWA_L15 } from './grammar-kaiwa-l15';
import { CURATED_GRAMMAR_KAIWA_L16 } from './grammar-kaiwa-l16';
import { CURATED_GRAMMAR_KAIWA_L17 } from './grammar-kaiwa-l17';

export const CURATED_GRAMMAR_KAIWA_L13_17: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L13,
  ...CURATED_GRAMMAR_KAIWA_L14,
  ...CURATED_GRAMMAR_KAIWA_L15,
  ...CURATED_GRAMMAR_KAIWA_L16,
  ...CURATED_GRAMMAR_KAIWA_L17
};
