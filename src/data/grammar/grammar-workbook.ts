import {
  expandGrammarWorkbook,
  type GrammarWbTuple,
  type GrammarWorkbookItem
} from './grammar-wb-helper';
import wbL0108 from './grammar-wb-l01-08.json';
import wbL0917 from './grammar-wb-l09-17.json';
import wbL1825 from './grammar-wb-l18-25.json';

export type { GrammarWorkbookItem, GrammarWorkbookKind } from './grammar-wb-helper';

export const ALL_GRAMMAR_WORKBOOK: readonly GrammarWorkbookItem[] = expandGrammarWorkbook([
  ...(wbL0108 as unknown as readonly GrammarWbTuple[]),
  ...(wbL0917 as unknown as readonly GrammarWbTuple[]),
  ...(wbL1825 as unknown as readonly GrammarWbTuple[])
]);

/** Returns all authentic grammar workbook exercises (標準問題集 + SGK 問題) for a lesson (1..25). */
export function getGrammarWorkbookByLesson(lessonId: number): GrammarWorkbookItem[] {
  return ALL_GRAMMAR_WORKBOOK.filter((q) => q.lessonId === lessonId);
}
