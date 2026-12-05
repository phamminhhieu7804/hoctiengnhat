import { buildLessonVocab } from './vocab-helper';

export const LESSON_06_VOCAB = buildLessonVocab(6, [
  { o: 1, kana: 'たべます', kanji: '食べます', vi: 'ăn', note: 'Nhóm II' },
  { o: 2, kana: 'のみます', kanji: '飲みます', vi: 'uống', note: 'Nhóm I' },
  {
    o: 3,
    kana: 'すいます [たばこを〜]',
    kanji: '吸います',
    vi: 'hút [thuốc lá]',
    note: 'Nhóm I (thể ない: すわない)',
    altJa: ['すいます', 'たばこをすいます', 'たばこを吸います'],
    extraVi: ['hút', 'hút thuốc', 'hút thuốc lá']
  },
  { o: 4, kana: 'みます', kanji: '見ます', vi: 'nhìn, xem', note: 'Nhóm II (ngoại lệ cột い: み)' },
  { o: 5, kana: 'ききます', kanji: '聞きます', vi: 'nghe', note: 'Nhóm I' },
  { o: 6, kana: 'よみます', kanji: '読みます', vi: 'đọc', note: 'Nhóm I' },
  {
    o: 7,
    kana: 'かきます',
    kanji: '書きます',
    vi: 'viết',
    note: 'Nhóm I • かきます còn có nghĩa là "vẽ" (viết bằng Hiragana)',
    extraVi: ['vẽ']
  },
  { o: 8, kana: 'かいます', kanji: '買います', vi: 'mua', note: 'Nhóm I (thể ない: かわない)' },
  {
    o: 9,
    kana: 'とります [しゃしんを〜]',
    kanji: '撮ります',
    vi: 'chụp [ảnh]',
    note: 'Nhóm I',
    altJa: ['とります', 'しゃしんをとります', '写真をとります', '写真を撮ります'],
    extraVi: ['chụp', 'chụp ảnh']
  },
  { o: 10, kana: 'します', kanji: null, vi: 'làm, chơi', note: 'Nhóm III (bất quy tắc)' },
  {
    o: 11,
    kana: 'あいます [ともだちに〜]',
    kanji: '会います',
    vi: 'gặp [bạn]',
    note: 'Nhóm I (thể ない: あわない)',
    altJa: ['あいます', 'ともだちにあいます', '友達に会います'],
    extraVi: ['gặp', 'gặp bạn']
  },
  { o: 12, kana: 'ごはん', kanji: null, vi: 'bữa ăn, cơm' },
  { o: 13, kana: 'あさごはん', kanji: '朝ごはん', vi: 'cơm sáng, bữa sáng' },
  { o: 14, kana: 'ひるごはん', kanji: '昼ごはん', vi: 'cơm trưa, bữa trưa' },
  { o: 15, kana: 'ばんごはん', kanji: '晩ごはん', vi: 'cơm tối, bữa tối' },
  { o: 16, kana: 'パン', kanji: null, vi: 'bánh mì' },
  { o: 17, kana: 'たまご', kanji: '卵', vi: 'trứng' },
  { o: 18, kana: 'にく', kanji: '肉', vi: 'thịt' },
  { o: 19, kana: 'さかな', kanji: '魚', vi: 'cá' },
  { o: 20, kana: 'やさい', kanji: '野菜', vi: 'rau' },
  { o: 21, kana: 'くだもの', kanji: '果物', vi: 'hoa quả, trái cây' },
  { o: 22, kana: 'みず', kanji: '水', vi: 'nước' },
  { o: 23, kana: 'おちゃ', kanji: 'お茶', vi: 'trà, trà xanh' },
  { o: 24, kana: 'こうちゃ', kanji: '紅茶', vi: 'trà đen', extraVi: ['hồng trà'] },
  {
    o: 25,
    kana: 'ぎゅうにゅう',
    kanji: '牛乳',
    vi: 'sữa bò (sữa)',
    altJa: ['ミルク'],
    extraVi: ['sữa', 'sữa bò']
  },
  { o: 26, kana: 'ジュース', kanji: null, vi: 'nước hoa quả', extraVi: ['nước ép'] },
  { o: 27, kana: 'ビール', kanji: null, vi: 'bia' },
  {
    o: 28,
    kana: '[お]さけ',
    kanji: '[お]酒',
    vi: 'rượu, rượu gạo Nhật Bản',
    extraVi: ['rượu sake']
  },
  { o: 29, kana: 'たばこ', kanji: null, vi: 'thuốc lá' },
  { o: 30, kana: 'てがみ', kanji: '手紙', vi: 'thư' },
  { o: 31, kana: 'レポート', kanji: null, vi: 'báo cáo' },
  { o: 32, kana: 'しゃしん', kanji: '写真', vi: 'ảnh', extraVi: ['bức ảnh'] },
  { o: 33, kana: 'ビデオ', kanji: null, vi: 'băng video, đầu video', extraVi: ['video'] },
  { o: 34, kana: 'みせ', kanji: '店', vi: 'cửa hàng, tiệm' },
  { o: 35, kana: 'にわ', kanji: '庭', vi: 'vườn' },
  {
    o: 36,
    kana: 'しゅくだい',
    kanji: '宿題',
    vi: 'bài tập về nhà',
    note: '〜を します: làm bài tập về nhà',
    extraVi: ['bài tập']
  },
  {
    o: 37,
    kana: 'テニス',
    kanji: null,
    vi: 'quần vợt',
    note: '〜を します: đánh quần vợt',
    extraVi: ['tennis']
  },
  { o: 38, kana: 'サッカー', kanji: null, vi: 'bóng đá', note: '〜を します: chơi bóng đá' },
  {
    o: 39,
    kana: '[お]はなみ',
    kanji: '[お]花見',
    vi: '(việc) ngắm hoa anh đào',
    note: '〜を します: ngắm hoa anh đào',
    extraVi: ['ngắm hoa anh đào', 'ngắm hoa']
  },
  { o: 40, kana: 'なに', kanji: '何', vi: 'cái gì, gì' },
  { o: 41, kana: 'いっしょに', kanji: null, vi: 'cùng, cùng nhau' },
  { o: 42, kana: 'ちょっと', kanji: null, vi: 'một chút' },
  { o: 43, kana: 'いつも', kanji: null, vi: 'luôn luôn, lúc nào cũng' },
  { o: 44, kana: 'ときどき', kanji: '時々', vi: 'thỉnh thoảng' },
  { o: 45, kana: 'それから', kanji: null, vi: 'sau đó, tiếp theo' },
  { o: 46, kana: 'ええ', kanji: null, vi: 'vâng/được', extraVi: ['vâng', 'được', 'ừ'] },
  {
    o: 47,
    kana: 'いいですね。',
    kanji: null,
    vi: 'Được đấy nhỉ./Hay quá.',
    extraVi: ['được đấy nhỉ', 'hay quá', 'tốt quá']
  },
  {
    o: 48,
    kana: 'わかりました。',
    kanji: null,
    vi: 'Tôi hiểu rồi./Vâng ạ.',
    extraVi: ['tôi hiểu rồi', 'vâng ạ', 'hiểu rồi']
  }
]);
