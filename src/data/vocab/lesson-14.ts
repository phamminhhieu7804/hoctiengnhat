import { buildLessonVocab } from './vocab-helper';

export const LESSON_14_VOCAB = buildLessonVocab(14, [
  { o: 1, kana: 'つけます', kanji: null, vi: 'bật (điện, điều hòa)', note: 'Nhóm II' },
  { o: 2, kana: 'けします', kanji: '消します', vi: 'tắt', note: 'Nhóm I' },
  { o: 3, kana: 'あけます', kanji: '開けます', vi: 'mở', note: 'Nhóm II' },
  { o: 4, kana: 'しめます', kanji: '閉めます', vi: 'đóng (cửa, cửa sổ)', note: 'Nhóm II' },
  { o: 5, kana: 'いそぎます', kanji: '急ぎます', vi: 'vội, gấp', note: 'Nhóm I' },
  { o: 6, kana: 'まちます', kanji: '待ちます', vi: 'đợi, chờ', note: 'Nhóm I' },
  { o: 7, kana: 'もちます', kanji: '持ちます', vi: 'mang, cầm', note: 'Nhóm I' },
  { o: 8, kana: 'とります', kanji: '取ります', vi: 'lấy, chuyển', note: 'Nhóm I' },
  { o: 9, kana: 'てつだいます', kanji: '手伝います', vi: 'giúp (làm việc gì)', note: 'Nhóm I' },
  { o: 10, kana: 'よびます', kanji: '呼びます', vi: 'gọi', note: 'Nhóm I' },
  { o: 11, kana: 'はなします', kanji: '話します', vi: 'nói, nói chuyện', note: 'Nhóm I' },
  { o: 12, kana: 'つかいます', kanji: '使います', vi: 'dùng, sử dụng', note: 'Nhóm I' },
  { o: 13, kana: 'とめます', kanji: '止めます', vi: 'dừng, đỗ', note: 'Nhóm II' },
  { o: 14, kana: 'みせます', kanji: '見せます', vi: 'cho xem, trình', note: 'Nhóm II' },
  {
    o: 15,
    kana: 'おしえます [じゅうしょを〜]',
    kanji: '教えます [住所を〜]',
    vi: 'nói, cho biết [địa chỉ]',
    altJa: ['おしえます', '教えます'],
    note: 'Nhóm II'
  },
  {
    o: 16,
    kana: 'すわります',
    kanji: '座ります',
    vi: 'ngồi',
    note: 'Nhóm I • Ngồi đâu dùng trợ từ に (いすに座ります)'
  },
  {
    o: 17,
    kana: 'たちます',
    kanji: '立ちます',
    vi: 'đứng',
    note: 'Nhóm I • Đứng đâu dùng trợ từ に (ドアの前に立ちます)'
  },
  {
    o: 18,
    kana: 'はいります [きっさてんに〜]',
    kanji: '入ります [喫茶店に〜]',
    vi: 'vào [quán giải khát]',
    altJa: ['はいります', '入ります'],
    note: 'Nhóm I (nhầm sang II rất hay sai!) • Vào đâu dùng trợ từ に'
  },
  {
    o: 19,
    kana: 'でます [きっさてんを〜]',
    kanji: '出ます [喫茶店を〜]',
    vi: 'ra, ra khỏi [quán giải khát]',
    altJa: ['でます', '出ます'],
    note: 'Nhóm II • Rời khỏi đâu dùng trợ từ を'
  },
  {
    o: 20,
    kana: 'ふります [あめが〜]',
    kanji: '降ります [雨が〜]',
    vi: 'mưa (rơi)',
    altJa: ['ふります', '降ります', 'あめがふります', '雨が降ります'],
    note: 'Nhóm I (hiện tượng tự nhiên dùng が) • phân biệt với 電車を降ります [おります] Nhóm II'
  },
  {
    o: 21,
    kana: 'コピーします',
    kanji: null,
    vi: 'copy, phô-tô',
    note: 'Nhóm III (Katakana + します đều là Nhóm III)'
  },
  { o: 22, kana: 'でんき', kanji: '電気', vi: 'điện, đèn điện' },
  { o: 23, kana: 'エアコン', kanji: null, vi: 'máy điều hòa (nhiệt độ)' },
  { o: 24, kana: 'パスポート', kanji: null, vi: 'hộ chiếu' },
  { o: 25, kana: 'なまえ', kanji: '名前', vi: 'tên' },
  { o: 26, kana: 'じゅうしょ', kanji: '住所', vi: 'địa chỉ' },
  { o: 27, kana: 'ちず', kanji: '地図', vi: 'bản đồ' },
  { o: 28, kana: 'しお', kanji: '塩', vi: 'muối' },
  { o: 29, kana: 'さとう', kanji: '砂糖', vi: 'đường' },
  { o: 30, kana: 'もんだい', kanji: '問題', vi: 'câu hỏi, vấn đề' },
  { o: 31, kana: 'こたえ', kanji: '答え', vi: 'câu trả lời' },
  { o: 32, kana: 'よみかた', kanji: '読み方', vi: 'cách đọc' },
  { o: 33, kana: '〜かた', kanji: '〜方', vi: 'cách 〜' },
  { o: 34, kana: 'まっすぐ', kanji: null, vi: 'thẳng' },
  { o: 35, kana: 'ゆっくり', kanji: null, vi: 'chậm, thong thả, thoải mái' },
  { o: 36, kana: 'すぐ', kanji: null, vi: 'ngay, lập tức' },
  { o: 37, kana: 'また', kanji: null, vi: 'lại' },
  { o: 38, kana: 'あとで', kanji: null, vi: 'sau' },
  { o: 39, kana: 'もう すこし', kanji: 'もう 少し', vi: 'thêm một chút nữa' },
  { o: 40, kana: 'もう 〜', kanji: null, vi: 'thêm 〜' },
  { o: 41, kana: 'さあ', kanji: null, vi: 'thôi/nào (dùng để thúc giục)' },
  { o: 42, kana: 'あれ？', kanji: null, vi: 'Ô! (khi thấy gì lạ/bất ngờ)' },
  {
    o: 43,
    kana: 'しんごうを みぎへ まがって ください。',
    kanji: '信号を 右へ 曲がって ください。',
    vi: 'Anh/Chị hãy rẽ phải ở chỗ đèn tín hiệu.'
  },
  {
    o: 44,
    kana: 'これで おねがいします。',
    kanji: 'これで お願いします。',
    vi: 'Gửi anh tiền này.'
  },
  { o: 45, kana: 'おつり', kanji: 'お釣り', vi: 'tiền thừa, tiền thối lại' }
]);
