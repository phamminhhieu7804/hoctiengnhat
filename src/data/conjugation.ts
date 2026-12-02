import { N5_GROUP23_VERBS } from './conjugation-g23';
export interface VerbConjugationItem {
  readonly id: string;
  readonly lessonId: number;
  readonly group: 1 | 2 | 3;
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
  {
    id: 'v-kaimasu',
    lessonId: 6,
    group: 1,
    masu: 'かいます',
    te: 'かって',
    nai: 'かわない',
    dict: 'かう',
    ta: 'かった',
    meaningVi: 'mua',
    isException: true,
    noteVi: 'Thể ない đổi い → わ (かわない)'
  },
  {
    id: 'v-machimasu',
    lessonId: 14,
    group: 1,
    masu: 'まちます',
    te: 'まって',
    nai: 'またない',
    dict: 'まつ',
    ta: 'まった',
    meaningVi: 'đợi, chờ'
  },
  {
    id: 'v-kaerimasu',
    lessonId: 5,
    group: 1,
    masu: 'かえります',
    te: 'かえって',
    nai: 'かえらない',
    dict: 'かえる',
    ta: 'かえった',
    meaningVi: 'về',
    isException: true,
    noteVi: 'Nhóm I dù kết thúc bằng り'
  },
  {
    id: 'v-kirimasu',
    lessonId: 7,
    group: 1,
    masu: 'きります',
    te: 'きって',
    nai: 'きらない',
    dict: 'きる',
    ta: 'きった',
    meaningVi: 'cắt',
    isException: true,
    noteVi: 'Nhóm I dễ nhầm Nhóm II'
  },
  {
    id: 'v-hairimasu',
    lessonId: 14,
    group: 1,
    masu: 'はいります',
    te: 'はいって',
    nai: 'はいらない',
    dict: 'はいる',
    ta: 'はいった',
    meaningVi: 'vào',
    isException: true,
    noteVi: 'Nhóm I dễ nhầm Nhóm II'
  },
  {
    id: 'v-shirimasu',
    lessonId: 15,
    group: 1,
    masu: 'しります',
    te: 'しって',
    nai: 'しらない',
    dict: 'しる',
    ta: 'しった',
    meaningVi: 'biết',
    isException: true,
    noteVi: 'Phủ định của 知っています là 知りません'
  },
  {
    id: 'v-nomimasu',
    lessonId: 6,
    group: 1,
    masu: 'のみます',
    te: 'のんで',
    nai: 'のまない',
    dict: 'のむ',
    ta: 'のんだ',
    meaningVi: 'uống'
  },
  {
    id: 'v-yobimasu',
    lessonId: 14,
    group: 1,
    masu: 'よびます',
    te: 'よんで',
    nai: 'よばない',
    dict: 'よぶ',
    ta: 'よんだ',
    meaningVi: 'gọi'
  },
  {
    id: 'v-kakimasu',
    lessonId: 6,
    group: 1,
    masu: 'かきます',
    te: 'かいて',
    nai: 'かかない',
    dict: 'かく',
    ta: 'かいた',
    meaningVi: 'viết'
  },
  {
    id: 'v-isogimasu',
    lessonId: 14,
    group: 1,
    masu: 'いそぎます',
    te: 'いそいで',
    nai: 'いそがない',
    dict: 'いそぐ',
    ta: 'いそいだ',
    meaningVi: 'vội, gấp'
  },
  {
    id: 'v-ikimasu',
    lessonId: 5,
    group: 1,
    masu: 'いきます',
    te: 'いって',
    nai: 'いかない',
    dict: 'いく',
    ta: 'いった',
    meaningVi: 'đi',
    isException: true,
    noteVi: 'Ngoại lệ: いって / いった'
  },
  {
    id: 'v-arimasu',
    lessonId: 9,
    group: 1,
    masu: 'あります',
    te: 'あって',
    nai: 'ない',
    dict: 'ある',
    ta: 'あった',
    meaningVi: 'có (đồ vật)',
    isException: true,
    noteVi: 'Ngoại lệ thể ない là ない'
  },
  {
    id: 'v-hanashimasu',
    lessonId: 14,
    group: 1,
    masu: '話します',
    te: '話して',
    nai: '話さない',
    dict: '話す',
    ta: '話した',
    meaningVi: 'nói chuyện'
  },
  ...N5_GROUP23_VERBS
];

export { COUNTER_TRAP_DRILLS } from './conjugation-counters';
