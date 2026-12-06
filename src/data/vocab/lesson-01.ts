import { buildLessonVocab } from './vocab-helper';

export const LESSON_01_VOCAB = buildLessonVocab(1, [
  { o: 1, kana: 'わたしたち', kanji: null, vi: 'chúng tôi', note: 'viết tay' },
  { o: 2, kana: 'わたし', kanji: null, vi: 'tôi' },
  {
    o: 3,
    kana: 'あなた',
    kanji: null,
    vi: 'anh/chị, ông/bà, bạn (ngôi thứ II số ít)',
    extraVi: ['anh', 'chị', 'ông', 'bà', 'bạn']
  },
  {
    o: 4,
    kana: 'あの ひと',
    kanji: 'あの 人',
    vi: 'người kia, người đó, anh kia, chị kia',
    altJa: ['あの かた', 'あの 方'],
    note: 'あの かた (あの 方): vị kia – cách nói lịch sự của あの ひと',
    extraVi: ['vị kia']
  },
  {
    o: 5,
    kana: '〜さん',
    kanji: null,
    vi: 'hậu tố lịch sự sau tên (anh, chị, ông, bà ~)',
    note: 'hậu tố thêm sau tên người khác thể hiện lịch sự',
    extraVi: ['san', 'hậu tố lịch sự']
  },
  {
    o: 6,
    kana: '〜ちゃん',
    kanji: null,
    vi: 'hậu tố thêm sau tên trẻ em (bé)',
    extraVi: ['bé', 'chan', 'hậu tố tên trẻ em']
  },
  {
    o: 7,
    kana: '〜じん',
    kanji: '〜人',
    vi: 'người ~',
    note: 'hậu tố mang nghĩa "người ~"; ví dụ アメリカじん: người Mỹ',
    extraVi: ['người']
  },
  {
    o: 8,
    kana: 'せんせい',
    kanji: '先生',
    vi: 'thầy/cô giáo (dùng gọi người khác, không tự xưng nghề của mình)',
    extraVi: ['thầy', 'cô', 'thầy cô', 'thầy cô giáo']
  },
  { o: 9, kana: 'きょうし', kanji: '教師', vi: 'giáo viên (chỉ nghề nghiệp của mình)' },
  {
    o: 10,
    kana: 'がくせい',
    kanji: '学生',
    vi: 'học sinh, sinh viên',
    extraVi: ['học sinh sinh viên']
  },
  { o: 11, kana: 'かいしゃいん', kanji: '会社員', vi: 'nhân viên công ty' },
  {
    o: 12,
    kana: 'しゃいん',
    kanji: '社員',
    vi: 'nhân viên của công ty/hãng [tên] (VD: IMC の社員)',
    note: 'Khác với かいしゃいん (nhân viên công ty nói chung): しゃいん luôn đi kèm tên công ty như IMCの しゃいん',
    extraVi: ['nhân viên của công ty', 'nhân viên hãng']
  },
  { o: 13, kana: 'ぎんこういん', kanji: '銀行員', vi: 'nhân viên ngân hàng' },
  { o: 14, kana: 'いしゃ', kanji: '医者', vi: 'bác sĩ' },
  { o: 15, kana: 'けんきゅうしゃ', kanji: '研究者', vi: 'nhà nghiên cứu' },
  { o: 16, kana: 'だいがく', kanji: '大学', vi: 'đại học, trường đại học' },
  { o: 17, kana: 'びょういん', kanji: '病院', vi: 'bệnh viện' },
  {
    o: 18,
    kana: 'だれ',
    kanji: null,
    vi: 'ai',
    altJa: ['どなた'],
    extraVi: ['vị nào'],
    note: 'どなた là cách nói lịch sự của だれ (vị nào)'
  },
  { o: 19, kana: '〜さい', kanji: '〜歳', vi: '— tuổi', extraVi: ['tuổi'] },
  {
    o: 20,
    kana: 'なんさい',
    kanji: '何歳',
    vi: 'mấy tuổi, bao nhiêu tuổi',
    altJa: ['おいくつ'],
    note: 'おいくつ là cách nói lịch sự của なんさい'
  },
  { o: 21, kana: 'はい', kanji: null, vi: 'vâng, dạ' },
  { o: 22, kana: 'いいえ', kanji: null, vi: 'không' },
  {
    o: 23,
    kana: 'はじめまして。',
    kanji: '初めまして。',
    vi: 'Rất hân hạnh được gặp anh/chị.',
    extraVi: ['rất hân hạnh được gặp', 'xin chào lần đầu gặp']
  },
  {
    o: 24,
    kana: '〜から きました。',
    kanji: '〜から 来ました。',
    vi: 'Tôi đến từ ~.',
    extraVi: ['tôi đến từ', 'đến từ']
  },
  {
    o: 25,
    kana: '[どうぞ] よろしく [おねがいします]。',
    kanji: '[どうぞ] よろしく [お願いします]。',
    vi: 'Rất vui được làm quen với anh/chị.',
    altJa: ['よろしくおねがいします', 'どうぞよろしくおねがいします'],
    note: 'Rất mong được sự giúp đỡ của anh/chị (câu kết thúc khi giới thiệu)',
    extraVi: ['rất vui được làm quen', 'mong được giúp đỡ']
  },
  {
    o: 26,
    kana: 'しつれいですが',
    kanji: '失礼ですが',
    vi: 'Xin lỗi.... (dùng khi hỏi thông tin cá nhân)',
    extraVi: ['xin lỗi']
  },
  {
    o: 27,
    kana: 'おなまえは？',
    kanji: 'お名前は？',
    vi: 'Tên anh/chị là gì?',
    extraVi: ['tên bạn là gì', 'tên anh là gì', 'tên chị là gì']
  },
  {
    o: 28,
    kana: 'こちらは 〜さんです。',
    kanji: null,
    vi: 'Đây là anh/chị/ông/bà ~.',
    extraVi: ['đây là', 'đây là anh', 'đây là chị']
  }
]);
