import { buildLessonSentences } from './sentence-helper';

export const LESSON_22_SENTENCES = buildLessonSentences(22, [
  {
    o: 1,
    tag: 'Định ngữ (Quá khứ)',
    vi: 'Đây là bức ảnh tôi đã chụp ở Kyoto.',
    hint: 'これは わたしが きょうとで とった しゃしんです。',
    ja: 'これは私が京都で撮った写真です。',
    kana: 'これはわたしがきょうとでとったしゃしんです。',
    exp: 'Chủ ngữ trong mệnh đề định ngữ dùng が.'
  },
  {
    o: 2,
    tag: 'Định ngữ (Hiện tại/Tương lai)',
    vi: 'Quyển sách anh Miller đang đọc là sách tiếng Anh.',
    hint: 'ミラーさんが よんで いる ほんは えいごの ほんです。',
    ja: 'ミラーさんが読んでいる本は英語の本です。',
    kana: 'みらーさんがよんでいるほんはえいごのほんです。',
    exp: 'Cả cụm mệnh đề đứng trước danh từ trung tâm 本.'
  },
  {
    o: 3,
    tag: 'Mặc đồ (着ます)',
    vi: 'Người đang mặc áo sơ mi trắng là anh Sato.',
    hint: 'しろい シャツを きて いる ひとは さとうさんです。',
    ja: '白いシャツを着ている人は佐藤さんです。',
    kana: 'しろいしゃつをきているひとはさとうさんです。',
    exp: 'Áo thân trên dùng 着ます.'
  },
  {
    o: 4,
    tag: 'Đi giày/quần (はきます)',
    vi: 'Người đang đi đôi giày màu đen là chị Maria.',
    hint: 'くろい くつを はいて いる ひとは マリアさんです。',
    ja: '黒い靴をはいている人はマリアさんです。',
    kana: 'くろいくつをはいているひとはまりあさんです。',
    alt: ['黒い靴をはいている人はマリアさんです'],
    exp: 'Giày, quần, váy dùng はきます.'
  },
  {
    o: 5,
    tag: 'Đeo kính (かけます)',
    vi: 'Thầy giáo là người đang đeo kính.',
    hint: 'せんせいは めがねを かけて いる ひとです。',
    ja: '先生は眼鏡をかけている人です。',
    kana: 'せんせいはめがねをかけているひとです。',
    exp: 'Kính mắt dùng かけます.'
  },
  {
    o: 6,
    tag: 'Đội mũ (かぶります)',
    vi: 'Người đang đội chiếc mũ đỏ là em gái tôi.',
    hint: 'あかい ぼうしを かぶって いる ひとが いもうとです。',
    ja: '赤い帽子をかぶっている人が妹です。',
    kana: 'あかいぼうしをかぶっているひとがいもうとです。',
    exp: 'Mũ nón dùng かぶります.'
  },
  {
    o: 7,
    tag: 'Vる 時間',
    vi: 'Buổi sáng tôi không có thời gian để ăn sáng.',
    hint: 'あさ ごはんを たべる じかんが ありません。',
    ja: '朝ご飯を食べる時間がありません。',
    kana: 'あさごはんをたべるじかんがありません。',
    exp: 'Thể từ điển + 時間.'
  },
  {
    o: 8,
    tag: 'Vる 約束',
    vi: 'Hôm nay tôi có hẹn đi xem phim với bạn.',
    hint: 'きょう ともだちと えいがを みる やくそくが あります。',
    ja: '今日友達と映画を見る約束があります。',
    kana: 'きょうともだちとえいがをみるやくそくがあります。',
    exp: 'Thể từ điển + 約束.'
  },
  {
    o: 9,
    tag: 'Định ngữ (Tôi nấu)',
    vi: 'Đây là món cơm hộp mẹ tôi đã làm.',
    hint: 'これは ははが つくった おべんとうです。',
    ja: 'これは母が作ったお弁当です。',
    kana: 'これはははがつくったおべんとうです。',
    exp: '母が 作った お弁当.'
  },
  {
    o: 10,
    tag: 'Định ngữ + ほしい',
    vi: 'Tôi muốn căn hộ gần nhà ga.',
    hint: 'えきから ちかい アパートが ほしいです。',
    ja: '駅から近いアパートが欲しいです。',
    kana: 'えきからちかいあぱーとがほしいです。',
    exp: 'Tính từ い nối thẳng vào danh từ.'
  },
  {
    o: 11,
    tag: 'Định ngữ quá khứ',
    vi: 'Chiếc đồng hồ tôi đã mua năm ngoái đã bị hỏng.',
    hint: 'きょねん かった とけいが こわれました。',
    ja: '去年買った時計が壊れました。',
    kana: 'きょねんかったとけいがこわれました。',
    exp: '昨年/去年 買った 時計.'
  },
  {
    o: 12,
    tag: 'Định ngữ (Tôi thích)',
    vi: 'Món ăn tôi thích nhất là Sushi.',
    hint: 'わたしが いちばん すきな りょうりは すしです。',
    ja: '私が一番好きな料理はすしです。',
    kana: 'わたしがいちばんすきなりょうりはすしです。',
    exp: 'Tính từ な giữ な trước danh từ.'
  },
  {
    o: 13,
    tag: 'Tìm nhà',
    vi: 'Tôi đang tìm căn hộ tiền thuê không cao quá.',
    hint: 'やちんが たかすぎない アパートを さがして います。',
    ja: '家賃が高すぎないアパートを探しています。',
    kana: 'やちんがたかすぎないあぱーとをさがしています。',
    exp: '探しています = đang tìm kiếm.'
  },
  {
    o: 14,
    tag: 'Sinh em bé',
    vi: 'Tuần trước nhà anh Yamada vừa sinh em bé.',
    hint: 'せんしゅう やまださんに あかちゃんが うまれました。',
    ja: '先週山田さんに赤ちゃんが生まれました。',
    kana: 'せんしゅうやまださんにあかちゃんがうまれました。',
    exp: '生まれます = được sinh ra.'
  },
  {
    o: 15,
    tag: 'Phòng kiểu Nhật',
    vi: 'Trong phòng kiểu Nhật có đệm Futon và tủ âm tường.',
    hint: 'わしつに ふとんや おしいれが あります。',
    ja: '和室に布団や押入れがあります。',
    kana: 'わしつにふとんやおしいれがあります。',
    exp: '和室 = phòng kiểu Nhật.'
  }
]);
