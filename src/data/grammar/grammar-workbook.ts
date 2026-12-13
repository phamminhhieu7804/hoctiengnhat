import { expandGrammarWorkbook, type GrammarWorkbookItem } from './grammar-wb-helper';
import { GRAMMAR_WB_P1 } from './grammar-wb-p1';
import { GRAMMAR_WB_P2 } from './grammar-wb-p2';
import { GRAMMAR_WB_P3 } from './grammar-wb-p3';
import { GRAMMAR_WB_P4 } from './grammar-wb-p4';
import { GRAMMAR_WB_P5 } from './grammar-wb-p5';
import { GRAMMAR_WB_P6 } from './grammar-wb-p6';
import { GRAMMAR_WB_P7 } from './grammar-wb-p7';
import { GRAMMAR_WB_P8 } from './grammar-wb-p8';
import { GRAMMAR_WB_P9 } from './grammar-wb-p9';

export type { GrammarWorkbookItem, GrammarWorkbookKind } from './grammar-wb-helper';

export const ALL_GRAMMAR_WORKBOOK: readonly GrammarWorkbookItem[] = expandGrammarWorkbook([
  ...GRAMMAR_WB_P1,
  ...GRAMMAR_WB_P2,
  ...GRAMMAR_WB_P3,
  ...GRAMMAR_WB_P4,
  ...GRAMMAR_WB_P5,
  ...GRAMMAR_WB_P6,
  ...GRAMMAR_WB_P7,
  ...GRAMMAR_WB_P8,
  ...GRAMMAR_WB_P9
]);

/** Returns all authentic grammar workbook exercises (標準問題集) for a lesson (1..25). */
export function getGrammarWorkbookByLesson(lessonId: number): GrammarWorkbookItem[] {
  return ALL_GRAMMAR_WORKBOOK.filter((q) => q.lessonId === lessonId);
}
