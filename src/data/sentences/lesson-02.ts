import { buildLessonSentences } from './sentence-helper';

export const LESSON_02_SENTENCES = buildLessonSentences(2, [
  {
    o: 1,
    tag: 'これ / それ / あれ',
    vi: 'Cái này là từ điển.',
    hint: 'これ は じしょ です。',
    ja: 'これは辞書です。',
    kana: 'これはじしょです。',
    alt: ['これは辞書です'],
    exp: 'これ chỉ vật ở gần người nói.'
  },
  {
    o: 2,
    tag: 'これ / それ / あれ',
    vi: 'Cái đó là sổ tay phải không?',
    hint: 'それ は てちょう ですか。',
    ja: 'それは手帳ですか。',
    kana: 'それはてちょうですか。',
    alt: ['それは手帳ですか'],
    exp: 'それ chỉ vật ở gần người nghe.'
  },
  {
    o: 3,
    tag: 'これ / それ / あれ',
    vi: 'Cái kia là đồng hồ của tôi.',
    hint: 'あれ は わたし の とけい です。',
    ja: 'あれは私の時計です。',
    kana: 'あれはわたしのとけいです。',
    alt: ['あれはわたしの時計です'],
    exp: 'あれ chỉ vật ở xa cả hai; 私の時計 là đồng hồ của tôi.'
  },
  {
    o: 4,
    tag: 'そうです / そうじゃありません',
    vi: 'Cái đó là bút bi phải không? — Vâng, đúng vậy.',
    hint: 'それ は ボールペン ですか。はい、そう です。',
    ja: 'それはボールペンですか。はい、そうです。',
    kana: 'それはボールペンですか。はい、そうです。',
    alt: ['それはぼーるぺんですかはいそうです'],
    exp: 'Với câu hỏi danh từ, trả lời khẳng định ngắn gọn bằng はい、そうです。'
  },
  {
    o: 5,
    tag: 'そうです / そうじゃありません',
    vi: 'Cái này là thẻ phải không? — Không, không phải vậy. Là danh thiếp.',
    hint: 'いいえ、そうじゃありません。めいし です。',
    ja: 'これはカードですか。いいえ、そうじゃありません。名刺です。',
    kana: 'これはカードですか。いいえ、そうじゃありません。めいしです。',
    alt: [
      'これはカードですかいいえ違います名刺です',
      'これはかーどですかいいえそうじゃありませんめいしです'
    ],
    exp: 'Phủ định danh từ ngắn gọn dùng いいえ、そうじゃありません。'
  },
  {
    o: 6,
    tag: 'S1 か、S2 か',
    vi: 'Cái này là bút chì hay là bút chì kim?',
    hint: 'これ は えんぴつ ですか、シャープペンシル ですか。',
    ja: 'これは鉛筆ですか、シャープペンシルですか。',
    kana: 'これはえんぴつですか、シャープペンシルですか。',
    alt: ['これはえんぴつですかシャープペンシルですか'],
    exp: 'Câu hỏi lựa chọn đặt hai vế nghi vấn nối bằng dấu phẩy.'
  },
  {
    o: 7,
    tag: 'この / その / あの N',
    vi: 'Quyển sách này là sách tiếng Nhật.',
    hint: 'この ほん は にほんご の ほん です。',
    ja: 'この本は日本語の本です。',
    kana: 'このほんはにほんごのほんです。',
    alt: ['この本はにほんごの本です'],
    exp: 'この + Danh từ (không đứng một mình như これ); 日本語の本 chỉ nội dung sách.'
  },
  {
    o: 8,
    tag: 'この / その / あの N',
    vi: 'Chiếc ô kia là của ai?',
    hint: 'あの かさ は だれ の ですか。',
    ja: 'あの傘はだれのですか。',
    kana: 'あのかさはだれのですか。',
    alt: ['あの傘は誰のですか', 'あのかさはどなたのですか'],
    exp: 'だれの có thể đứng thay cho だれのかさ (của ai).'
  },
  {
    o: 9,
    tag: 'N1 の N2 (Nội dung)',
    vi: 'Đây là tạp chí về máy vi tính.',
    hint: 'これ は コンピューター の ざっし です。',
    ja: 'これはコンピューターの雑誌です。',
    kana: 'これはコンピューターのざっしです。',
    alt: ['これはこんぴゅーたーのざっしです'],
    exp: 'N1 の N2 biểu thị chủ đề của sách, tạp chí, đĩa CD.'
  },
  {
    o: 10,
    tag: 'N1 の N2 (Nội dung)',
    vi: 'Đó là đĩa CD tiếng Anh.',
    hint: 'それ は えいご の CD です。',
    ja: 'それは英語のCDです。',
    kana: 'それはえいごのCDです。',
    alt: ['それは英語のシーディーです'],
    exp: '英語のCD là đĩa CD học tiếng Anh.'
  },
  {
    o: 11,
    tag: 'N1 の N2 (Sở hữu)',
    vi: 'Chiếc cặp này là của tôi.',
    hint: 'この かばん は わたし の です。',
    ja: 'このかばんは私のです。',
    kana: 'このかばんはわたしのです。',
    alt: ['このかばんはわたしのかばんです', 'このかばんは私のかばんです'],
    exp: 'Lược bỏ danh từ lặp lại sau の: 私の(かばん)です -> 私のです.'
  },
  {
    o: 12,
    tag: 'この / その / あの N',
    vi: 'Chiếc ô tô đó là của anh Tanaka.',
    hint: 'その くるま は たなかさん の です。',
    ja: 'その車は田中さんのです。',
    kana: 'そのくるまはたなかさんのです。',
    alt: ['その車は田中さんの車です', 'そのくるまは田中さんのです'],
    exp: 'その dùng khi ô tô ở gần người nghe.'
  },
  {
    o: 13,
    tag: '何 (なん)',
    vi: 'Cái đó là cái gì vậy? — Là chìa khóa của bàn.',
    hint: 'それ は なん ですか。つくえ の かぎ です。',
    ja: 'それは何ですか。机のかぎです。',
    kana: 'それはなんですか。つくえのかぎです。',
    alt: ['それはなんですか机のかぎです'],
    exp: '何 đọc là なん trước です.'
  },
  {
    o: 14,
    tag: 'Đồ vật & quà',
    vi: 'Cái này là cà phê. Là quà của anh Yamada.',
    hint: 'これ は コーヒー です。やまださん の おみやげ です。',
    ja: 'これはコーヒーです。山田さんのお土産です。',
    kana: 'これはコーヒーです。やまださんのおみやげです。',
    alt: ['これはコーヒーです山田さんのみやげです'],
    exp: 'お土産 (おみやげ) là quà mua từ nơi xa về tặng.'
  },
  {
    o: 15,
    tag: 'Đồ vật cá nhân',
    vi: 'Quyển vở này không phải của tôi, là của anh Sato.',
    hint: 'この ノート は わたし の じゃありません。さとうさん の です。',
    ja: 'このノートは私のじゃありません。佐藤さんのです。',
    kana: 'このノートはわたしのじゃありません。さとうさんのです。',
    alt: ['このノートはわたしのではありません佐藤さんのです'],
    exp: 'Kết hợp phủ định sở hữu và khẳng định lại.'
  }
]);
