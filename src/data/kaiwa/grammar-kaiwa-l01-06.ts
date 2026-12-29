import type { GrammarKaiwaData } from '../../types/kaiwa';
import { KAIWA_L01_A } from './kaiwa-l01-a';
import { KAIWA_L01_B } from './kaiwa-l01-b';
import { KAIWA_L02_A } from './kaiwa-l02-a';
import { KAIWA_L02_B } from './kaiwa-l02-b';
import { KAIWA_L03_A } from './kaiwa-l03-a';
import { KAIWA_L03_B } from './kaiwa-l03-b';
import { KAIWA_L04_A } from './kaiwa-l04-a';
import { KAIWA_L04_B } from './kaiwa-l04-b';
import { KAIWA_L05_A } from './kaiwa-l05-a';
import { KAIWA_L05_B } from './kaiwa-l05-b';
import { KAIWA_L06_A } from './kaiwa-l06-a';
import { KAIWA_L06_B } from './kaiwa-l06-b';

export const CURATED_GRAMMAR_KAIWA_L01_06: Readonly<Record<string, GrammarKaiwaData>> = {
  ...KAIWA_L01_A,
  ...KAIWA_L01_B,
  ...KAIWA_L02_A,
  ...KAIWA_L02_B,
  ...KAIWA_L03_A,
  ...KAIWA_L03_B,
  ...KAIWA_L04_A,
  ...KAIWA_L04_B,
  ...KAIWA_L05_A,
  ...KAIWA_L05_B,
  ...KAIWA_L06_A,
  ...KAIWA_L06_B
};
