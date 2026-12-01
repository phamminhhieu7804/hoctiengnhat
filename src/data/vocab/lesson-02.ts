import { buildLessonVocab } from './vocab-helper';

export const LESSON_02_VOCAB = buildLessonVocab(2, [
  { o: 1, kana: 'これ', kanji: null, vi: 'cái này, đây (vật ở gần người nói)' },
  { o: 2, kana: 'それ', kanji: null, vi: 'cái đó, đó (vật ở gần người nghe)' },
  { o: 3, kana: 'あれ', kanji: null, vi: 'cái kia, kia (vật ở xa cả người nói và người nghe)' },
  { o: 4, kana: 'この 〜', kanji: null, vi: '~ này (gần người nói)', extraVi: ['này'] },
  { o: 5, kana: 'その 〜', kanji: null, vi: '~ đó (gần người nghe)', extraVi: ['đó'] },
  {
    o: 6,
    kana: 'あの 〜',
    kanji: null,
    vi: '~ kia (xa cả người nói và người nghe)',
    extraVi: ['kia']
  },
  { o: 7, kana: 'ほん', kanji: '本', vi: 'sách' },
  { o: 8, kana: 'じしょ', kanji: '辞書', vi: 'từ điển' },
  { o: 9, kana: 'ざっし', kanji: '雑誌', vi: 'tạp chí' },
  { o: 10, kana: 'しんぶん', kanji: '新聞', vi: 'báo' },
  { o: 11, kana: 'ノート', kanji: null, vi: 'vở' },
  { o: 12, kana: 'てちょう', kanji: '手帳', vi: 'sổ tay' },
  { o: 13, kana: 'めいし', kanji: '名刺', vi: 'danh thiếp' },
  {
    o: 14,
    kana: 'カード',
    kanji: null,
    vi: 'thẻ (tín dụng), các',
    extraVi: ['thẻ', 'thẻ tín dụng', 'card']
  },
  { o: 15, kana: 'えんぴつ', kanji: '鉛筆', vi: 'bút chì' },
  { o: 16, kana: 'ボールペン', kanji: null, vi: 'bút bi' },
  { o: 17, kana: 'シャープペンシル', kanji: null, vi: 'bút chì kim, bút chì bấm' },
  { o: 18, kana: 'かぎ', kanji: null, vi: 'chìa khóa' },
  { o: 19, kana: 'とけい', kanji: '時計', vi: 'đồng hồ' },
  { o: 20, kana: 'かさ', kanji: '傘', vi: 'ô, dù' },
  { o: 21, kana: 'かばん', kanji: null, vi: 'cặp sách, túi sách', extraVi: ['cặp', 'túi xách'] },
  { o: 22, kana: 'CD', kanji: null, vi: 'đĩa CD', extraVi: ['cd'] },
  { o: 23, kana: 'テレビ', kanji: null, vi: 'tivi', extraVi: ['ti vi'] },
  { o: 24, kana: 'ラジオ', kanji: null, vi: 'radio', extraVi: ['đài'] },
  { o: 25, kana: 'カメラ', kanji: null, vi: 'máy ảnh' },
  { o: 26, kana: 'コンピューター', kanji: null, vi: 'máy vi tính', extraVi: ['máy tính'] },
  { o: 27, kana: 'くるま', kanji: '車', vi: 'ô tô, xe hơi' },
  { o: 28, kana: 'つくえ', kanji: '机', vi: 'bàn' },
  { o: 29, kana: 'いす', kanji: null, vi: 'ghế' },
  { o: 30, kana: 'チョコレート', kanji: null, vi: 'sôcôla', extraVi: ['sô cô la', 'chocolate'] },
  { o: 31, kana: 'コーヒー', kanji: null, vi: 'cà phê' },
  {
    o: 32,
    kana: '[お]みやげ',
    kanji: '[お]土産',
    vi: 'quà (mua khi đi xa về hoặc mang đi khi thăm nhà người nào đó)',
    extraVi: ['quà', 'quà lưu niệm']
  },
  { o: 33, kana: 'えいご', kanji: '英語', vi: 'tiếng Anh' },
  { o: 34, kana: 'にほんご', kanji: '日本語', vi: 'tiếng Nhật' },
  { o: 35, kana: '〜ご', kanji: '〜語', vi: 'tiếng ~', extraVi: ['tiếng', 'ngôn ngữ'] },
  { o: 36, kana: 'なん', kanji: '何', vi: 'gì, cái gì' },
  { o: 37, kana: 'そう', kanji: null, vi: 'vậy', extraVi: ['đúng vậy'] }
]);
