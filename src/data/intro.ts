export interface KanaCell {
  readonly hira: string;
  readonly kata: string;
  readonly romaji: string;
}

export interface PronunciationRule {
  readonly id: string;
  readonly title: string;
  readonly summaryVi: string;
  readonly examples: readonly { readonly ja: string; readonly note: string }[];
}

export interface ClassroomPhrase {
  readonly ja: string;
  readonly kana: string;
  readonly vi: string;
  readonly category: 'classroom' | 'daily';
}

export const BASIC_KANA_ROWS: readonly (readonly (KanaCell | null)[])[] = [
  [
    { hira: 'あ', kata: 'ア', romaji: 'a' },
    { hira: 'い', kata: 'イ', romaji: 'i' },
    { hira: 'う', kata: 'ウ', romaji: 'u' },
    { hira: 'え', kata: 'エ', romaji: 'e' },
    { hira: 'お', kata: 'オ', romaji: 'o' }
  ],
  [
    { hira: 'か', kata: 'カ', romaji: 'ka' },
    { hira: 'き', kata: 'キ', romaji: 'ki' },
    { hira: 'く', kata: 'ク', romaji: 'ku' },
    { hira: 'け', kata: 'ケ', romaji: 'ke' },
    { hira: 'こ', kata: 'コ', romaji: 'ko' }
  ],
  [
    { hira: 'さ', kata: 'サ', romaji: 'sa' },
    { hira: 'し', kata: 'シ', romaji: 'shi' },
    { hira: 'す', kata: 'ス', romaji: 'su' },
    { hira: 'せ', kata: 'セ', romaji: 'se' },
    { hira: 'そ', kata: 'ソ', romaji: 'so' }
  ],
  [
    { hira: 'た', kata: 'タ', romaji: 'ta' },
    { hira: 'ち', kata: 'チ', romaji: 'chi' },
    { hira: 'つ', kata: 'ツ', romaji: 'tsu' },
    { hira: 'て', kata: 'テ', romaji: 'te' },
    { hira: 'と', kata: 'ト', romaji: 'to' }
  ],
  [
    { hira: 'な', kata: 'ナ', romaji: 'na' },
    { hira: 'に', kata: 'ニ', romaji: 'ni' },
    { hira: 'ぬ', kata: 'ヌ', romaji: 'nu' },
    { hira: 'ね', kata: 'ネ', romaji: 'ne' },
    { hira: 'の', kata: 'ノ', romaji: 'no' }
  ],
  [
    { hira: 'は', kata: 'ハ', romaji: 'ha' },
    { hira: 'ひ', kata: 'ヒ', romaji: 'hi' },
    { hira: 'ふ', kata: 'フ', romaji: 'fu' },
    { hira: 'へ', kata: 'ヘ', romaji: 'he' },
    { hira: 'ほ', kata: 'ホ', romaji: 'ho' }
  ],
  [
    { hira: 'ま', kata: 'マ', romaji: 'ma' },
    { hira: 'み', kata: 'ミ', romaji: 'mi' },
    { hira: 'む', kata: 'ム', romaji: 'mu' },
    { hira: 'め', kata: 'メ', romaji: 'me' },
    { hira: 'も', kata: 'モ', romaji: 'mo' }
  ],
  [
    { hira: 'や', kata: 'ヤ', romaji: 'ya' },
    null,
    { hira: 'ゆ', kata: 'ユ', romaji: 'yu' },
    null,
    { hira: 'よ', kata: 'ヨ', romaji: 'yo' }
  ],
  [
    { hira: 'ら', kata: 'ラ', romaji: 'ra' },
    { hira: 'り', kata: 'リ', romaji: 'ri' },
    { hira: 'る', kata: 'ル', romaji: 'ru' },
    { hira: 'れ', kata: 'レ', romaji: 're' },
    { hira: 'ろ', kata: 'ロ', romaji: 'ro' }
  ],
  [
    { hira: 'わ', kata: 'ワ', romaji: 'wa' },
    null,
    null,
    null,
    { hira: 'を', kata: 'ヲ', romaji: 'o' }
  ],
  [{ hira: 'ん', kata: 'ン', romaji: 'n' }, null, null, null, null]
];

