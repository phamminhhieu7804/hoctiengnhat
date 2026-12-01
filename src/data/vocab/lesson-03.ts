import { buildLessonVocab } from './vocab-helper';

export const LESSON_03_VOCAB = buildLessonVocab(3, [
  { o: 1, kana: 'ここ', kanji: null, vi: 'chỗ này, đằng này, đây (gần người nói)' },
  { o: 2, kana: 'そこ', kanji: null, vi: 'chỗ đó, đó (gần người nghe)' },
  {
    o: 3,
    kana: 'あそこ',
    kanji: null,
    vi: 'chỗ kia, đằng kia, kia (xa cả người nói và người nghe)'
  },
  { o: 4, kana: 'どこ', kanji: null, vi: 'chỗ nào, đâu' },
  {
    o: 5,
    kana: 'こちら',
    kanji: null,
    vi: 'phía này, đằng này, chỗ này, đây (cách nói lịch sự của ここ)'
  },
  {
    o: 6,
    kana: 'そちら',
    kanji: null,
    vi: 'phía đó, đằng đó, chỗ đó, đó (cách nói lịch sự của そこ)'
  },
  {
    o: 7,
    kana: 'あちら',
    kanji: null,
    vi: 'phía kia, đằng kia, chỗ kia, kia (cách nói lịch sự của あそこ)'
  },
  {
    o: 8,
    kana: 'どちら',
    kanji: null,
    vi: 'phía nào, đằng nào, chỗ nào, đâu (cách nói lịch sự của どこ)'
  },
  { o: 9, kana: 'きょうしつ', kanji: '教室', vi: 'lớp học, phòng học' },
  { o: 10, kana: 'しょくどう', kanji: '食堂', vi: 'nhà ăn' },
  { o: 11, kana: 'じむしょ', kanji: '事務所', vi: 'văn phòng' },
  { o: 12, kana: 'かいぎしつ', kanji: '会議室', vi: 'phòng họp' },
  { o: 13, kana: 'うけつけ', kanji: '受付', vi: 'quầy lễ tân, phòng thường trực' },
  { o: 14, kana: 'ロビー', kanji: null, vi: 'hành lang, đại sảnh' },
  { o: 15, kana: 'へや', kanji: '部屋', vi: 'căn phòng', extraVi: ['phòng'] },
  {
    o: 16,
    kana: 'トイレ',
    kanji: null,
    vi: 'toa-lét, nhà vệ sinh, phòng vệ sinh',
    altJa: ['おてあらい', 'お手洗い'],
    extraVi: ['toa lét', 'toilet']
  },
  { o: 17, kana: 'かいだん', kanji: '階段', vi: 'cầu thang' },
  { o: 18, kana: 'エレベーター', kanji: null, vi: 'thang máy' },
  { o: 19, kana: 'エスカレーター', kanji: null, vi: 'thang cuốn' },
  { o: 20, kana: 'じどうはんばいき', kanji: '自動販売機', vi: 'máy bán hàng tự động' },
  { o: 21, kana: 'でんわ', kanji: '電話', vi: 'điện thoại' },
  {
    o: 22,
    kana: '[お]くに',
    kanji: '[お]国',
    vi: 'nước (của bạn/anh/chị)',
    extraVi: ['nước', 'đất nước', 'quốc gia']
  },
  { o: 23, kana: 'かいしゃ', kanji: '会社', vi: 'công ty' },
  { o: 24, kana: 'うち', kanji: null, vi: 'nhà' },
  { o: 25, kana: 'くつ', kanji: '靴', vi: 'giày' },
  { o: 26, kana: 'ネクタイ', kanji: null, vi: 'cà vạt' },
  { o: 27, kana: 'ワイン', kanji: null, vi: 'rượu vang' },
  {
    o: 28,
    kana: 'うりば',
    kanji: '売り場',
    vi: 'quầy bán (trong một bách hóa, v.v.)',
    extraVi: ['quầy bán hàng']
  },
  { o: 29, kana: 'ちか', kanji: '地下', vi: 'tầng hầm, dưới mặt đất' },
  {
    o: 30,
    kana: '〜かい',
    kanji: '〜階',
    vi: 'tầng thứ —',
    altJa: ['〜がい'],
    extraVi: ['tầng', 'tầng thứ']
  },
  { o: 31, kana: 'なんがい', kanji: '何階', vi: 'tầng mấy' },
  { o: 32, kana: '〜えん', kanji: '〜円', vi: '— yên', extraVi: ['yên'] },
  { o: 33, kana: 'いくら', kanji: null, vi: 'bao nhiêu tiền' },
  { o: 34, kana: 'ひゃく', kanji: '百', vi: 'trăm' },
  { o: 35, kana: 'せん', kanji: '千', vi: 'nghìn', extraVi: ['ngàn'] },
  { o: 36, kana: 'まん', kanji: '万', vi: 'mười nghìn, vạn' },
  { o: 37, kana: 'すみません。', kanji: null, vi: 'Xin lỗi.' }
]);
