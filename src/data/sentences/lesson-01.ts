import { buildLessonSentences } from './sentence-helper';

export const LESSON_01_SENTENCES = buildLessonSentences(1, [
  {
    o: 1,
    tag: 'N1 は N2 です',
    vi: 'Tôi là nhân viên công ty.',
    hint: 'わたし は かいしゃいん です。',
    ja: '私は会社員です。',
    kana: 'わたしはかいしゃいんです。',
    alt: ['わたしは会社員です', '私はかいしゃいんです'],
    exp: 'Mẫu khẳng định cơ bản: Chủ đề + は + Danh từ + です.'
  },
  {
    o: 2,
    tag: 'N1 は N2 です',
    vi: 'Tôi là sinh viên.',
    hint: 'わたし は がくせい です。',
    ja: '私は学生です。',
    kana: 'わたしはがくせいです。',
    alt: ['わたしは学生です', '私はがくせいです'],
    exp: 'がくせい (学生) mang nghĩa học sinh, sinh viên.'
  },
  {
    o: 3,
    tag: 'N1 は N2 じゃありません',
    vi: 'Tôi không phải là giáo viên.',
    hint: 'わたし は きょうし じゃありません。',
    ja: '私は教師じゃありません。',
    kana: 'わたしはきょうしじゃありません。',
    alt: ['私は教師ではありません', 'わたしはきょうしではありません'],
    exp: 'Thể phủ định của danh từ là じゃありません (lịch sự hơn là ではありません).'
  },
  {
    o: 4,
    tag: 'N1 は N2 じゃありません',
    vi: 'Bạn là bác sĩ phải không? — Không, tôi không phải bác sĩ.',
    hint: 'Dùng いしゃ và いいえ、じゃありません。',
    ja: 'あなたは医者ですか。いいえ、医者じゃありません。',
    kana: 'あなたはいしゃですか。いいえ、いしゃじゃありません。',
    alt: ['あなたは医者ですかいいえ医者じゃありません'],
    exp: 'Câu hỏi Yes/No thêm か cuối câu, phủ định trả lời bằng いいえ、〜じゃありません。'
  },
  {
    o: 5,
    tag: 'N1 は N2 ですか',
    vi: 'Người kia là anh Yamada phải không?',
    hint: 'あの ひと (あの 人) は やまださん ですか。',
    ja: 'あの人は山田さんですか。',
    kana: 'あのひとはやまださんですか。',
    alt: ['あの方は山田さんですか', 'あのかたはやまださんですか'],
    exp: 'Thêm 〜さん sau tên người khác; あの方 là dạng lịch sự của あの人.'
  },
  {
    o: 6,
    tag: 'N も N です',
    vi: 'Anh Tanaka cũng là nhân viên ngân hàng.',
    hint: 'たなかさん も ぎんこういん です。',
    ja: '田中さんも銀行員です。',
    kana: 'たなかさんもぎんこういんです。',
    alt: ['たなかさんも銀行員です'],
    exp: 'Trợ từ も (cũng) thay thế cho は khi có thông tin giống mệnh đề trước.'
  },
  {
    o: 7,
    tag: 'N も N です',
    vi: 'Tôi cũng là nhà nghiên cứu.',
    hint: 'わたし も けんきゅうしゃ です。',
    ja: '私も研究者です。',
    kana: 'わたしもけんきゅうしゃです。',
    alt: ['わたしも研究者です'],
    exp: 'Trợ từ も đi sau わたし để diễn đạt "Tôi cũng...".'
  },
  {
    o: 8,
    tag: 'N1 の N2',
    vi: 'Tôi là nhân viên của công ty IMC.',
    hint: 'わたし は IMC の しゃいん です。',
    ja: '私はIMCの社員です。',
    kana: 'わたしはIMCのしゃいんです。',
    alt: ['わたしはあいえむしーのしゃいんです', 'わたしはIMCの社員です'],
    exp: 'の nối hai danh từ; danh từ trước (IMC) bổ nghĩa sở hữu/thuộc về cho 社員.'
  },
  {
    o: 9,
    tag: 'N1 の N2',
    vi: 'Anh Sato là bác sĩ của bệnh viện Sakura.',
    hint: 'さとうさん は さくらびょういん の いしゃ です。',
    ja: '佐藤さんはさくら病院の医者です。',
    kana: 'さとうさんはさくらびょういんのいしゃです。',
    alt: ['佐藤さんは桜病院の医者です'],
    exp: 'N1 の N2 diễn đạt cơ quan công tác: Bệnh viện Sakura + の + bác sĩ.'
  },
  {
    o: 10,
    tag: '〜歳 / 何歳',
    vi: 'Bạn mấy tuổi? — Tôi 20 tuổi.',
    hint: 'なんさい ですか。はたち(20さい) です。',
    ja: '何歳ですか。20歳です。',
    kana: 'なんさいですか。はたちです。',
    alt: [
      'おいくつですか。20歳です。',
      'なんさいですか。にじゅっさいです。',
      'おいくつですか。はたちです。'
    ],
    exp: '20 tuổi đọc đặc biệt là はたち (hoặc にじゅっさい).'
  },
  {
    o: 11,
    tag: '〜歳',
    vi: 'Em bé kia 5 tuổi phải không?',
    hint: 'あの子 / あの ちゃん... 5さい ですか。',
    ja: 'あの子は5歳ですか。',
    kana: 'あのこはごさいですか。',
    alt: ['あの人は5歳ですか', 'あのひとはごさいですか'],
    exp: 'Dùng 〜歳 (さい) để đếm tuổi.'
  },
  {
    o: 12,
    tag: '〜人 (Quốc tịch)',
    vi: 'Tôi là người Việt Nam.',
    hint: 'わたし は ベトナムじん です。',
    ja: '私はベトナム人です。',
    kana: 'わたしはベトナムじんです。',
    alt: ['わたしはベトナム人です'],
    exp: 'Tên nước + 人 (じん) tạo thành danh từ chỉ quốc tịch.'
  },
  {
    o: 13,
    tag: '〜から 来ました',
    vi: 'Tôi đến từ Nhật Bản.',
    hint: 'にほん から きました。',
    ja: '日本から来ました。',
    kana: 'にほんからきました。',
    alt: ['私は日本から来ました', 'わたしはにほんからきました'],
    exp: 'Địa điểm + から 来ました diễn đạt "Tôi đến từ...".'
  },
  {
    o: 14,
    tag: 'Hỏi tên lịch sự',
    vi: 'Xin lỗi, tên anh/chị là gì?',
    hint: 'しつれいですが、おなまえは？',
    ja: '失礼ですが、お名前は？',
    kana: 'しつれいですが、おなまえは？',
    alt: ['しつれいですがおなまえは'],
    exp: '失礼ですが dùng mở đầu lịch sự trước khi hỏi thông tin cá nhân.'
  },
  {
    o: 15,
    tag: 'Giới thiệu người khác',
    vi: 'Đây là thầy Suzuki. Thầy là giáo viên trường đại học.',
    hint: 'こちらは 〜さん です。だいがく の きょうし です。',
    ja: 'こちらは鈴木さんです。大学の教師です。',
    kana: 'こちらはすずきさんです。だいがくのきょうしです。',
    alt: ['こちらは鈴木先生です。大学の教師です。', 'こちらはすずき先生ですだいがくのきょうしです'],
    exp: 'こちらは 〜さんです dùng để giới thiệu một người thứ ba.'
  }
]);
