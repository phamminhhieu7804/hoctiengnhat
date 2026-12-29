import type { GrammarKaiwaData } from '../../types/kaiwa';
import { CURATED_GRAMMAR_KAIWA_L07_A } from './grammar-kaiwa-l07-a';
import { CURATED_GRAMMAR_KAIWA_L07_B } from './grammar-kaiwa-l07-b';
import { CURATED_GRAMMAR_KAIWA_L08_A } from './grammar-kaiwa-l08-a';
import { CURATED_GRAMMAR_KAIWA_L08_B } from './grammar-kaiwa-l08-b';
import { CURATED_GRAMMAR_KAIWA_L09_A } from './grammar-kaiwa-l09-a';
import { CURATED_GRAMMAR_KAIWA_L09_B } from './grammar-kaiwa-l09-b';
import { CURATED_GRAMMAR_KAIWA_L10_A } from './grammar-kaiwa-l10-a';
import { CURATED_GRAMMAR_KAIWA_L10_B } from './grammar-kaiwa-l10-b';
import { CURATED_GRAMMAR_KAIWA_L11 } from './grammar-kaiwa-l11';
import { CURATED_GRAMMAR_KAIWA_L12_A } from './grammar-kaiwa-l12-a';
import { CURATED_GRAMMAR_KAIWA_L12_B } from './grammar-kaiwa-l12-b';

export const CURATED_GRAMMAR_KAIWA_L07_12: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L07_A,
  ...CURATED_GRAMMAR_KAIWA_L07_B,
  ...CURATED_GRAMMAR_KAIWA_L08_A,
  ...CURATED_GRAMMAR_KAIWA_L08_B,
  ...CURATED_GRAMMAR_KAIWA_L09_A,
  ...CURATED_GRAMMAR_KAIWA_L09_B,
  ...CURATED_GRAMMAR_KAIWA_L10_A,
  ...CURATED_GRAMMAR_KAIWA_L10_B,
  ...CURATED_GRAMMAR_KAIWA_L11,
  ...CURATED_GRAMMAR_KAIWA_L12_A,
  ...CURATED_GRAMMAR_KAIWA_L12_B
};
