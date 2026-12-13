export interface KanjiBookUnit {
  readonly unitId: number;
  readonly title: string;
  readonly minnaLabel: string;
  readonly minnaLessonIds: readonly number[];
  readonly chars: readonly string[];
}

/**
 * Exact 220 Kanji from "Sách Kanji bài học - Tập 1" (Minna no Nihongo I Dai-2-han, Units 1..20).
 */
export const KANJI_BOOK_UNITS: readonly KanjiBookUnit[] = [
  {
    unitId: 1,
    title: 'Unit 1',
    minnaLabel: 'Bài 1–5',
    minnaLessonIds: [1, 4],
    chars: ['日', '月', '火', '水', '木', '金', '土', '山', '川', '田']
  },
  {
    unitId: 2,
    title: 'Unit 2',
    minnaLabel: 'Bài 1–5',
    minnaLessonIds: [2, 3, 5],
    chars: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万', '円']
  },
  {
    unitId: 3,
    title: 'Unit 3',
    minnaLabel: 'Bài 1–5',
    minnaLessonIds: [1, 2, 3],
    chars: ['学', '生', '先', '会', '社', '員', '医', '者', '本', '中', '国', '人']
  },
  {
    unitId: 4,
    title: 'Unit 4',
    minnaLabel: 'Bài 1–5',
    minnaLessonIds: [4],
    chars: ['今', '朝', '昼', '晩', '時', '分', '半', '午', '前', '後', '休', '毎', '何']
  },
  {
    unitId: 5,
    title: 'Unit 5',
    minnaLabel: 'Bài 1–5',
    minnaLessonIds: [5],
    chars: ['行', '来', '校', '週', '去', '年', '駅', '電', '車', '自', '転']
  },
  {
    unitId: 6,
    title: 'Unit 6',
    minnaLabel: 'Bài 6–10',
    minnaLessonIds: [8],
    chars: ['高', '安', '大', '小', '新', '古', '青', '白', '赤', '黒']
  },
  {
    unitId: 7,
    title: 'Unit 7',
    minnaLabel: 'Bài 6–10',
    minnaLessonIds: [6, 7, 9, 10],
    chars: ['上', '下', '父', '母', '子', '手', '好', '主', '肉', '魚', '食', '飲', '物']
  },
  {
    unitId: 8,
    title: 'Unit 8',
    minnaLabel: 'Bài 6–10',
    minnaLessonIds: [10],
    chars: ['近', '間', '右', '左', '外', '男', '女', '犬']
  },
  {
    unitId: 9,
    title: 'Unit 9',
    minnaLabel: 'Bài 6–10',
    minnaLessonIds: [6, 9],
    chars: ['書', '聞', '読', '見', '話', '買', '起', '帰', '友', '達']
  },
  {
    unitId: 10,
    title: 'Unit 10',
    minnaLabel: 'Bài 6–10',
    minnaLessonIds: [6, 7, 8, 9, 10],
    chars: ['茶', '酒', '写', '真', '紙', '映', '画', '店', '英', '語']
  },
  {
    unitId: 11,
    title: 'Unit 11',
    minnaLabel: 'Bài 11–15',
    minnaLessonIds: [7, 11, 12],
    chars: ['送', '切', '貸', '借', '旅', '教', '習', '勉', '強', '花']
  },
  {
    unitId: 12,
    title: 'Unit 12',
    minnaLabel: 'Bài 11–15',
    minnaLessonIds: [13, 14, 15],
    chars: ['歩', '待', '立', '止', '雨', '入', '出', '売', '使', '作']
  },
  {
    unitId: 13,
    title: 'Unit 13',
    minnaLabel: 'Bài 16–20',
    minnaLessonIds: [16, 17, 18],
    chars: ['明', '暗', '広', '多', '少', '長', '短', '悪', '重', '軽', '早']
  },
  {
    unitId: 14,
    title: 'Unit 14',
    minnaLabel: 'Bài 16–20',
    minnaLessonIds: [18, 19],
    chars: ['便', '利', '元', '気', '親', '有', '名', '地', '鉄', '仕', '事']
  },
  {
    unitId: 15,
    title: 'Unit 15',
    minnaLabel: 'Bài 16–20',
    minnaLessonIds: [16, 20],
    chars: ['東', '西', '南', '北', '京', '夜', '料', '理', '口', '目', '足', '曜']
  },
  {
    unitId: 16,
    title: 'Unit 16',
    minnaLabel: 'Bài 21',
    minnaLessonIds: [21],
    chars: ['降', '思', '寝', '終', '言', '知', '動', '同', '漢', '字', '方']
  },
  {
    unitId: 17,
    title: 'Unit 17',
    minnaLabel: 'Bài 22',
    minnaLessonIds: [22],
    chars: ['図', '館', '銀', '町', '住', '度', '服', '着', '音', '楽', '持']
  },
  {
    unitId: 18,
    title: 'Unit 18',
    minnaLabel: 'Bài 23',
    minnaLessonIds: [23],
    chars: ['春', '夏', '秋', '冬', '道', '堂', '建', '病', '院', '体', '運', '乗']
  },
  {
    unitId: 19,
    title: 'Unit 19',
    minnaLabel: 'Bài 24',
    minnaLessonIds: [24],
    chars: ['家', '内', '族', '兄', '弟', '奥', '姉', '妹', '海', '計']
  },
  {
    unitId: 20,
    title: 'Unit 20',
    minnaLabel: 'Bài 25',
    minnaLessonIds: [25],
    chars: ['部', '屋', '室', '窓', '開', '閉', '歌', '意', '味', '天', '考']
  }
];

