import { buildLessonSentences } from './sentence-helper';

export const LESSON_11_SENTENCES = buildLessonSentences(11, [
  {
    o: 1,
    tag: 'Đếm đồ vật (ひとつ〜とお)',
    vi: 'Trên bàn có 3 quả táo.',
    hint: 'テーブル の うえ に りんご が みっつ あります。',
    ja: 'テーブルの上にりんごが3つあります。',
    kana: 'テーブルのうえにりんごがみっつあります。',
    alt: ['テーブルの上にりんごがみっつあります'],
    exp: 'Lượng từ đứng ngay trước động từ, không cần trợ từ.'
  },
  {
    o: 2,
    tag: 'Đếm đồ vật (ひとつ〜とお)',
    vi: 'Tôi đã mua 5 quả quýt và 2 cái bánh san-uých.',
    hint: 'みかん を いつつ と サンドイッチ を ふたつ かいました。',
    ja: 'みかんを5つとサンドイッチを2つ買いました。',
    kana: 'みかんをいつつとサンドイッチをふたつ買いました。',
    alt: ['みかんをいつつとサンドイッチをふたつかいました'],
    exp: '5 cái = いつつ, 2 cái = ふたつ.'
  },
  {
    o: 3,
    tag: 'Đếm người (ひとり / ふたり / 〜にん)',
    vi: 'Gia đình bạn có mấy người? — Có 4 người.',
    hint: 'かぞく は なんにん ですか。よにん です。',
    ja: '家族は何人ですか。4人です。',
    kana: 'かぞくはなんにんですか。よにんです。',
    alt: ['ご家族は何人ですか。4人です。', 'かぞくは何人ですかよにんです'],
    exp: '4 người đọc đặc biệt là よにん (không phải よんにん).'
  },
  {
    o: 4,
    tag: 'Đếm người (ひとり / ふたり)',
    vi: 'Trong lớp học có 2 lưu học sinh.',
    hint: 'クラス に りゅうがくせい が ふたり います。',
    ja: 'クラスに留学生が2人います。',
    kana: 'クラスにりゅうがくせいがふたりいます。',
    alt: ['クラスに留学生がふたりいます'],
    exp: '1 người = ひとり, 2 người = ふたり.'
  },
  {
    o: 5,
    tag: 'Lượng từ 〜台 (Máy móc/xe)',
    vi: 'Ở công ty có 10 chiếc máy vi tính.',
    hint: 'かいしゃ に コンピューター が じゅうだい あります。',
    ja: '会社にコンピューターが10台あります。',
    kana: 'かいしゃにコンピューターがじゅうだいあります。',
    alt: ['会社にパソコンが10台あります'],
    exp: '〜台 dùng để đếm máy móc, thiết bị, xe cộ.'
  },
  {
    o: 6,
    tag: 'Lượng từ 〜枚 (Vật mỏng)',
    vi: 'Hãy cho tôi 5 con tem 80 yên và 2 phong bì.',
    hint: '80えん の きって を 5まい と ふうとう を 2まい ください。',
    ja: '80円の切手を5枚と封筒を2枚ください。',
    kana: 'はちじゅうえんのきってをごまいとふうとうをにまいください。',
    alt: ['80円の切手を5枚と封筒を2つください'],
    exp: 'Tem và phong bì đều là vật mỏng nên dùng 〜枚 (まい).'
  },
  {
    o: 7,
    tag: '〜回 (Số lần)',
    vi: 'Một tuần tôi chơi quần vợt 2 lần.',
    hint: 'いっしゅうかん に にかい テニス を します。',
    ja: '1週間に2回テニスをします。',
    kana: 'いっしゅうかんににかいテニスをします。',
    alt: ['一週間に二回テニスをします'],
    exp: 'Tần suất dùng Khoảng thời gian + に + Số lần.'
  },
  {
    o: 8,
    tag: 'Khoảng thời gian (〜時間)',
    vi: 'Hàng ngày bạn học tiếng Nhật mấy tiếng? — Khoảng 2 tiếng.',
    hint: 'まいにち なんじかん にほんご を べんきょうしますか。2じかんぐらい です。',
    ja: '毎日何時間日本語を勉強しますか。2時間ぐらいです。',
    kana: 'まいにちなんじかんにほんごをべんきょうしますか。にじかんぐらいです。',
    alt: ['毎日何時間日本語を勉強しますか。2時間ぐらい勉強します。'],
    exp: '〜時間 diễn đạt khoảng thời gian kéo dài bao nhiêu tiếng; ぐらい = khoảng.'
  },
  {
    o: 9,
    tag: 'どのくらい かかりますか',
    vi: 'Từ nhà bạn đến công ty mất bao lâu? — Mất khoảng 30 phút bằng xe buýt.',
    hint: 'うち から かいしゃ まで どのくらい かかりますか。バス で 30ぷんぐらい かかります。',
    ja: 'うちから会社までどのくらいかかりますか。バスで30分ぐらいかかります。',
    kana: 'うちからかいしゃまでどのくらいかかりますか。バスでさんじゅっぷんぐらいかかります。',
    alt: ['家から会社までどのくらいかかりますかバスで30分ぐらいかかります'],
    exp: 'どのくらいかかりますか hỏi mất bao nhiêu thời gian/tiền bạc.'
  },
  {
    o: 10,
    tag: '〜か月 / 〜年',
    vi: 'Tôi đã học tiếng Nhật ở nước ngoài khoảng 6 tháng.',
    hint: 'がいこく で ろっかげつぐらい にほんご を べんきょうしました。',
    ja: '外国で6か月ぐらい日本語を勉強しました。',
    kana: 'がいこくでろっかげつぐらいにほんごをべんきょうしました。',
    alt: [],
    exp: '6 tháng đọc là ろっかげつ.'
  },
  {
    o: 11,
    tag: '全部で',
    vi: 'Tổng cộng hết bao nhiêu tiền? — Tổng cộng là 1.500 yên.',
    hint: 'ぜんぶで いくら ですか。ぜんぶで 1500えん です。',
    ja: '全部でいくらですか。全部で1500円です。',
    kana: 'ぜんぶでいくらですか。ぜんぶでせんごひゃくえんです。',
    alt: [],
    exp: '全部で nghĩa là tổng cộng tất cả.'
  },
  {
    o: 12,
    tag: '〜だけ (Chỉ)',
    vi: 'Ngày nghỉ của công ty chỉ có Chủ nhật.',
    hint: 'かいしゃ の やすみ は にちようび だけ です。',
    ja: '会社の休みは日曜日だけです。',
    kana: 'かいしゃのやすみはにちようびだけです。',
    alt: [],
    exp: 'Danh từ/Lượng từ + だけ diễn đạt "chỉ...".'
  },
  {
    o: 13,
    tag: 'Thành viên gia đình',
    vi: 'Anh trai tôi là nhân viên ngân hàng, còn em gái tôi là sinh viên.',
    hint: 'あに は ぎんこういん です。いもうと は がくせい です。',
    ja: '兄は銀行員です。妹は学生です。',
    kana: 'あにはぎんこういんです。いもうとはがくせいです。',
    alt: ['私の兄は銀行員です。妹は学生です。'],
    exp: 'Gia đình mình dùng 兄 (anh trai), 妹 (em gái).'
  },
  {
    o: 14,
    tag: 'Thành viên gia đình người khác',
    vi: 'Chị gái của anh Yamada ở đâu? — Ở Tokyo.',
    hint: 'やまださん の おねえさん は どこ に いますか。とうきょう に います。',
    ja: '山田さんのお姉さんはどこにいますか。東京にいます。',
    kana: 'やまださんのおねえさんはどこにいますか。とうきょうにいます。',
    alt: [],
    exp: 'Chị gái người khác dùng お姉さん; tồn tại ở địa điểm dùng に います.'
  },
  {
    o: 15,
    tag: '会社を休みます',
    vi: 'Hôm qua tôi đã nghỉ làm ở công ty.',
    hint: 'きのう かいしゃ を やすみました。',
    ja: '昨日会社を休みました。',
    kana: 'きのうかいしゃをやすみました。',
    alt: [],
    exp: 'Nghỉ làm/nghỉ học dùng Địa điểm/Tổ chức + を 休みます.'
  }
]);
