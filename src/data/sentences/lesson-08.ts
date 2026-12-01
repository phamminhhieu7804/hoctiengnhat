import { buildLessonSentences } from './sentence-helper';

export const LESSON_08_SENTENCES = buildLessonSentences(8, [
  {
    o: 1,
    tag: 'Tính từ な (Khẳng định)',
    vi: 'Hoa anh đào đẹp.',
    hint: 'さくら は きれい です。',
    ja: '桜はきれいです。',
    kana: 'さくらはきれいです。',
    alt: [],
    exp: 'きれい là tính từ đuôi な (dù tận cùng bằng い), đi trực tiếp với です.'
  },
  {
    o: 2,
    tag: 'Tính từ な (Phủ định)',
    vi: 'Kí túc xá không yên tĩnh lắm.',
    hint: 'りょう は あまり しずか じゃありません。',
    ja: '寮はあまり静かじゃありません。',
    kana: 'りょうはあまりしずかじゃありません。',
    alt: ['寮はあまり静かではありません'],
    exp: 'Phủ định tính từ đuôi な dùng じゃありません; あまり đi với thể phủ định.'
  },
  {
    o: 3,
    tag: 'Tính từ い (Khẳng định)',
    vi: 'Ngọn núi kia cao.',
    hint: 'あの やま は たかい です。',
    ja: 'あの山は高いです。',
    kana: 'あのやまはたかいです。',
    alt: [],
    exp: 'Tính từ đuôi い giữ nguyên い trước です.'
  },
  {
    o: 4,
    tag: 'Tính từ い (Phủ định)',
    vi: 'Tiếng Nhật không khó lắm.',
    hint: 'にほんご は あまり むずかしくない です。',
    ja: '日本語はあまり難しくないです。',
    kana: 'にほんごはあまりむずかしくないです。',
    alt: ['日本語はあまり難しくありません'],
    exp: 'Phủ định tính từ い: bỏ い thêm くないです.'
  },
  {
    o: 5,
    tag: 'Tính từ いい (Phủ định)',
    vi: 'Đồng hồ này không tốt.',
    hint: 'この とけい は よくない です (いい -> よくない).',
    ja: 'この時計はよくないです。',
    kana: 'このとけいはよくないです。',
    alt: ['この時計は良くないです'],
    exp: 'Tính từ bất quy tắc いい chia phủ định từ gốc よい -> よくないです.'
  },
  {
    o: 6,
    tag: 'とても / あまり',
    vi: 'Món ăn ở nhà hàng này rất ngon.',
    hint: 'この レストラン の たべもの は とても おいしい です。',
    ja: 'このレストランの食べ物はおいしいです。',
    kana: 'このレストランのたべものはおいしいです。',
    alt: [
      'このレストランの食べ物はとてもおいしいです',
      'このレストランのたべものはとてもおいしいです'
    ],
    exp: 'とても (rất) đặt ngay trước tính từ ở thể khẳng định.'
  },
  {
    o: 7,
    tag: 'A-な + Danh từ',
    vi: 'Anh Tanaka là người tốt bụng.',
    hint: 'たなかさん は しんせつな ひと です。',
    ja: '田中さんは親切な人です。',
    kana: 'たなかさんはしんせつなひとです。',
    alt: [],
    exp: 'Tính từ đuôi な đứng trước bổ nghĩa danh từ phải giữ な.'
  },
  {
    o: 8,
    tag: 'A-い + Danh từ',
    vi: 'Tôi đã mua chiếc máy ảnh mới.',
    hint: 'あたらしい カメラ を かいました。',
    ja: '新しいカメラを買いました。',
    kana: 'あたらしいカメラをかいました。',
    alt: ['私は新しいカメラを買いました'],
    exp: 'Tính từ đuôi い đứng trực tiếp trước danh từ mà không thêm từ nối.'
  },
  {
    o: 9,
    tag: 'どんな N',
    vi: 'Thành phố của bạn là thành phố như thế nào? — Là thành phố náo nhiệt.',
    hint: 'まち は どんな まち ですか。にぎやかな まち です。',
    ja: '町はどんな町ですか。にぎやかな町です。',
    kana: 'まちはどんなまちですか。にぎやかなまちです。',
    alt: ['あなたの町はどんな町ですか。にぎやかな町です。'],
    exp: 'どんな + N dùng để hỏi tính chất, đặc điểm của danh từ đó.'
  },
  {
    o: 10,
    tag: 'どうですか',
    vi: 'Cuộc sống ở Nhật thế nào? — Rất vui.',
    hint: 'にほん の せいかつ は どうですか。とても たのしい です。',
    ja: '日本の生活はどうですか。とても楽しいです。',
    kana: 'にほんのせいかつはどうですか。とてもたのしいです。',
    alt: [],
    exp: 'どうですか dùng để hỏi cảm nhận về một sự việc hay trạng thái.'
  },
  {
    o: 11,
    tag: '〜が、〜 (Nhưng)',
    vi: 'Công việc bận nhưng thú vị.',
    hint: 'しごと は いそがしい です が、おもしろい です。',
    ja: '仕事は忙しいですが、おもしろいです。',
    kana: 'しごとはいそがしいですが、おもしろいです。',
    alt: ['仕事は忙しいですがおもしろいです'],
    exp: 'が nối hai mệnh đề mang ý nghĩa tương phản.'
  },
  {
    o: 12,
    tag: 'そして (Và, thêm nữa)',
    vi: 'Người kia đẹp trai, và lại nổi tiếng.',
    hint: 'あの ひと は ハンサム です。そして ゆうめい です。',
    ja: 'あの人はハンサムです。そして有名です。',
    kana: 'あのひとはハンサムです。そしてゆうめいです。',
    alt: ['あの人はハンサムです。そして、有名です。'],
    exp: 'そして nối hai câu mô tả bổ sung cùng chiều tích cực hoặc tiêu cực.'
  },
  {
    o: 13,
    tag: 'Màu sắc & đồ vật',
    vi: 'Đôi giày màu đen kia rẻ phải không?',
    hint: 'あの くろい くつ は やすい ですか。',
    ja: 'あの黒い靴は安いですか。',
    kana: 'あのくろいくつはやすいですか。',
    alt: [],
    exp: '黒い (đen) là tính từ đuôi い bổ nghĩa trực tiếp cho 靴.'
  },
  {
    o: 14,
    tag: 'Thời tiết & cảm giác',
    vi: 'Hôm nay trời nóng và nước này lạnh buốt.',
    hint: 'きょう は あつい です。そして この みず は つめたい です。',
    ja: '今日は暑いです。そしてこの水は冷たいです。',
    kana: 'きょうはあついです。そしてこのみずはつめたいです。',
    alt: [],
    exp: 'Nóng thời tiết dùng 暑い; lạnh khi chạm vào đồ ăn/nước uống dùng 冷たい.'
  },
  {
    o: 15,
    tag: 'Rảnh rỗi / Tiện lợi',
    vi: 'Cuốn từ điển này tiện lợi, nhưng chữ nhỏ.',
    hint: 'この じしょ は べんり です が、じ が ちいさい です / ちいさい です。',
    ja: 'この辞書は便利ですが、古いです。',
    kana: 'このじしょはべんりですが、ふるいです。',
    alt: ['この辞書は便利ですが古いです'],
    exp: '古い (cũ) dùng cho đồ vật (không dùng cho tuổi của người).'
  }
]);
