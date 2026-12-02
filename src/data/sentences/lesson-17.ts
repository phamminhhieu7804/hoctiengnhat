import { buildLessonSentences } from './sentence-helper';

export const LESSON_17_SENTENCES = buildLessonSentences(17, [
  {
    o: 1,
    tag: 'Vないで ください',
    vi: 'Xin đừng chụp ảnh ở trong bảo tàng.',
    hint: 'びじゅつかんで しゃしんを とらないで ください。',
    ja: '美術館で写真を撮らないでください。',
    kana: 'びじゅつかんでしゃしんをとらないでください。',
    exp: 'Xin đừng làm gì dùng Vない + でください.'
  },
  {
    o: 2,
    tag: 'Vないで ください',
    vi: 'Xin đừng quên hộ chiếu.',
    hint: 'パスポートを わすれないで ください。',
    ja: 'パスポートを忘れないでください。',
    kana: 'ぱすぽーとをわすれないでください。',
    exp: '忘れます (nhóm II) -> 忘れない.'
  },
  {
    o: 3,
    tag: 'Vないで ください',
    vi: 'Xin đừng lo lắng quá nhé.',
    hint: 'しんぱいしないで ください。',
    ja: '心配しないでください。',
    kana: 'しんぱいしないでください。',
    exp: '心配します -> 心配しない.'
  },
  {
    o: 4,
    tag: 'Vないで ください (Bẫy い->わ)',
    vi: 'Xin đừng mua đồ đắt tiền.',
    hint: 'たかい ものを かわないで ください。',
    ja: '高い物を買わないでください。',
    kana: 'たかいものをかわないでください。',
    exp: '買います đuôi い chuyển sang わ -> 買わない.'
  },
  {
    o: 5,
    tag: 'Vなければ なりません',
    vi: 'Tôi phải uống thuốc mỗi ngày.',
    hint: 'まいにち くすりを のまなければ なりません。',
    ja: '毎日薬を飲まなければなりません。',
    kana: 'まいにちくすりをのまなければなりません。',
    exp: 'Phải làm gì: Vない(bỏ い) + ければなりません.'
  },
  {
    o: 6,
    tag: 'Vなければ なりません',
    vi: 'Hôm nay tôi phải làm thêm giờ.',
    hint: 'きょう ざんぎょうしなければ なりません。',
    ja: '今日残業しなければなりません。',
    kana: 'きょうざんぎょうしなければなりません。',
    exp: '残業します -> 残業しなければなりません.'
  },
  {
    o: 7,
    tag: 'Vなくても いいです',
    vi: 'Ngày mai không cần phải đến công ty cũng được.',
    hint: 'あした かいしゃへ こなくても いいです。',
    ja: '明日会社へ来なくてもいいです。',
    kana: 'あしたかいしゃへこなくてもいいです。',
    exp: '来ます chia thể ない là こない -> こなくてもいいです.'
  },
  {
    o: 8,
    tag: 'Vなくても いいです',
    vi: 'Không cần phải cởi giày đâu ạ.',
    hint: 'くつを ぬがなくても いいです。',
    ja: '靴を脱がなくてもいいです。',
    kana: 'くつをぬがなくてもいいです。',
    exp: '脱ぎます -> 脱がない -> 脱がなくてもいいです.'
  },
  {
    o: 9,
    tag: 'Vなくても いいです',
    vi: 'Hôm nay không cần trả tiền cũng được.',
    hint: 'きょう おかねを はらわなくても いいです。',
    ja: '今日お金を払わなくてもいいです。',
    kana: 'きょうおかねをはらわなくてもいいです。',
    exp: '払います -> 払わない.'
  },
  {
    o: 10,
    tag: 'Thời hạn までに',
    vi: 'Xin hãy nộp báo cáo chậm nhất vào thứ Sáu.',
    hint: 'レポートは きんようびまでに だして ください。',
    ja: 'レポートは金曜日までに出してください。',
    kana: 'れぽーとはきんようびまでにだしてください。',
    exp: 'Hạn chót hoàn thành một việc dùng までに.'
  },
  {
    o: 11,
    tag: 'Thời hạn までに',
    vi: 'Phải trả sách trước 5 giờ chiều.',
    hint: 'ごご ５じまでに ほんを かえさなければ なりません。',
    ja: '午後５時までに本を返さなければなりません。',
    kana: 'ごごごじまでにほんをかえさなければなりません。',
    exp: '返します -> 返さない -> 返さなければなりません.'
  },
  {
    o: 12,
    tag: 'Thể ない',
    vi: 'Bởi vì không có thời gian nên không đi.',
    hint: 'じかんが ないから、いきません。',
    ja: '時間がないから、行きません。',
    kana: 'じかんがないから、いきません。',
    exp: 'Phủ định của あります là ない (không phải あらない).'
  },
  {
    o: 13,
    tag: 'Khám bệnh',
    vi: 'Tôi bị đau cổ họng và sốt.',
    hint: 'のどが いたくて、ねつが あります。',
    ja: 'のどが痛くて、熱があります。',
    kana: 'のどがいたくて、ねつがあります。',
    exp: '痛い -> 痛くて.'
  },
  {
    o: 14,
    tag: 'Vないで ください',
    vi: 'Xin đừng đi ra ngoài một mình vào ban đêm.',
    hint: 'よる ひとりで でかけないで ください。',
    ja: '夜一人で出かけないでください。',
    kana: 'よるひとりででかけないでください。',
    exp: '出かけます -> 出かけない.'
  },
  {
    o: 15,
    tag: 'Vなければ なりません',
    vi: 'Phải nhớ chữ Hán mới.',
    hint: 'あたらしい かんじを おぼえなければ なりません。',
    ja: '新しい漢字を覚えなければなりません。',
    kana: 'あたらしいかんじをおぼえなければなりません。',
    exp: '覚えます -> 覚えない.'
  }
]);
