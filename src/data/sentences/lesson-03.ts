import { buildLessonSentences } from './sentence-helper';

export const LESSON_03_SENTENCES = buildLessonSentences(3, [
  {
    o: 1,
    tag: 'ここ / そこ / あそこ',
    vi: 'Chỗ này là phòng học.',
    hint: 'ここ は きょうしつ です。',
    ja: 'ここは教室です。',
    kana: 'ここはきょうしつです。',
    alt: [],
    exp: 'ここ chỉ địa điểm nơi người nói đang đứng.'
  },
  {
    o: 2,
    tag: 'ここ / そこ / あそこ',
    vi: 'Chỗ kia là nhà ăn.',
    hint: 'あそこ は しょくどう です。',
    ja: 'あそこは食堂です。',
    kana: 'あそこはしょくどうです。',
    alt: [],
    exp: 'あそこ chỉ địa điểm ở xa cả người nói và người nghe.'
  },
  {
    o: 3,
    tag: 'N は Địa điểm です',
    vi: 'Phòng họp ở tầng 2.',
    hint: 'かいぎしつ は にかい です。',
    ja: '会議室は2階です。',
    kana: 'かいぎしつはにかいです。',
    alt: ['会議室は二階です'],
    exp: 'Cấu trúc chỉ vị trí: Địa điểm/Vật + は + Vị trí + です.'
  },
  {
    o: 4,
    tag: 'どこ / どちら',
    vi: 'Xin lỗi, nhà vệ sinh ở đâu ạ?',
    hint: 'すみません、トイレ (おてあらい) は どこ ですか。',
    ja: 'すみません、トイレはどこですか。',
    kana: 'すみません、トイレはどこですか。',
    alt: [
      'すみませんお手洗いはどちらですか',
      'すみませんおてあらいはどこですか',
      'すみませんトイレはどちらですか'
    ],
    exp: 'どこ hỏi địa điểm thông thường; どちら lịch sự hơn.'
  },
  {
    o: 5,
    tag: 'こちら / そちら / あちら',
    vi: 'Thang máy ở phía kia ạ.',
    hint: 'エレベーター は あちら です。',
    ja: 'エレベーターはあちらです。',
    kana: 'エレベーターはあちらです。',
    alt: ['エレベーターはあそこです'],
    exp: 'あちら là cách nói lịch sự của あそこ.'
  },
  {
    o: 6,
    tag: '地下 / 何階',
    vi: 'Quầy bán giày ở tầng hầm 1.',
    hint: 'くつ の うりば は ちか いっかい です。',
    ja: '靴の売り場は地下1階です。',
    kana: 'くつのうりばはちかいっかいです。',
    alt: ['くつのうりばは地下一階です'],
    exp: '地下 (ちか) là tầng hầm; tầng 1 đọc là いっかい.'
  },
  {
    o: 7,
    tag: '何階 (なんがい)',
    vi: 'Quầy bán rượu vang ở tầng mấy?',
    hint: 'ワイン の うりば は なんがい ですか。',
    ja: 'ワインの売り場は何階ですか。',
    kana: 'ワインのうりばはなんがいですか。',
    alt: ['ワインうりばは何階ですか'],
    exp: 'Hỏi tầng mấy dùng 何階 (なんがい).'
  },
  {
    o: 8,
    tag: 'N1 の N2 (Xuất xứ)',
    vi: 'Đôi giày này là giày của nước nào?',
    hint: 'この くつ は どこの くつ ですか。',
    ja: 'この靴はどこの靴ですか。',
    kana: 'このくつはどこのくつですか。',
    alt: ['このくつはどこのですか'],
    exp: 'どこの N hỏi xuất xứ/hãng sản xuất của đồ vật.'
  },
  {
    o: 9,
    tag: 'N1 の N2 (Xuất xứ)',
    vi: 'Cà vạt đó là của Ý.',
    hint: 'その ネクタイ は イタリア の です。',
    ja: 'そのネクタイはイタリアのです。',
    kana: 'そのネクタイはイタリアのです。',
    alt: ['そのネクタイはイタリアのネクタイです'],
    exp: 'Tên nước + の + (danh từ) dùng nói nguồn gốc sản phẩm.'
  },
  {
    o: 10,
    tag: 'いくらですか',
    vi: 'Cái điện thoại này bao nhiêu tiền?',
    hint: 'この でんわ は いくら ですか。',
    ja: 'この電話はいくらですか。',
    kana: 'このでんわはいくらですか。',
    alt: [],
    exp: 'いくらですか dùng để hỏi giá tiền.'
  },
  {
    o: 11,
    tag: 'Số tiền 〜円',
    vi: 'Chiếc đồng hồ kia giá 15.000 yên.',
    hint: 'あの とけい は いちまんごせんえん です。',
    ja: 'あの時計は15000円です。',
    kana: 'あのとけいはいちまんごせんえんです。',
    alt: ['あの時計は一万五千円です', 'あの時計は15,000円です'],
    exp: '15.000 trong tiếng Nhật chia theo đơn vị vạn (1万 + 5千).'
  },
  {
    o: 12,
    tag: 'お国 / どちら',
    vi: 'Đất nước của anh là nước nào? — Là Việt Nam.',
    hint: 'おくに は どちら ですか。ベトナム です。',
    ja: 'お国はどちらですか。ベトナムです。',
    kana: 'おくにはどちらですか。ベトナムです。',
    alt: ['お国はどこですか。ベトナムです。'],
    exp: 'Hỏi quê hương/đất nước lịch sự dùng お国はどちらですか.'
  },
  {
    o: 13,
    tag: '会社 / どちら',
    vi: 'Công ty của anh là công ty nào?',
    hint: 'かいしゃ は どちら ですか。',
    ja: '会社はどちらですか。',
    kana: 'かいしゃはどちらですか。',
    alt: ['あなたの会社はどちらですか'],
    exp: 'どちら còn dùng hỏi tên công ty, trường học một cách lịch sự.'
  },
  {
    o: 14,
    tag: 'Địa điểm tòa nhà',
    vi: 'Máy bán hàng tự động ở hành lang.',
    hint: 'じどうはんばいき は ロビー です。',
    ja: '自動販売機はロビーです。',
    kana: 'じどうはんばいきはロビーです。',
    alt: [],
    exp: 'N は Địa điểm です để chỉ vị trí trong tòa nhà.'
  },
  {
    o: 15,
    tag: 'Cầu thang & Thang cuốn',
    vi: 'Văn phòng ở đằng kia, bên cạnh? Không, ở tầng 3.',
    hint: 'じむしょ は どこ ですか。さんがい です。',
    ja: '事務所はどこですか。3階です。',
    kana: 'じむしょはどこですか。さんがいです。',
    alt: ['事務所はどちらですか。3階です。', 'じむしょは三階です'],
    exp: 'Tầng 3 đọc biến âm là さんがい.'
  }
]);