export const N5_CORE_KANJI_CHARS: readonly string[] = KANJI_BOOK_UNITS.flatMap((u) => u.chars);

export const N5_CORE_KANJI_SET: ReadonlySet<string> = new Set(N5_CORE_KANJI_CHARS);

/** Maps each Minna lesson (1..25) to its primary Kanji book Unit (1..20). */
export const LESSON_TO_KANJI_UNIT: Readonly<Record<number, number>> = {
  1: 3,
  2: 3,
  3: 2,
  4: 1,
  5: 5,
  6: 9,
  7: 11,
  8: 6,
  9: 7,
  10: 8,
  11: 11,
  12: 11,
  13: 12,
  14: 12,
  15: 12,
  16: 13,
  17: 13,
  18: 14,
  19: 14,
  20: 15,
  21: 16,
  22: 17,
  23: 18,
  24: 19,
  25: 20
};

/** 220 textbook Kanji grouped across Lessons 1..25 for Lesson previews & placement exams. */
export const N5_CORE_KANJI_BY_LESSON: Readonly<Record<number, readonly string[]>> = {
  1: ['学', '生', '先', '会', '社', '員', '医', '者'],
  2: ['本', '中', '国', '人', '名', '前', '英', '語'],
  3: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万', '円'],
  4: [
    '日',
    '月',
    '火',
    '水',
    '木',
    '金',
    '土',
    '曜',
    '今',
    '朝',
    '昼',
    '晩',
    '時',
    '分',
    '半',
    '午',
    '後',
    '休',
    '毎',
    '何'
  ],
  5: ['行', '来', '校', '週', '去', '年', '駅', '電', '車', '自', '転'],
  6: ['書', '聞', '読', '見', '話', '買', '起', '帰'],
  7: ['送', '切', '貸', '借', '教', '習', '父', '母', '手', '紙'],
  8: ['高', '安', '大', '小', '新', '古', '青', '白', '赤', '黒'],
  9: ['上', '下', '好', '主', '肉', '魚', '食', '飲', '物', '友', '達'],
  10: ['近', '間', '右', '左', '外', '男', '女', '犬', '子', '店'],
  11: ['茶', '酒', '写', '真', '映', '画', '旅', '勉', '強', '花'],
  12: ['山', '川', '田', '雨', '歩', '待', '立', '止'],
  13: ['入', '出', '売', '使', '作', '仕', '事'],
  14: ['明', '暗', '広', '多', '少', '長', '短', '悪'],
  15: ['重', '軽', '早', '便', '利', '元', '気', '親', '有'],
  16: ['地', '鉄', '東', '西', '南', '北', '京', '夜'],
  17: ['料', '理', '口', '目', '足'],
  18: ['図', '館', '銀', '町', '住', '度'],
  19: ['服', '着', '音', '楽', '持'],
  20: ['春', '夏', '秋', '冬', '道', '堂', '建'],
  21: ['降', '思', '寝', '終', '言', '知', '動', '同', '漢', '字', '方'],
  22: ['病', '院', '体', '運', '乗'],
  23: ['家', '内', '族', '兄', '弟', '奥', '姉', '妹', '海', '計'],
  24: ['部', '屋', '室', '窓', '開', '閉', '歌'],
  25: ['意', '味', '天', '考']
};
