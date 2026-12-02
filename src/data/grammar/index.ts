import type { GrammarPoint } from '../../types/curriculum';
import { GRAMMAR_L01, GRAMMAR_L02 } from './grammar-01-02';
import { GRAMMAR_L03, GRAMMAR_L04 } from './grammar-03-04';
import { GRAMMAR_L05, GRAMMAR_L06 } from './grammar-05-06';
import { GRAMMAR_L07, GRAMMAR_L08 } from './grammar-07-08';
import { GRAMMAR_L09, GRAMMAR_L10 } from './grammar-09-10';
import { GRAMMAR_L11, GRAMMAR_L12 } from './grammar-11-12';
import { GRAMMAR_L13, GRAMMAR_L14 } from './grammar-13-14';
import { GRAMMAR_L15, GRAMMAR_L16 } from './grammar-15-16';
import { GRAMMAR_L17, GRAMMAR_L18 } from './grammar-17-18';
import { GRAMMAR_L19, GRAMMAR_L20 } from './grammar-19-20';
import { GRAMMAR_L21, GRAMMAR_L22 } from './grammar-21-22';
import { GRAMMAR_L23, GRAMMAR_L24, GRAMMAR_L25 } from './grammar-23-25';

export const GRAMMAR_BY_LESSON: Readonly<Record<number, readonly GrammarPoint[]>> = {
  1: GRAMMAR_L01,
  2: GRAMMAR_L02,
  3: GRAMMAR_L03,
  4: GRAMMAR_L04,
  5: GRAMMAR_L05,
  6: GRAMMAR_L06,
  7: GRAMMAR_L07,
  8: GRAMMAR_L08,
  9: GRAMMAR_L09,
  10: GRAMMAR_L10,
  11: GRAMMAR_L11,
  12: GRAMMAR_L12,
  13: GRAMMAR_L13,
  14: GRAMMAR_L14,
  15: GRAMMAR_L15,
  16: GRAMMAR_L16,
  17: GRAMMAR_L17,
  18: GRAMMAR_L18,
  19: GRAMMAR_L19,
  20: GRAMMAR_L20,
  21: GRAMMAR_L21,
  22: GRAMMAR_L22,
  23: GRAMMAR_L23,
  24: GRAMMAR_L24,
  25: GRAMMAR_L25
};
