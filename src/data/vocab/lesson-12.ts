import { buildLessonVocab } from './vocab-helper';

export const LESSON_12_VOCAB = buildLessonVocab(12, [
  {
    o: 1,
    kana: 'かんたん[な]',
    kanji: '簡単[な]',
    vi: 'đơn giản, dễ',
    altJa: ['かんたん', '簡単']
  },
  { o: 2, kana: 'ちかい', kanji: '近い', vi: 'gần' },
  { o: 3, kana: 'とおい', kanji: '遠い', vi: 'xa' },
  { o: 4, kana: 'はやい', kanji: '速い、早い', vi: 'nhanh, sớm' },
  { o: 5, kana: 'おそい', kanji: '遅い', vi: 'chậm, muộn' },
  {
    o: 6,
    kana: 'おおい [ひとが〜]',
    kanji: '多い [人が〜]',
    vi: 'nhiều [người]',
    altJa: ['おおい', '多い'],
    extraVi: ['nhiều', 'nhiều người']
  },
  {
    o: 7,
    kana: 'すくない [ひとが〜]',
    kanji: '少ない [人が〜]',
    vi: 'ít [người]',
    altJa: ['すくない', '少ない'],
    extraVi: ['ít', 'ít người']
  },
  { o: 8, kana: 'あたたかい', kanji: '暖かい、温かい', vi: 'ấm' },
  { o: 9, kana: 'すずしい', kanji: '涼しい', vi: 'mát' },
  { o: 10, kana: 'あまい', kanji: '甘い', vi: 'ngọt' },
  { o: 11, kana: 'からい', kanji: '辛い', vi: 'cay' },
  { o: 12, kana: 'おもい', kanji: '重い', vi: 'nặng' },
  { o: 13, kana: 'かるい', kanji: '軽い', vi: 'nhẹ' },
  {
    o: 14,
    kana: 'いい [コーヒーが〜]',
    kanji: null,
    vi: 'thích, chọn, dùng [cà phê]',
    altJa: ['いい'],
    extraVi: ['thích', 'chọn', 'dùng']
  },
  { o: 15, kana: 'きせつ', kanji: '季節', vi: 'mùa' },
  { o: 16, kana: 'はる', kanji: '春', vi: 'mùa xuân' },
  { o: 17, kana: 'なつ', kanji: '夏', vi: 'mùa hè' },
  { o: 18, kana: 'あき', kanji: '秋', vi: 'mùa thu' },
  { o: 19, kana: 'ふゆ', kanji: '冬', vi: 'mùa đông' },
  { o: 20, kana: 'てんき', kanji: '天気', vi: 'thời tiết' },
  { o: 21, kana: 'あめ', kanji: '雨', vi: 'mưa' },
  { o: 22, kana: 'ゆき', kanji: '雪', vi: 'tuyết' },
  { o: 23, kana: 'くもり', kanji: '曇り', vi: 'có mây', extraVi: ['nhiều mây'] },
  { o: 24, kana: 'ホテル', kanji: null, vi: 'khách sạn' },
  { o: 25, kana: 'くうこう', kanji: '空港', vi: 'sân bay' },
  { o: 26, kana: 'うみ', kanji: '海', vi: 'biển, đại dương' },
  { o: 27, kana: 'せかい', kanji: '世界', vi: 'thế giới' },
  {
    o: 28,
    kana: 'パーティー',
    kanji: null,
    vi: 'tiệc',
    note: '〜を します: tổ chức tiệc, mở tiệc',
    extraVi: ['bữa tiệc']
  },
  { o: 29, kana: '[お]まつり', kanji: '[お]祭り', vi: 'lễ hội' },
  {
    o: 30,
    kana: 'すきやき',
    kanji: 'すき焼き',
    vi: 'Sukiyaki (món lẩu thịt bò, rau)',
    extraVi: ['sukiyaki', 'lẩu sukiyaki']
  },
  {
    o: 31,
    kana: 'さしみ',
    kanji: '刺身',
    vi: 'Sashimi (món gỏi cá sống)',
    extraVi: ['sashimi', 'gỏi cá sống']
  },
  {
    o: 32,
    kana: '[お]すし',
    kanji: null,
    vi: 'Sushi (món cơm trộn giấm có cá tươi ở trên)',
    extraVi: ['sushi']
  },
  {
    o: 33,
    kana: 'てんぷら',
    kanji: null,
    vi: 'Tempura (món hải sản và rau chiên tẩm bột)',
    extraVi: ['tempura']
  },
  { o: 34, kana: 'ぶたにく', kanji: '豚肉', vi: 'thịt heo, thịt lợn' },
  { o: 35, kana: 'とりにく', kanji: 'とり肉', vi: 'thịt gà' },
  { o: 36, kana: 'ぎゅうにく', kanji: '牛肉', vi: 'thịt bò' },
  { o: 37, kana: 'レモン', kanji: null, vi: 'chanh' },
  {
    o: 38,
    kana: 'いけばな',
    kanji: '生け花',
    vi: 'nghệ thuật cắm hoa',
    note: '〜を します: cắm hoa',
    extraVi: ['cắm hoa']
  },
  { o: 39, kana: 'もみじ', kanji: '紅葉', vi: 'cây lá đỏ, lá đỏ' },
  { o: 40, kana: 'どちら', kanji: null, vi: 'cái nào (trong hai cái)', extraVi: ['cái nào'] },
  { o: 41, kana: 'どちらも', kanji: null, vi: 'cả hai' },
  { o: 42, kana: 'いちばん', kanji: null, vi: 'nhất' },
  { o: 43, kana: 'ずっと', kanji: null, vi: '(hơn) hẳn, suốt', extraVi: ['hơn hẳn', 'suốt'] },
  { o: 44, kana: 'はじめて', kanji: '初めて', vi: 'lần đầu tiên' }
]);
