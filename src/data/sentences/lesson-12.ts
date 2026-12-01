import { buildLessonSentences } from './sentence-helper';

export const LESSON_12_SENTENCES = buildLessonSentences(12, [
  {
    o: 1,
    tag: 'Quá khứ Danh từ / Tính từ な',
    vi: 'Hôm qua trời có mây.',
    hint: 'きのう は くもり でした。',
    ja: '昨日は曇りでした。',
    kana: 'きのうはくもりでした。',
    alt: [],
    exp: 'Quá khứ khẳng định của danh từ và tính từ đuôi な là でした.'
  },
  {
    o: 2,
    tag: 'Quá khứ phủ định Danh từ / A-な',
    vi: 'Kỳ thi tuần trước đã không đơn giản lắm.',
    hint: 'せんしゅう の しけん は あまり かんたん じゃありませんでした。',
    ja: '先週の試験はあまり簡単じゃありませんでした。',
    kana: 'せんしゅうのしけんはあまりかんたんじゃありませんでした。',
    alt: ['先週の試験はあまり簡単ではありませんでした'],
    exp: 'Phủ định quá khứ của tính từ な dùng じゃありませんでした.'
  },
  {
    o: 3,
    tag: 'Quá khứ Tính từ い',
    vi: 'Lễ hội hôm qua đã rất vui.',
    hint: 'きのう の おまつり は とても たのしかった です。',
    ja: '昨日のお祭りはとても楽しかったです。',
    kana: 'きのうのおまつりはとてもたのしかったです。',
    alt: [],
    exp: 'Quá khứ khẳng định tính từ đuôi い: bỏ い thêm かったです.'
  },
  {
    o: 4,
    tag: 'Quá khứ phủ định Tính từ い',
    vi: 'Mùa đông năm ngoái đã không lạnh lắm.',
    hint: 'きょねん の ふゆ は あまり さむくなかった です。',
    ja: '去年の冬はあまり寒くなかったです。',
    kana: 'きょねんのふゆはあまりさむくなかったです。',
    alt: [],
    exp: 'Phủ định quá khứ tính từ đuôi い: bỏ い thêm くなかったです.'
  },
  {
    o: 5,
    tag: 'Quá khứ tính từ いい',
    vi: 'Hôm qua thời tiết tốt phải không? — Không, không tốt lắm.',
    hint: 'きのう は てんき が よかった ですか。いいえ、あまり よくなかった です。',
    ja: '昨日は天気がよかったですか。いいえ、あまりよくなかったです。',
    kana: 'きのうはてんきがよかったですか。いいえ、あまりよくなかったです。',
    alt: ['昨日は天気が良かったですかいいえあまり良くなかったです'],
    exp: 'いい chia quá khứ là よかった / よくなかった.'
  },
  {
    o: 6,
    tag: 'So sánh hơn: N1 は N2 より A です',
    vi: 'Tàu Shinkansen nhanh hơn hẳn ô tô.',
    hint: 'しんかんせん は くるま より ずっと はやい です。',
    ja: '新幹線は車よりずっと速いです。',
    kana: 'しんかんせんはくるまよりずっとはやいです。',
    alt: [],
    exp: 'N1 は N2 より A です (N1 ... hơn N2); ずっと nhấn mạnh "hơn hẳn".'
  },
  {
    o: 7,
    tag: 'So sánh hơn: N1 は N2 より A です',
    vi: 'Tokyo đông người hơn Hà Nội.',
    hint: 'とうきょう は ハノイ より ひと が おおい です。',
    ja: '東京はハノイより人が多いです。',
    kana: 'とうきょうはハノイよりひとがおおいです。',
    alt: [],
    exp: '多い (nhiều) dùng với trợ từ が: 人が多い.'
  },
  {
    o: 8,
    tag: 'So sánh hơn',
    vi: 'Mùa hè ở Việt Nam nóng hơn Nhật Bản.',
    hint: 'ベトナム の なつ は にほん より あつい です。',
    ja: 'ベトナムの夏は日本より暑いです。',
    kana: 'ベトナムのなつはにほんよりあついです。',
    alt: [],
    exp: 'Đối chiếu hai đối tượng với より.'
  },
  {
    o: 9,
    tag: 'N1 と N2 と どちらが A ですか',
    vi: 'Giữa thịt bò và thịt lợn, bạn thích món nào hơn? — Tôi thích cả hai.',
    hint: 'ぎゅうにく と ぶたにく と どちらが すき ですか。どちらも すき です。',
    ja: '牛肉と豚肉とどちらが好きですか。どちらも好きです。',
    kana: 'ぎゅうにくとぶたにくとどちらがすきですか。どちらもおすきです。',
    alt: ['牛肉と豚肉とどちらが好きですかどちらも好きです'],
    exp: 'Hỏi lựa chọn 2 thứ dùng どちらが; thích cả hai trả lời どちらも.'
  },
  {
    o: 10,
    tag: 'N1 と N2 と どちらが A ですか',
    vi: 'Giữa mùa xuân và mùa thu, mùa nào ấm hơn? — Mùa xuân ấm hơn.',
    hint: 'はる と あき と どちらが あたたかい ですか。はる の ほう が あたたかい です。',
    ja: '春と秋とどちらが暖かいですか。春のほうが暖かいです。',
    kana: 'はるとあきとどちらがあたたかいですか。はるのほうがあたたかいです。',
    alt: ['春と秋とどちらが暖かいですか。春の方が暖かいです。'],
    exp: 'Khi chọn 1 trong 2 dùng N のほうが A です.'
  },
  {
    o: 11,
    tag: 'So sánh nhất: N の中で いちばん',
    vi: 'Trong các mùa, bạn thích mùa nào nhất? — Tôi thích mùa thu nhất.',
    hint: 'きせつ の なか で いつ が いちばん すき ですか。あき が いちばん すき です。',
    ja: '季節の中でいつが一番好きですか。秋が一番好きです。',
    kana: 'きせつのなかでいつがいちばんすきですか。あきがいちばんすきです。',
    alt: ['季節の中でどれが一番好きですか。秋が一番好きです。'],
    exp: 'So sánh nhất: Tập hợp の中で + Từ để hỏi + が いちばん A です.'
  },
  {
    o: 12,
    tag: 'So sánh nhất: Đồ ăn Nhật',
    vi: 'Trong các món ăn Nhật, món Sukiyaki là ngon nhất.',
    hint: 'にほんりょうり の なか で すきやき が いちばん おいしい です。',
    ja: '日本料理の中ですき焼きが一番おいしいです。',
    kana: 'にほんりょうりのなかですきやきがいちばんおいしいです。',
    alt: ['日本の料理の中ですき焼きが一番おいしいです'],
    exp: '日本料理 (món ăn Nhật Bản).'
  },
  {
    o: 13,
    tag: '初めて (Lần đầu tiên)',
    vi: 'Hôm qua lần đầu tiên tôi đã ăn Sashimi và Sushi.',
    hint: 'きのう はじめて さしみ と おすし を たべました。',
    ja: '昨日初めて刺身とおすしを食べました。',
    kana: 'きのうはじめてさしみとおすしをたべました。',
    alt: ['昨日初めて刺身とすしを食べました'],
    exp: '初めて (lần đầu tiên) đặt trước động từ.'
  },
  {
    o: 14,
    tag: 'Trọng lượng / Khoảng cách',
    vi: 'Cái vali này nặng hơn cái hộp kia.',
    hint: 'この かばん は あの はこ より おもい です。',
    ja: 'このかばんはあの箱より重いです。',
    kana: 'このかばんはあのはこよりおもいです。',
    alt: [],
    exp: '重い (nặng) đối lập với 軽い (nhẹ).'
  },
  {
    o: 15,
    tag: 'Mưa / Tuyết',
    vi: 'Hôm nay trời mưa, nhưng ngày mai trời sẽ nắng/tốt.',
    hint: 'きょう は あめ です が、あした は いい てんき です。',
    ja: '今日は雨ですが、明日はいい天気です。',
    kana: 'きょうはあめですが、あしたはいいてんきです。',
    alt: [],
    exp: 'Dùng が nối 2 trạng thái thời tiết.'
  }
]);
