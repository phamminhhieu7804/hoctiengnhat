import { buildLessonSentences } from './sentence-helper';

export const LESSON_18_SENTENCES = buildLessonSentences(18, [
  {
    o: 1,
    tag: 'N が できます',
    vi: 'Anh Miller có thể lái xe ô tô.',
    hint: 'ミラーさんは うんてんが できます。',
    ja: 'ミラーさんは運転ができます。',
    kana: 'みらーさんはうんてんができます。',
    exp: 'Khả năng với danh từ dùng N が できます.'
  },
  {
    o: 2,
    tag: 'Vることが できます',
    vi: 'Tôi có thể đọc được chữ Hiragana.',
    hint: 'わたしは ひらがなを よむ ことが できます。',
    ja: '私はひらがなを読むことができます。',
    kana: 'わたしはひらがなをよむことができます。',
    exp: 'Thể từ điển + ことが できます.'
  },
  {
    o: 3,
    tag: 'Vることが できます',
    vi: 'Chị Maria có thể chơi đàn piano.',
    hint: 'マリアさんは ピアノを ひく ことが できます。',
    ja: 'マリアさんはピアノを弾くことができます。',
    kana: 'まりあさんはぴあのをひくことができます。',
    exp: '弾きます -> 弾く.'
  },
  {
    o: 4,
    tag: 'Vることが できません',
    vi: 'Tôi không thể bơi được.',
    hint: 'わたしは およぐ ことが できません。',
    ja: '私は泳ぐことができません。',
    kana: 'わたしはおよぐことができません。',
    exp: '泳ぎます -> 泳ぐ.'
  },
  {
    o: 5,
    tag: 'Sở thích Vること',
    vi: 'Sở thích của tôi là xem phim.',
    hint: 'わたしの しゅみは えいがを みる ことです。',
    ja: '私の趣味は映画を見ることです。',
    kana: 'わたしのしゅみはえいがをみることです。',
    exp: '見ます (Nhóm II) -> 見る.'
  },
  {
    o: 6,
    tag: 'Sở thích Vること',
    vi: 'Sở thích của bạn là sưu tầm tem phải không?',
    hint: 'しゅみは きってを あつめる ことですか。',
    ja: '趣味は切手を集めることですか。',
    kana: 'しゅみはきってをあつめることですか。',
    exp: '集めます -> 集める.'
  },
  {
    o: 7,
    tag: 'Vる 前に',
    vi: 'Trước khi đi ngủ tôi viết nhật ký.',
    hint: 'ねる まえに、にっきを かきます。',
    ja: '寝る前に、日記を書きます。',
    kana: 'ねるまえに、にっきをかきます。',
    exp: 'Thể từ điển + 前に.'
  },
  {
    o: 8,
    tag: 'Vる 前に (Quá khứ vế sau)',
    vi: 'Trước khi đến Nhật tôi đã học tiếng Nhật.',
    hint: 'にほんへ くる まえに、にほんごを べんきょうしました。',
    ja: '日本へ来る前に、日本語を勉強しました。',
    kana: 'にほんへくるまえに、にほんごをべんきょうしました。',
    exp: 'Chú ý động từ trước 前に luôn giữ Thể từ điển 来る!'
  },
  {
    o: 9,
    tag: 'N の 前に',
    vi: 'Trước bữa ăn hãy rửa tay.',
    hint: 'しょくじの まえに、てを あらって ください。',
    ja: '食事の前に、手を洗ってください。',
    kana: 'しょくじのまえに、てをあらってください。',
    exp: 'Danh từ + の + 前に.'
  },
  {
    o: 10,
    tag: 'Khoảng thời gian + 前に',
    vi: 'Ba năm trước tôi đã sống ở Tokyo.',
    hint: '３ねん まえに、とうきょうに すんで いました。',
    ja: '３年前に、東京に住んでいました。',
    kana: 'さんねんまえに、とうきょうにすんでいました。',
    exp: 'Số lượng thời gian + 前に (cách đây 3 năm).'
  },
  {
    o: 11,
    tag: 'なかなか ～ない',
    vi: 'Ở Nhật khó mà gặp được ngựa.',
    hint: 'にほんでは なかなか うまを みる ことが できません。',
    ja: '日本ではなかなか馬を見ることができません。',
    kana: 'にほんではなかなかうまをみることができません。',
    exp: 'なかなか đi với phủ định diễn tả sự khó xảy ra.'
  },
  {
    o: 12,
    tag: 'ぜひ',
    vi: 'Tôi rất muốn đi Hokkaido.',
    hint: 'ぜひ ほっかいどうへ いきたいです。',
    ja: 'ぜひ北海道へ行きたいです。',
    kana: 'ぜひほっかいどうへいきたいです。',
    exp: 'ぜひ nhấn mạnh mong muốn mạnh mẽ.'
  },
  {
    o: 13,
    tag: 'Đặt trước',
    vi: 'Tôi có thể đặt phòng khách sạn qua mạng được không?',
    hint: 'インターネットで ホテルを よやくする ことが できますか。',
    ja: 'インターネットでホテルを予約することができますか。',
    kana: 'いんたーねっとでほてるをよやくすることができますか。',
    exp: '予約します -> 予約する.'
  },
  {
    o: 14,
    tag: 'Đổi tiền',
    vi: 'Có thể đổi tiền Đô sang tiền Yên ở ngân hàng.',
    hint: 'ぎんこうで ドルを えんに かえる ことが できます。',
    ja: '銀行でドルを円に換えることができます。',
    kana: 'ぎんこうでどるをえんにかえることができます。',
    exp: '換えます -> 換える.'
  },
  {
    o: 15,
    tag: 'Thể từ điển',
    vi: 'Xin đừng vứt rác ở công viên.',
    hint: 'こうえんで ごみを すてないで ください。',
    ja: '公園でごみを捨てないでください。',
    kana: 'こうえんでごみをすてないでください。',
    exp: '捨てます -> 捨てない.'
  }
]);
