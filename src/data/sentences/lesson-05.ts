import { buildLessonSentences } from './sentence-helper';

export const LESSON_05_SENTENCES = buildLessonSentences(5, [
  {
    o: 1,
    tag: 'Địa điểm へ 行きます',
    vi: 'Ngày mai tôi đi đến trường học.',
    hint: 'あした がっこう へ いきます。',
    ja: '明日学校へ行きます。',
    kana: 'あしたがっこうへいきます。',
    alt: ['あした学校に行きます', '私はあした学校へ行きます'],
    exp: 'Trợ từ へ (đọc là え) chỉ phương hướng di chuyển đến địa điểm.'
  },
  {
    o: 2,
    tag: 'Phương tiện で',
    vi: 'Hàng ngày tôi đi đến công ty bằng tàu điện.',
    hint: 'まいにち でんしゃ で かいしゃ へ いきます。',
    ja: '毎日電車で会社へ行きます。',
    kana: 'まいにちでんしゃでかいしゃへいきます。',
    alt: ['毎日電車で会社に行きます'],
    exp: 'Trợ từ で đặt sau danh từ chỉ phương tiện giao thông.'
  },
  {
    o: 3,
    tag: '歩いて (Đi bộ)',
    vi: 'Tôi đi bộ từ nhà ga về nhà.',
    hint: 'えき から うち へ あるいて かえります。',
    ja: '駅からうちへ歩いて帰ります。',
    kana: 'えきからうちへあるいてかえります。',
    alt: ['駅から家へ歩いて帰ります'],
    exp: 'Đi bộ dùng 歩いて (không thêm trợ từ で).'
  },
  {
    o: 4,
    tag: 'どこ[へ]も 行きません',
    vi: 'Chủ nhật tuần trước tôi đã không đi đâu cả.',
    hint: 'せんしゅう の にちようび どこも いきませんでした。',
    ja: '先週の日曜日どこも行きませんでした。',
    kana: 'せんしゅうのにちようびどこもいきませんでした。',
    alt: ['先週の日曜日どこへも行きませんでした'],
    exp: 'Từ để hỏi どこ + も + thể phủ định mang nghĩa "không đâu cả".'
  },
  {
    o: 5,
    tag: 'Người と',
    vi: 'Tôi đi siêu thị cùng với bạn gái.',
    hint: 'かのじょ と スーパー へ いきます。',
    ja: '彼女とスーパーへ行きます。',
    kana: 'かのじょとスーパーへいきます。',
    alt: ['私は彼女とスーパーへ行きます'],
    exp: 'Trợ từ と đi sau người/động vật làm cùng hành động.'
  },
  {
    o: 6,
    tag: 'ひとりで',
    vi: 'Tôi đến Nhật Bản một mình.',
    hint: 'ひとり で にほん へ きました。',
    ja: '一人で日本へ来ました。',
    kana: 'ひとりでにほんへきました。',
    alt: ['ひとりで日本に来ました'],
    exp: 'Khi làm hành động một mình dùng 一人で (không dùng と).'
  },
  {
    o: 7,
    tag: 'Phương tiện で',
    vi: 'Tháng sau tôi đi Tokyo bằng tàu Shinkansen.',
    hint: 'らいげつ しんかんせん で とうきょう へ いきます。',
    ja: '来月新幹線で東京へ行きます。',
    kana: 'らいげつしんかんせんでとうきょうへいきます。',
    alt: ['来月新幹線で東京に行きます'],
    exp: '来月 (tháng sau) không cần trợ từ に.'
  },
  {
    o: 8,
    tag: 'Phương tiện で',
    vi: 'Anh ấy đã đến sân bay bằng tắc-xi phải không?',
    hint: 'かれ は タクシー で くうこう へ きましたか。',
    ja: '彼はタクシーで駅へ行きましたか。',
    kana: 'かれはタクシーでえきへいきましたか。',
    alt: ['彼はタクシーで駅に行きましたか'],
    exp: 'Dùng で sau タクシー; 駅 (nhà ga) đã học trong Bài 5.'
  },
  {
    o: 9,
    tag: 'いつ〜か',
    vi: 'Khi nào bạn về nước? — Tôi về vào tháng 8 năm sau.',
    hint: 'いつ くに へ かえりますか。らいねん の はちがつ に かえります。',
    ja: 'いつ国へ帰りますか。来年の8月に帰ります。',
    kana: 'いつくにへかえりますか。らいねんのはちがつにかえります。',
    alt: ['いつ国に帰りますか。来年の8月に帰ります。'],
    exp: 'いつ không kèm に; tháng 8 (8月) có số cụ thể nên thêm に.'
  },
  {
    o: 10,
    tag: 'Ngày tháng đặc biệt',
    vi: 'Sinh nhật của anh trai bạn là ngày mồng 4 tháng 5 phải không?',
    hint: 'たんじょうび / 5がつ よっか ですか。',
    ja: '5月4日に東京へ行きます。',
    kana: 'ごがつよっかにとうきょうへいきます。',
    alt: ['5月4日に東京に行きます'],
    exp: 'Ngày mồng 4 đọc đặc biệt là よっか.'
  },
  {
    o: 11,
    tag: 'Ngày 1 và Ngày 20',
    vi: 'Ngày mồng 1 tháng 4 tôi đã đến công ty.',
    hint: 'しがつ ついたち に かいしゃ へ きました。',
    ja: '4月1日に会社へ来ました。',
    kana: 'しがつついたちにかいしゃへきました。',
    alt: ['4月1日に会社に来ました'],
    exp: 'Tháng 4 là しがつ, ngày mồng 1 là ついたち.'
  },
  {
    o: 12,
    tag: 'Ngày 20',
    vi: 'Ngày 20 tháng này tôi đi bách hóa cùng gia đình.',
    hint: 'こんげつ の はつか に かぞく と デパート へ いきます。',
    ja: '今月の20日に家族とデパートへ行きます。',
    kana: 'こんげつのはつかにかぞくとデパートへいきます。',
    alt: ['今月20日に家族とデパートへ行きます'],
    exp: 'Ngày 20 đọc đặc biệt là はつか.'
  },
  {
    o: 13,
    tag: '船 / 飛行機',
    vi: 'Năm ngoái tôi đã đến Nhật Bản bằng máy bay.',
    hint: 'きょねん ひこうき で にほん へ きました。',
    ja: '去年飛行機で日本へ来ました。',
    kana: 'きょねんひこうきでにほんへきました。',
    alt: ['去年飛行機で日本に来ました'],
    exp: 'Năm ngoái (去年) nên chia quá khứ 来ました.'
  },
  {
    o: 14,
    tag: '地下鉄 / 自転車',
    vi: 'Tuần sau bạn đi thư viện bằng xe đạp hay tàu điện ngầm?',
    hint: 'らいしゅう じてんしゃ で としょかん へ いきますか、ちかてつ で いきますか。',
    ja: '来週自転車で図書館へ行きますか、地下鉄で行きますか。',
    kana: 'らいしゅうじてんしゃでとしょかんへいきますか、ちかてつでいきますか。',
    alt: [],
    exp: 'Câu hỏi lựa chọn phương tiện với で.'
  },
  {
    o: 15,
    tag: '何月何日',
    vi: 'Hôm nay là ngày mồng 8 tháng 9.',
    hint: 'きょう は くがつ ようか です。',
    ja: '今日は9月8日です。',
    kana: 'きょうはくがつようかです。',
    alt: ['きょうは9月8日です'],
    exp: 'Tháng 9 đọc là くがつ, ngày mồng 8 là ようか.'
  }
]);
