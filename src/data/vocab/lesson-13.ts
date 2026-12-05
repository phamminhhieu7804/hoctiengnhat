import { buildLessonVocab } from './vocab-helper';

export const LESSON_13_VOCAB = buildLessonVocab(13, [
  { o: 1, kana: 'あそびます', kanji: '遊びます', vi: 'chơi', note: 'Nhóm I' },
  { o: 2, kana: 'およぎます', kanji: '泳ぎます', vi: 'bơi', note: 'Nhóm I' },
  { o: 3, kana: 'むかえます', kanji: '迎えます', vi: 'đón', note: 'Nhóm II' },
  {
    o: 4,
    kana: 'つかれます',
    kanji: '疲れます',
    vi: 'mệt',
    note: 'Nhóm II • khi nói trạng thái đã mệt rồi dùng つかれました'
  },
  {
    o: 5,
    kana: 'けっこんします',
    kanji: '結婚します',
    vi: 'kết hôn, lập gia đình, cưới',
    note: 'Nhóm III (≥3 Hiragana + します)'
  },
  {
    o: 6,
    kana: 'かいものします',
    kanji: '買い物します',
    vi: 'mua sắm, mua hàng',
    note: 'Nhóm III (≥3 Hiragana + します)'
  },
  {
    o: 7,
    kana: 'しょくじします',
    kanji: '食事します',
    vi: 'ăn cơm, dùng bữa',
    note: 'Nhóm III (≥3 Hiragana + します)'
  },
  {
    o: 8,
    kana: 'さんぽします [こうえんを〜]',
    kanji: '散歩します [公園を〜]',
    vi: 'đi dạo [ở công viên]',
    note: 'Nhóm III (≥3 Hiragana + します)',
    altJa: ['さんぽします', '散歩します', 'こうえんをさんぽします', '公園を散歩します'],
    extraVi: ['đi dạo', 'đi dạo ở công viên']
  },
  {
    o: 9,
    kana: 'たいへん[な]',
    kanji: '大変[な]',
    vi: 'vất vả, khó khăn, khổ',
    altJa: ['たいへん', '大変']
  },
  { o: 10, kana: 'ほしい', kanji: '欲しい', vi: 'muốn có', extraVi: ['muốn'] },
  { o: 11, kana: 'ひろい', kanji: '広い', vi: 'rộng' },
  { o: 12, kana: 'せまい', kanji: '狭い', vi: 'chật, hẹp' },
  { o: 13, kana: 'プール', kanji: null, vi: 'bể bơi', extraVi: ['hồ bơi'] },
  { o: 14, kana: 'かわ', kanji: '川', vi: 'sông' },
  { o: 15, kana: 'びじゅつ', kanji: '美術', vi: 'mỹ thuật' },
  {
    o: 16,
    kana: 'つり',
    kanji: '釣り',
    vi: 'việc câu cá',
    note: '〜を します: câu cá',
    extraVi: ['câu cá']
  },
  {
    o: 17,
    kana: 'スキー',
    kanji: null,
    vi: 'việc trượt tuyết',
    note: '〜を します: trượt tuyết',
    extraVi: ['trượt tuyết']
  },
  { o: 18, kana: 'しゅうまつ', kanji: '週末', vi: 'cuối tuần' },
  { o: 19, kana: '[お]しょうがつ', kanji: '[お]正月', vi: 'Tết' },
  { o: 20, kana: '〜ごろ', kanji: null, vi: 'khoảng 〜 (dùng cho thời gian)', extraVi: ['khoảng'] },
  { o: 21, kana: 'なにか', kanji: '何か', vi: 'cái gì đó' },
  { o: 22, kana: 'どこか', kanji: null, vi: 'đâu đó, chỗ nào đó' },
  {
    o: 23,
    kana: 'のどが かわきます',
    kanji: null,
    vi: 'khát',
    note: 'Nhóm I (dùng trợ từ が) • khi nói trạng thái đang khát dùng のどが かわきました',
    extraVi: ['khát nước']
  },
  {
    o: 24,
    kana: 'おなかが すきます',
    kanji: null,
    vi: 'đói',
    note: 'Nhóm I (dùng trợ từ が) • khi nói trạng thái đang đói dùng おなかが すきました',
    extraVi: ['đói bụng']
  },
  {
    o: 25,
    kana: 'そう しましょう。',
    kanji: null,
    vi: 'Nhất trí./Hãy làm vậy đi.',
    extraVi: ['nhất trí', 'hãy làm vậy đi']
  },
  {
    o: 26,
    kana: 'ごちゅうもんは？',
    kanji: 'ご注文は？',
    vi: 'Anh/Chị dùng món gì ạ?',
    extraVi: ['anh chị dùng món gì ạ', 'gọi món gì ạ']
  },
  { o: 27, kana: 'ていしょく', kanji: '定食', vi: 'cơm suất, cơm phần' },
  {
    o: 28,
    kana: 'ぎゅうどん',
    kanji: '牛どん',
    vi: 'món cơm với thịt bò ở trên',
    extraVi: ['cơm thịt bò']
  },
  {
    o: 29,
    kana: '[しょうしょう] おまち ください。',
    kanji: '[少々] お待ち ください。',
    vi: 'Xin anh/chị vui lòng đợi [một chút].',
    altJa: ['おまちください', 'しょうしょうおまちください'],
    extraVi: ['vui lòng đợi một chút', 'xin vui lòng đợi']
  },
  {
    o: 30,
    kana: '〜で ございます。',
    kanji: null,
    vi: 'là (cách nói lịch sự của です)',
    extraVi: ['là']
  },
  { o: 31, kana: 'べつべつに', kanji: '別々に', vi: 'riêng, riêng ra' }
]);