export const PRONUNCIATION_RULES: readonly PronunciationRule[] = [
  {
    id: 'long-vowels',
    title: 'Nguyên âm dài (Trường âm)',
    summaryVi:
      'Nguyên âm dài gồm 2 đơn vị âm (mora), kéo dài gấp đôi âm ngắn. Cột あ/い/う thêm あ/い/う; cột え thêm い (ngoại lệ ええ, ねえ, おねえさん); cột お thêm う (ngoại lệ おおきい, おおい, とおい). Katakana dùng dấu 「ー」.',
    examples: [
      { ja: 'おばさん vs おばあさん', note: 'cô/bác gái vs bà' },
      { ja: 'ゆき vs ゆうき', note: 'tuyết vs dũng cảm' },
      { ja: 'カード・タクシー・スーパー', note: 'Trường âm Katakana bằng dấu ー' }
    ]
  },
  {
    id: 'n-sound',
    title: 'Cách phát âm của ん',
    summaryVi:
      'Âm ん dài bằng 1 mora và không đứng đầu từ. Trước hàng た/だ/ら/な đọc gần /n/; trước ば/ぱ/ま đọc /m/; trước か/が đọc /ŋ/.',
    examples: [
      { ja: 'はんたい・みんな', note: 'đọc /n/ trước hàng t/n' },
      { ja: 'しんぶん・えんぴつ', note: 'đọc /m/ trước hàng b/p/m' },
      { ja: 'てんき・けんがく', note: 'đọc /ŋ/ trước hàng k/g' }
    ]
  },
  {
    id: 'small-tsu',
    title: 'Xúc âm (っ nhỏ)',
    summaryVi:
      'Âm っ có độ dài 1 mora, ngắt nhịp trước phụ âm hàng か, さ, た, ぱ (và ザ/ダ trong Katakana).',
    examples: [
      { ja: 'おと vs おっと', note: 'âm thanh vs chồng' },
      { ja: 'きって・ざっし・にっき', note: 'con tem, tạp chí, nhật ký' }
    ]
  },
  {
    id: 'pitch-accent',
    title: 'Trọng âm (4 kiểu Pitch Accent) & Ngữ điệu',
    summaryVi:
      'Tiếng Nhật có 4 kiểu trọng âm (bằng, hạ đầu, hạ giữa, hạ cuối) làm thay đổi nghĩa từ dù viết giống nhau. Câu hỏi lên giọng cuối câu; câu đồng cảm xuống giọng.',
    examples: [
      { ja: 'はし (cầu: thấp-cao) vs はし (đũa: cao-thấp)', note: 'Khác trọng âm khác nghĩa' },
      { ja: 'はな (mũi: bằng) vs はな (hoa: hạ cuối)', note: 'Phân biệt qua trợ từ が' }
    ]
  }
];

export const CLASSROOM_AND_DAILY_PHRASES: readonly ClassroomPhrase[] = [
  {
    ja: '始めましょう。',
    kana: 'はじめましょう。',
    vi: 'Chúng ta (hãy) bắt đầu.',
    category: 'classroom'
  },
  {
    ja: '終わりましょう。',
    kana: 'おわりましょう。',
    vi: 'Chúng ta (hãy) dừng ở đây.',
    category: 'classroom'
  },
  {
    ja: '休みましょう。',
    kana: 'やすみましょう。',
    vi: 'Chúng ta (hãy) nghỉ.',
    category: 'classroom'
  },
  {
    ja: 'もう一度 お願いします。',
    kana: 'もういちど おねがいします。',
    vi: 'Nhắc lại một lần nữa ạ.',
    category: 'classroom'
  },
  {
    ja: '質問・答え・例',
    kana: 'しつもん・こたえ・れい',
    vi: 'Câu hỏi / Câu trả lời / Ví dụ',
    category: 'classroom'
  },
  {
    ja: 'おはようございます。',
    kana: 'おはようございます。',
    vi: 'Chào buổi sáng.',
    category: 'daily'
  },
  { ja: 'こんにちは。', kana: 'こんにちは。', vi: 'Chào buổi trưa và chiều.', category: 'daily' },
  { ja: 'こんばんは。', kana: 'こんばんは。', vi: 'Chào buổi tối.', category: 'daily' },
  { ja: 'お休みなさい。', kana: 'おやすみなさい。', vi: 'Chúc ngủ ngon.', category: 'daily' },
  {
    ja: 'ありがとうございます。',
    kana: 'ありがとうございます。',
    vi: 'Cám ơn.',
    category: 'daily'
  },
  { ja: 'すみません。', kana: 'すみません。', vi: 'Xin lỗi.', category: 'daily' },
  { ja: 'お願いします。', kana: 'おねがいします。', vi: 'Làm phiền anh/chị.', category: 'daily' }
];
