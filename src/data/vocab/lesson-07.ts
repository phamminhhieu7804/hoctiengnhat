import { buildLessonVocab } from './vocab-helper';

export const LESSON_07_VOCAB = buildLessonVocab(7, [
  { o: 1, kana: 'きります', kanji: '切ります', vi: 'cắt', note: 'Nhóm I (dễ nhầm Nhóm II)' },
  { o: 2, kana: 'おくります', kanji: '送ります', vi: 'gửi', note: 'Nhóm I' },
  { o: 3, kana: 'あげます', kanji: null, vi: 'cho, tặng', note: 'Nhóm II' },
  { o: 4, kana: 'もらいます', kanji: null, vi: 'nhận', note: 'Nhóm I' },
  {
    o: 5,
    kana: 'かします',
    kanji: '貸します',
    vi: 'cho mượn, cho vay',
    note: 'Nhóm I (1 Hiragana trước します)'
  },
  {
    o: 6,
    kana: 'かります',
    kanji: '借ります',
    vi: 'mượn, vay',
    note: 'Nhóm II (ngoại lệ cột い: り)'
  },
  { o: 7, kana: 'おしえます', kanji: '教えます', vi: 'dạy', note: 'Nhóm II' },
  { o: 8, kana: 'ならいます', kanji: '習います', vi: 'học, tập', note: 'Nhóm I' },
  {
    o: 9,
    kana: 'かけます [でんわを〜]',
    kanji: 'かけます [電話を〜]',
    vi: 'gọi [điện thoại]',
    note: 'Nhóm II',
    altJa: ['かけます', 'でんわをかけます', '電話をかけます'],
    extraVi: ['gọi', 'gọi điện thoại', 'gọi điện']
  },
  { o: 10, kana: 'て', kanji: '手', vi: 'tay' },
  { o: 11, kana: 'はし', kanji: null, vi: 'đũa' },
  { o: 12, kana: 'スプーン', kanji: null, vi: 'thìa', extraVi: ['muỗng'] },
  { o: 13, kana: 'ナイフ', kanji: null, vi: 'dao' },
  { o: 14, kana: 'フォーク', kanji: null, vi: 'dĩa, nĩa' },
  { o: 15, kana: 'はさみ', kanji: null, vi: 'kéo' },
  {
    o: 16,
    kana: 'パソコン',
    kanji: null,
    vi: 'máy vi tính cá nhân',
    extraVi: ['máy tính', 'laptop', 'pc']
  },
  { o: 17, kana: 'ケータイ', kanji: null, vi: 'điện thoại di động' },
  { o: 18, kana: 'メール', kanji: null, vi: 'thư điện tử, email' },
  { o: 19, kana: 'ねんがじょう', kanji: '年賀状', vi: 'thiệp mừng năm mới' },
  { o: 20, kana: 'パンチ', kanji: null, vi: 'cái đục lỗ', extraVi: ['đục lỗ'] },
  { o: 21, kana: 'ホッチキス', kanji: null, vi: 'cái dập ghim', extraVi: ['dập ghim', 'bấm ghim'] },
  { o: 22, kana: 'セロテープ', kanji: null, vi: 'băng dính', extraVi: ['băng keo'] },
  {
    o: 23,
    kana: 'けしゴム',
    kanji: '消しゴム',
    vi: 'cái tẩy, cục tẩy',
    extraVi: ['gôm', 'cục gôm', 'tẩy']
  },
  { o: 24, kana: 'かみ', kanji: '紙', vi: 'giấy' },
  { o: 25, kana: 'はな', kanji: '花', vi: 'hoa' },
  { o: 26, kana: 'シャツ', kanji: null, vi: 'áo sơ mi' },
  { o: 27, kana: 'プレゼント', kanji: null, vi: 'quà tặng, tặng phẩm' },
  { o: 28, kana: 'にもつ', kanji: '荷物', vi: 'đồ đạc, hành lý' },
  { o: 29, kana: 'おかね', kanji: 'お金', vi: 'tiền' },
  { o: 30, kana: 'きっぷ', kanji: '切符', vi: 'vé' },
  { o: 31, kana: 'クリスマス', kanji: null, vi: 'Giáng sinh', extraVi: ['noel'] },
  {
    o: 32,
    kana: 'ちち',
    kanji: '父',
    vi: 'bố (dùng khi nói về bố mình)',
    extraVi: ['bố mình', 'bố tôi', 'ba mình']
  },
  {
    o: 33,
    kana: 'はは',
    kanji: '母',
    vi: 'mẹ (dùng khi nói về mẹ mình)',
    extraVi: ['mẹ mình', 'mẹ tôi']
  },
  {
    o: 34,
    kana: 'おとうさん',
    kanji: 'お父さん',
    vi: 'bố (dùng khi nói về bố người khác và khi xưng hô với bố mình)',
    extraVi: ['bố người khác']
  },
  {
    o: 35,
    kana: 'おかあさん',
    kanji: 'お母さん',
    vi: 'mẹ (dùng khi nói về mẹ người khác và khi xưng hô với mẹ mình)',
    extraVi: ['mẹ người khác']
  },
  { o: 36, kana: 'もう', kanji: null, vi: 'đã, rồi' },
  { o: 37, kana: 'まだ', kanji: null, vi: 'chưa' },
  { o: 38, kana: 'これから', kanji: null, vi: 'từ bây giờ, sau đây' }
]);
