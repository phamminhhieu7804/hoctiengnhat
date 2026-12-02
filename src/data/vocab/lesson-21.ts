import { buildLessonVocab } from './vocab-helper';

export const LESSON_21_VOCAB = buildLessonVocab(21, [
  { o: 1, kana: 'おもいます', kanji: '思います', vi: 'nghĩ', note: 'Nhóm I' },
  { o: 2, kana: 'いいます', kanji: '言います', vi: 'nói', note: 'Nhóm I' },
  { o: 3, kana: 'かちます', kanji: '勝ちます', vi: 'thắng', note: 'Nhóm I' },
  { o: 4, kana: 'まけます', kanji: '負けます', vi: 'thua', note: 'Nhóm II' },
  {
    o: 5,
    kana: 'あります [おまつりが〜]',
    kanji: 'あります [お祭りが〜]',
    vi: '[lễ hội] được tổ chức, diễn ra',
    altJa: ['おまつりが あります', 'お祭りが あります'],
    note: 'Nhóm I — địa điểm sự kiện dùng で'
  },
  {
    o: 6,
    kana: 'やくに たちます',
    kanji: '役に 立ちます',
    vi: 'hữu ích, giúp ích',
    note: 'Nhóm I'
  },
  { o: 7, kana: 'うごきます', kanji: '動きます', vi: 'chuyển động, chạy', note: 'Nhóm I' },
  {
    o: 8,
    kana: 'やめます [かいしゃを〜]',
    kanji: 'やめます [会社を〜]',
    vi: 'bỏ, thôi [việc công ty]',
    altJa: ['やめます'],
    note: 'Nhóm II'
  },
  { o: 9, kana: 'きを つけます', kanji: '気を つけます', vi: 'chú ý, bảo trọng', note: 'Nhóm II' },
  { o: 10, kana: 'りゅうがくします', kanji: '留学します', vi: 'du học', note: 'Nhóm III' },
  { o: 11, kana: 'むだ[な]', kanji: null, vi: 'lãng phí, vô ích', altJa: ['むだ'] },
  { o: 12, kana: 'ふべん[な]', kanji: '不便[な]', vi: 'bất tiện', altJa: ['ふべん', '不便'] },
  { o: 13, kana: 'すごい', kanji: null, vi: 'ghê quá, giỏi quá' },
  { o: 14, kana: 'ほんとう', kanji: null, vi: 'sự thật' },
  { o: 15, kana: 'うそ', kanji: null, vi: 'sự giả dối, giả dối' },
  { o: 16, kana: 'じどうしゃ', kanji: '自動車', vi: 'ô tô, xe hơi' },
  { o: 17, kana: 'こうつう', kanji: '交通', vi: 'giao thông, đi lại' },
  { o: 18, kana: 'ぶっか', kanji: '物価', vi: 'giá cả, mức giá, vật giá' },
  { o: 19, kana: 'ほうそう', kanji: '放送', vi: 'phát, phát thanh' },
  { o: 20, kana: 'ニュース', kanji: null, vi: 'tin tức, bản tin' },
  { o: 21, kana: 'アニメ', kanji: null, vi: 'phim hoạt hình (Nhật Bản)' },
  { o: 22, kana: 'マンガ', kanji: null, vi: 'truyện tranh' },
  { o: 23, kana: 'デザイン', kanji: null, vi: 'thiết kế' },
  { o: 24, kana: 'ゆめ', kanji: '夢', vi: 'giấc mơ' },
  { o: 25, kana: 'てんさい', kanji: '天才', vi: 'thiên tài' },
  { o: 26, kana: 'しあい', kanji: '試合', vi: 'trận đấu' },
  { o: 27, kana: 'いけん', kanji: '意見', vi: 'ý kiến' },
  { o: 28, kana: 'はなし', kanji: '話', vi: 'câu chuyện, bài nói chuyện' },
  { o: 29, kana: 'ちきゅう', kanji: '地球', vi: 'trái đất' },
  { o: 30, kana: 'つき', kanji: '月', vi: 'mặt trăng, trăng' },
  { o: 31, kana: 'さいきん', kanji: '最近', vi: 'gần đây' },
  { o: 32, kana: 'たぶん', kanji: null, vi: 'chắc, có thể, có lẽ' },
  { o: 33, kana: 'きっと', kanji: null, vi: 'chắc chắn, nhất định' },
  { o: 34, kana: 'ほんとうに', kanji: null, vi: 'thật sự' },
  { o: 35, kana: 'そんなに', kanji: null, vi: '(không) 〜 lắm' },
  { o: 36, kana: '〜に ついて', kanji: null, vi: 'về 〜' },
  { o: 37, kana: 'ひさしぶりですね。', kanji: '久しぶりですね。', vi: 'Đã lâu không gặp anh/chị.' },
  {
    o: 38,
    kana: '〜でも のみませんか。',
    kanji: '〜でも 飲みませんか。',
    vi: 'Anh/Chị uống 〜 nhé?'
  },
  { o: 39, kana: 'もちろん', kanji: null, vi: 'tất nhiên, dĩ nhiên' },
  {
    o: 40,
    kana: 'もう かえらないと……。',
    kanji: 'もう 帰らないと……。',
    vi: 'Tôi phải về bây giờ không thì....'
  }
]);
