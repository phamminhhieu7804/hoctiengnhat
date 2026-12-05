import { buildLessonVocab } from './vocab-helper';

export const LESSON_09_VOCAB = buildLessonVocab(9, [
  { o: 1, kana: 'わかります', kanji: null, vi: 'hiểu, nắm được', note: 'Nhóm I (dùng trợ từ が)' },
  {
    o: 2,
    kana: 'あります',
    kanji: null,
    vi: 'có (sở hữu)',
    note: 'Nhóm I (thể ない: ない)',
    extraVi: ['có']
  },
  { o: 3, kana: 'すき[な]', kanji: '好き[な]', vi: 'thích', altJa: ['すき', '好き'] },
  {
    o: 4,
    kana: 'きらい[な]',
    kanji: '嫌い[な]',
    vi: 'ghét, không thích',
    altJa: ['きらい', '嫌い']
  },
  { o: 5, kana: 'じょうず[な]', kanji: '上手[な]', vi: 'giỏi, khéo', altJa: ['じょうず', '上手'] },
  { o: 6, kana: 'へた[な]', kanji: '下手[な]', vi: 'kém', altJa: ['へた', '下手'] },
  { o: 7, kana: 'のみもの', kanji: '飲み物', vi: 'đồ uống' },
  {
    o: 8,
    kana: 'りょうり',
    kanji: '料理',
    vi: 'món ăn, việc nấu ăn',
    note: '〜を します: nấu ăn',
    extraVi: ['nấu ăn']
  },
  { o: 9, kana: 'スポーツ', kanji: null, vi: 'thể thao', note: '〜を します: chơi thể thao' },
  { o: 10, kana: 'やきゅう', kanji: '野球', vi: 'bóng chày', note: '〜を します: chơi bóng chày' },
  { o: 11, kana: 'ダンス', kanji: null, vi: 'nhảy, khiêu vũ', note: '〜を します: nhảy, khiêu vũ' },
  {
    o: 12,
    kana: 'りょこう',
    kanji: '旅行',
    vi: 'du lịch, chuyến du lịch',
    note: '〜[を] します: du lịch'
  },
  { o: 13, kana: 'おんがく', kanji: '音楽', vi: 'âm nhạc' },
  { o: 14, kana: 'うた', kanji: '歌', vi: 'bài hát' },
  { o: 15, kana: 'クラシック', kanji: null, vi: 'nhạc cổ điển' },
  { o: 16, kana: 'ジャズ', kanji: null, vi: 'nhạc jazz' },
  { o: 17, kana: 'コンサート', kanji: null, vi: 'buổi hòa nhạc', extraVi: ['hòa nhạc'] },
  { o: 18, kana: 'カラオケ', kanji: null, vi: 'karaoke' },
  {
    o: 19,
    kana: 'かぶき',
    kanji: '歌舞伎',
    vi: 'Kabuki (một thể loại ca kịch truyền thống của Nhật)',
    extraVi: ['kabuki', 'kịch kabuki']
  },
  { o: 20, kana: 'え', kanji: '絵', vi: 'tranh, hội họa' },
  { o: 21, kana: 'じ', kanji: '字', vi: 'chữ' },
  { o: 22, kana: 'かんじ', kanji: '漢字', vi: 'chữ Hán', extraVi: ['kanji'] },
  { o: 23, kana: 'ひらがな', kanji: null, vi: 'chữ Hiragana', extraVi: ['hiragana'] },
  { o: 24, kana: 'かたかな', kanji: null, vi: 'chữ Katakana', extraVi: ['katakana'] },
  { o: 25, kana: 'ローマじ', kanji: 'ローマ字', vi: 'chữ La Mã', extraVi: ['chữ la mã', 'romaji'] },
  { o: 26, kana: 'こまかい おかね', kanji: '細かい お金', vi: 'tiền lẻ' },
  { o: 27, kana: 'チケット', kanji: null, vi: 'vé' },
  { o: 28, kana: 'じかん', kanji: '時間', vi: 'thời gian' },
  { o: 29, kana: 'ようじ', kanji: '用事', vi: 'việc bận, công chuyện' },
  {
    o: 30,
    kana: 'やくそく',
    kanji: '約束',
    vi: 'cuộc hẹn, lời hứa',
    note: '〜[を] します: hứa, hẹn'
  },
  {
    o: 31,
    kana: 'アルバイト',
    kanji: null,
    vi: 'việc làm thêm',
    note: '〜を します: làm thêm',
    extraVi: ['làm thêm']
  },
  {
    o: 32,
    kana: 'ごしゅじん',
    kanji: 'ご主人',
    vi: 'chồng (dùng khi nói về chồng người khác)',
    extraVi: ['chồng người khác']
  },
  {
    o: 33,
    kana: 'おっと／しゅじん',
    kanji: '夫／主人',
    vi: 'chồng (dùng khi nói về chồng mình)',
    altJa: ['おっと', 'しゅじん', '夫', '主人'],
    extraVi: ['chồng mình']
  },
  {
    o: 34,
    kana: 'おくさん',
    kanji: '奥さん',
    vi: 'vợ (dùng khi nói về vợ người khác)',
    extraVi: ['vợ người khác']
  },
  {
    o: 35,
    kana: 'つま／かない',
    kanji: '妻／家内',
    vi: 'vợ (dùng khi nói về vợ mình)',
    altJa: ['つま', 'かない', '妻', '家内'],
    extraVi: ['vợ mình']
  },
  { o: 36, kana: 'こども', kanji: '子ども', vi: 'con cái', extraVi: ['trẻ con', 'con'] },
  { o: 37, kana: 'よく', kanji: null, vi: 'tốt, rõ (chỉ mức độ)' },
  { o: 38, kana: 'だいたい', kanji: null, vi: 'đại khái, đại thể' },
  { o: 39, kana: 'たくさん', kanji: null, vi: 'nhiều' },
  { o: 40, kana: 'すこし', kanji: '少し', vi: 'ít, một ít' },
  {
    o: 41,
    kana: 'ぜんぜん',
    kanji: '全然',
    vi: 'hoàn toàn ~ không (dùng với thể phủ định)',
    extraVi: ['hoàn toàn không']
  },
  { o: 42, kana: 'はやく', kanji: '早く、速く', vi: 'sớm, nhanh' },
  { o: 43, kana: '〜から', kanji: null, vi: 'vì ~', extraVi: ['vì'] },
  { o: 44, kana: 'どうして', kanji: null, vi: 'tại sao' }
]);
