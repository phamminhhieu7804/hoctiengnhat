import { buildLessonSentences } from './sentence-helper';

export const LESSON_04_SENTENCES = buildLessonSentences(4, [
  {
    o: 1,
    tag: 'いま 〜時〜分です',
    vi: 'Bây giờ là 8 giờ 30 phút sáng.',
    hint: 'いま ごぜん はちじ はん です。',
    ja: '今午前8時半です。',
    kana: 'いまごぜんはちじはんです。',
    alt: ['いまごぜん8時30分です', '今午前8時30分です'],
    exp: '午前 (sáng) đặt trước giờ; 30 phút có thể nói là 半 (はん).'
  },
  {
    o: 2,
    tag: 'Hỏi giờ',
    vi: 'Bây giờ là mấy giờ? — Là 4 giờ 15 phút chiều.',
    hint: 'いま なんじ ですか。ごご よじ じゅうごふん です。',
    ja: '今何時ですか。午後4時15分です。',
    kana: 'いまなんじですか。ごごよじじゅうごふんです。',
    alt: ['今何時ですか午後四時十五分です'],
    exp: '4 giờ đọc là よじ (không đọc よんじ).'
  },
  {
    o: 3,
    tag: 'Thời gian に V',
    vi: 'Hàng sáng tôi thức dậy lúc 6 giờ.',
    hint: 'まいあさ ろくじ に おきます。',
    ja: '毎朝6時に起きます。',
    kana: 'まいあさろくじにおきます。',
    alt: ['私は毎朝6時に起きます', '毎朝六時に起きます'],
    exp: 'Dùng trợ từ に sau mốc thời gian có số cụ thể (6時に); 毎朝 không cần に.'
  },
  {
    o: 4,
    tag: 'Thời gian に V',
    vi: 'Hàng tối tôi đi ngủ lúc 11 giờ.',
    hint: 'まいばん じゅういちじ に ねます。',
    ja: '毎晩11時に寝ます。',
    kana: 'まいばんじゅういちじにねます。',
    alt: ['私は毎晩11時に寝ます'],
    exp: '毎晩 (hàng tối) chỉ thói quen hiện tại dùng thì Vます.'
  },
  {
    o: 5,
    tag: 'N1 から N2 まで',
    vi: 'Ngân hàng làm việc từ 9 giờ đến 3 giờ.',
    hint: 'ぎんこう は くじ から さんじ まで です。',
    ja: '銀行は9時から3時までです。',
    kana: 'ぎんこうはくじからさんじまでです。',
    alt: ['銀行は9時から3時まで働きます'],
    exp: '9 giờ đọc là くじ; から (từ) ... まで (đến).'
  },
  {
    o: 6,
    tag: 'N1 から N2 まで',
    vi: 'Nghỉ trưa từ 12 giờ đến 1 giờ.',
    hint: 'ひるやすみ は じゅうにじ から いちじ まで です。',
    ja: '昼休みは12時から1時までです。',
    kana: 'ひるやすみはじゅうにじからいちじまでです。',
    alt: [],
    exp: '昼休み (nghỉ trưa) là danh từ.'
  },
  {
    o: 7,
    tag: 'Quá khứ Vました',
    vi: 'Hôm qua tôi đã học từ 7 giờ tối đến 10 giờ tối.',
    hint: 'きのう よる 7じ から 10じ まで べんきょうしました。',
    ja: '昨日夜7時から10時まで勉強しました。',
    kana: 'きのうよるしちじからじゅうじまでべんきょうしました。',
    alt: ['きのう晩7時から10時まで勉強しました', '昨日午後7時から10時まで勉強しました'],
    exp: 'Việc đã xảy ra hôm qua dùng quá khứ khẳng định Vました.'
  },
  {
    o: 8,
    tag: 'Phủ định quá khứ Vませんでした',
    vi: 'Hôm qua tôi đã không làm việc.',
    hint: 'きのう はたらきませんでした。',
    ja: '昨日働きませんでした。',
    kana: 'きのうはたらきませんでした。',
    alt: ['きのうは働きませんでした', '私は昨日働きませんでした'],
    exp: 'Phủ định quá khứ chia động từ sang Vませんでした.'
  },
  {
    o: 9,
    tag: 'Thứ trong tuần',
    vi: 'Ngày nghỉ của thư viện là thứ mấy? — Là thứ Tư.',
    hint: 'としょかん の やすみ は なんようび ですか。すいようび です。',
    ja: '図書館の休みは何曜日ですか。水曜日です。',
    kana: 'としょかんのやすみはなんようびですか。すいようびです。',
    alt: [],
    exp: '何曜日 (なんようび) hỏi thứ mấy trong tuần.'
  },
  {
    o: 10,
    tag: 'N1 と N2',
    vi: 'Ngày nghỉ của bưu điện là thứ Bảy và Chủ nhật.',
    hint: 'ゆうびんきょく の やすみ は どようび と にちようび です。',
    ja: '郵便局の休みは土曜日と日曜日です。',
    kana: 'ゆうびんきょくのやすみはどようびとにちようびです。',
    alt: [],
    exp: 'Trợ từ と nối hai danh từ ngang hàng.'
  },
  {
    o: 11,
    tag: 'Số điện thoại / Bảo tàng',
    vi: 'Bảo tàng mỹ thuật kết thúc lúc 5 giờ chiều.',
    hint: 'びじゅつかん は ごご 5じ に おわります。',
    ja: '美術館は午後5時に終わります。',
    kana: 'びじゅつかんはごごごじにおわります。',
    alt: [],
    exp: '終わります (kết thúc) đi kèm thời điểm có trợ từ に.'
  },
  {
    o: 12,
    tag: 'Phủ định hiện tại Vません',
    vi: 'Ngày mai tôi không nghỉ.',
    hint: 'あした やすみません。',
    ja: '明日休みません。',
    kana: 'あしたやすみません。',
    alt: ['あしたは休みません', '私はあした休みません'],
    exp: 'Thì tương lai gần cũng dùng thể hiện tại Vます / Vません.'
  },
  {
    o: 13,
    tag: 'Sự kiện + giờ',
    vi: 'Tối nay tôi học cho kỳ thi.',
    hint: 'こんばん しけん の べんきょう を します / べんきょうします。',
    ja: '今晩勉強します。',
    kana: 'こんばんべんきょうします。',
    alt: ['今晩試験の勉強をします', 'こんばんしけんのべんきょうをします'],
    exp: '今晩 (tối nay) dùng với động từ dạng ます.'
  },
  {
    o: 14,
    tag: 'Cuộc họp',
    vi: 'Hôm kia đã có cuộc họp từ 2 giờ đến 4 giờ.',
    hint: 'おととい 2じ から 4じ まで かいぎ を しました。',
    ja: 'おととい2時から4時まで会議をしました。',
    kana: 'おとといにじからよじまでかいぎをしました。',
    alt: ['おととい2時から4時まで会議でした'],
    exp: '会議をします mang nghĩa tổ chức/tham gia cuộc họp.'
  },
  {
    o: 15,
    tag: 'Sáng nay',
    vi: 'Sáng nay anh đã thức dậy lúc mấy giờ?',
    hint: 'けさ なんじ に おきましたか。',
    ja: 'けさ何時に起きましたか。',
    kana: 'けさなんじにおきましたか。',
    alt: ['今朝何時に起きましたか'],
    exp: 'Sáng nay (đã qua) nên động từ chia ở quá khứ 起きましたか.'
  }
]);
