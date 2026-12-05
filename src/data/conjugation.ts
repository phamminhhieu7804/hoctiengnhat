import { N5_GROUP1_VERBS } from './conjugation-g1';
import { N5_GROUP23_VERBS } from './conjugation-g23';

export interface VerbConjugationItem {
  readonly id: string;
  readonly lessonId: number;
  readonly group: 1 | 2 | 3;
  readonly kanji?: string;
  readonly masu: string;
  readonly te: string;
  readonly nai: string;
  readonly dict: string;
  readonly ta: string;
  readonly meaningVi: string;
  readonly isException?: boolean;
  readonly noteVi?: string;
}

export interface CounterExceptionItem {
  readonly id: string;
  readonly category: 'time' | 'day-of-month' | 'floor' | 'hundreds-thousands' | 'people-things';
  readonly prompt: string;
  readonly kana: string;
  readonly meaningVi: string;
  readonly trapNote: string;
}

export const N5_VERB_CONJUGATIONS: readonly VerbConjugationItem[] = [
  ...N5_GROUP1_VERBS,
  ...N5_GROUP23_VERBS
];

export { COUNTER_TRAP_DRILLS } from './conjugation-counters';
