import { buildLessonSentences } from './sentence-helper';

export const LESSON_10_SENTENCES = buildLessonSentences(10, [
  {
    o: 1,
    tag: 'N が あります (Đồ vật)',
    vi: 'Ở phòng họp có nhiều ghế.',
    hint: 'かいぎしつ に いす が たくさん あります。',
    ja: '会議室にいすがたくさんあります。',
    kana: 'かいぎしつにいすがたくさんあります。',
    alt: ['会議室にいろいろないすがあります'],
    exp: 'Đồ vật tồn tại dùng あります; địa điểm tồn tại đi với trợ từ に.'
  },
  {
    o: 2,
    tag: 'N が います (Người/Động vật)',
    vi: 'Ở công viên có nhiều trẻ em và chó.',
    hint: 'こうえん に こども と いぬ が います。',
    ja: '公園に子どもと犬がいます。',
    kana: 'こうえんにこどもといぬがいます。',
    alt: ['公園に子供と犬がいます'],
    exp: 'Người và động vật tồn tại dùng います.'
  },
  {
    o: 3,
    tag: 'N が います (Người)',
    vi: 'Ở văn phòng có anh Tanaka và một người phụ nữ.',
    hint: 'じむしょ に たなかさん と おんなの ひと が います。',
    ja: '事務所に田中さんと女の人がいます。',
    kana: 'じむしょにたなかさんとおんなのひとがいます。',
    alt: [],
    exp: '女の人 (người phụ nữ) dùng います.'
  },
  {
    o: 4,
    tag: 'N1 は Địa điểm に あります',
    vi: 'Cái kéo ở trong hộp.',
    hint: 'はさみ は はこ の なか に あります。',
    ja: 'はさみは箱の中にあります。',
    kana: 'はさみははこのなかにあります。',
    alt: [],
    exp: 'Khi đưa đồ vật làm chủ đề (は), cấu trúc là N1 は Địa điểm に あります.'
  },
  {
    o: 5,
    tag: 'N1 は Địa điểm に います',
    vi: 'Con mèo ở dưới cái bàn.',
    hint: 'ねこ は テーブル の した に います。',
    ja: '猫はテーブルの下にいます。',
    kana: 'ねこはテーブルのしたにいます。',
    alt: ['猫は机の下にいます'],
    exp: '猫 (con mèo) là động vật nên dùng います.'
  },
  {
    o: 6,
    tag: 'Vị trí: 上 / 下',
    vi: 'Ở trên giá sách có ảnh của gia đình.',
    hint: 'たな の うえ に かぞく の しゃしん が あります。',
    ja: '棚の上に家族の写真があります。',
    kana: 'たなのうえにかぞくのしゃしんがあります。',
    alt: [],
    exp: '棚の上 (trên giá sách) đóng vai trò danh từ chỉ vị trí + に.'
  },
  {
    o: 7,
    tag: 'Vị trí: 前 / うしろ',
    vi: 'Ở phía trước cửa hàng tiện lợi có hòm thư.',
    hint: 'コンビニ の まえ に ポスト が あります。',
    ja: 'コンビニの前にポストがあります。',
    kana: 'コンビニのまえにポストがあります。',
    alt: [],
    exp: '前の (phía trước) nối với danh từ làm mốc bằng trợ từ の.'
  },
  {
    o: 8,
    tag: 'Vị trí: 右 / 左',
    vi: 'Công tắc ở bên phải cửa.',
    hint: 'スイッチ は ドア の みぎ に あります。',
    ja: 'スイッチはドアの右にあります。',
    kana: 'スイッチはドアのみぎにあります。',
    alt: [],
    exp: 'ドアの右 (bên phải của cửa).'
  },
  {
    o: 9,
    tag: 'Vị trí: 隣 / 近く',
    vi: 'Quán cà phê ở bên cạnh ngân hàng.',
    hint: 'きっさてん は ぎんこう の となり に あります。',
    ja: '喫茶店は銀行の隣にあります。',
    kana: 'きっさてんはぎんこうのとなりにあります。',
    alt: [],
    exp: '隣 (となり) là sát bên cạnh.'
  },
  {
    o: 10,
    tag: 'Vị trí: 間 (Ở giữa)',
    vi: 'Bưu điện ở giữa siêu thị và hiệu sách.',
    hint: 'ゆうびんきょく は スーパー と ほんや の あいだ に あります。',
    ja: '郵便局はスーパーと本屋の間にあります。',
    kana: 'ゆうびんきょくはスーパーとほんやのあいだにあります。',
    alt: [],
    exp: 'A と B の 間 (ở giữa A và B); hiệu sách ghép với 屋 -> 本屋.'
  },
  {
    o: 11,
    tag: 'Vị trí: 外 / うしろ',
    vi: 'Ở bên ngoài cửa sổ có cái cây to.',
    hint: 'まど の そと に おおきい き が あります。',
    ja: '窓の外に大きい木があります。',
    kana: 'まどのそとにおおきいきがあります。',
    alt: [],
    exp: 'Cây (木) là thực vật không tự di chuyển nên dùng あります.'
  },
  {
    o: 12,
    tag: 'N1 や N2 など',
    vi: 'Trong tủ lạnh có trứng, thịt, rau, v.v.',
    hint: 'れいぞうこ の なか に たまご や にく や やさい など が あります。',
    ja: '冷蔵庫の中に卵や肉や野菜などがあります。',
    kana: 'れいぞうこのなかにたまごやにくややさいなどがあります。',
    alt: ['冷蔵庫の中に卵や肉などがあります'],
    exp: 'や ... など dùng để liệt kê tiêu biểu một vài thứ (không hết tất cả).'
  },
  {
    o: 13,
    tag: 'Không có gì / Không có ai',
    vi: 'Trong hộp không có gì cả.',
    hint: 'はこ の なか に なにも ありません。',
    ja: '箱の中に何もありません。',
    kana: 'はこのなかになにもありません。',
    alt: [],
    exp: '何も + ありません = không có gì cả.'
  },
  {
    o: 14,
    tag: 'ATM / 近く',
    vi: 'Gần nhà ga có máy rút tiền ATM không? — Có, có ở tòa nhà kia.',
    hint: 'えき の ちかく に ATM が ありますか。はい、あの ビル に あります。',
    ja: '駅の近くにATMがありますか。はい、あのビルにあります。',
    kana: 'えきのちかくにATMがありますか。はい、あのビルにあります。',
    alt: [],
    exp: '駅の近く (gần nhà ga).'
  },
  {
    o: 15,
    tag: 'Cậu bé / Cô bé',
    vi: 'Cô con gái ở đằng sau người đàn ông kia.',
    hint: 'おんなの こ は あの おとこの ひと の うしろ に います。',
    ja: '女の子はあの男の人のうしろにいます。',
    kana: 'おんなのこはあのおとこのひとのうしろにいます。',
    alt: ['女の子はあの男の人の後ろにいます'],
    exp: 'うしろ (sau) là danh từ chỉ vị trí.'
  }
]);
