import type { ReadingPassage } from '../../types/curriculum';

export const PLUS_ALPHA_S1A: readonly ReadingPassage[] = [
  {
    id: 'read-l11-pa',
    lessonId: 11,
    kind: 'plus-alpha',
    titleJa: 'お祭りに 行きましょう',
    titleVi: 'Cùng đi lễ hội nhé (Plus Alpha 11)',
    paragraphsJa: [
      'いらっしゃい！ いらっしゃい！',
      'A. 金魚すくいを しませんか。 楽しいですよ。 1（例：回）100円です。 …… 上手！ 上手！ はい。 2（　）どうぞ。',
      'B. りんごあめは いかがですか。 おいしいですよ。 …2（　）ください。 はい、300円です。',
      'C. お面は いかがですか。 おかめ、ひょっとこ、キャラクターもの、いろいろ ありますよ。 1（　）500円！',
      'D. 暑いですね。 ジュースを 飲みましょう。 すみません。 みかんジュース、4（　）ください。',
      'E. あ、あそこに あひるが いますよ。 いち、に、さん、し、ご。 5（　）いますね。',
      'F. わあ、白い 馬が 2（　）います。 きれいですね。',
      '☆（　）に ①羽 ②枚 ③杯 ④匹 ⑤頭 ⑥回（例） ⑦本 を 入れて ください。'
    ],
    paragraphsKana: [
      'いらっしゃい！ いらっしゃい！',
      'A. きんぎょすくいを しませんか。 たのしいですよ。 1（れい：かい）100えんです。 …… じょうず！ じょうず！ はい。 2（　）どうぞ。',
      'B. りんごあめは いかがですか。 おいしいですよ。 …2（　）ください。 はい、300えんです。',
      'C. おめんは いかがですか。 おかめ、ひょっとこ、キャラクターもの、いろいろ ありますよ。 1（　）500えん！',
      'D. あついですね。 ジュースを のみましょう。 すみません。 みかんジュース、4（　）ください。',
      'E. あ、あそこに あひるが いますよ。 いち、に、さん、し、ご。 5（　）いますね。',
      'F. わあ、しろい うまが 2（　）います。 きれいですね。',
      '☆（　）に ①わ ②まい ③はい ④ひき ⑤とう ⑥かい（れい） ⑦ほん を いれて ください。'
    ],
    glossary: [
      { termJa: 'お祭り', kana: 'おまつり', meaningVi: 'lễ hội' },
      { termJa: '金魚すくい', kana: 'きんぎょすくい', meaningVi: 'trò vớt cá vàng' },
      { termJa: 'りんごあめ', kana: 'りんごあめ', meaningVi: 'kẹo táo bọc đường' },
      { termJa: 'お面', kana: 'おめん', meaningVi: 'mặt nạ' },
      { termJa: 'あひる', kana: 'あひる', meaningVi: 'con vịt' },
      { termJa: '馬', kana: 'うま', meaningVi: 'con ngựa' }
    ],
    summaryVi:
      'Luyện các lượng từ tiếng Nhật (回, 匹, 本, 枚, 杯, 羽, 頭) qua 6 tình huống ở gian hàng lễ hội: vớt cá vàng, mua kẹo táo, mặt nạ, nước cam, đếm vịt và ngắm ngựa trắng.',
    questions: [
      {
        id: 'r11-pa-q1',
        promptJa: 'A の（　）に 何が 入りますか。「2（　）どうぞ。」',
        promptVi: 'Điền lượng từ nào vào chỗ trống ở đoạn A (đếm cá vàng)?',
        options: ['羽（わ）', '匹（ひき）', '頭（とう）', '枚（まい）'],
        correctIndex: 1,
        explanationVi: 'Cá vàng (金魚) là động vật nhỏ nên đếm bằng 匹 (ひき); 2匹 đọc là にひき.'
      },
      {
        id: 'r11-pa-q2',
        promptJa: 'B の（　）に 何が 入りますか。「りんごあめ、2（　）ください。」',
        promptVi: 'Điền lượng từ nào vào chỗ trống ở đoạn B (kẹo táo cắm que)?',
        options: ['本（ほん）', '杯（はい）', '枚（まい）', '回（かい）'],
        correctIndex: 0,
        explanationVi: 'Kẹo táo xiên que là vật thon dài nên đếm bằng 本 (ほん); 2本 đọc là にほん.'
      },
      {
        id: 'r11-pa-q3',
        promptJa: 'C の（　）に 何が 入りますか。「お面は 1（　）500円！」',
        promptVi: 'Điền lượng từ nào vào chỗ trống ở đoạn C (mặt nạ)?',
        options: ['本（ほん）', '回（かい）', '枚（まい）', '羽（わ）'],
        correctIndex: 2,
        explanationVi: 'Mặt nạ (お面) là vật phẳng, mỏng nên đếm bằng 枚 (まい); 1枚 đọc là いちまい.'
      },
      {
        id: 'r11-pa-q4',
        promptJa: 'D の（　）に 何が 入りますか。「みかんジュース、4（　）ください。」',
        promptVi: 'Điền lượng từ nào vào chỗ trống ở đoạn D (ly nước cam)?',
        options: ['杯（はい）', '本（ほん）', '回（かい）', '枚（まい）'],
        correctIndex: 0,
        explanationVi: 'Đồ uống đựng trong cốc/ly đếm bằng 杯 (はい); 4杯 đọc là よんはい.'
      },
      {
        id: 'r11-pa-q5',
        promptJa: 'E と F の（　）に 入る 助数詞の 組み合わせは どれですか。',
        promptVi: 'Cặp lượng từ đúng cho E (vịt) và F (ngựa) là cặp nào?',
        options: ['E: 匹 / F: 羽', 'E: 羽 / F: 匹', 'E: 羽 / F: 頭', 'E: 頭 / F: 匹'],
        correctIndex: 2,
        explanationVi: 'Vịt (あひる) là loài chim nên đếm bằng 羽 (わ). Ngựa (馬) là động vật lớn nên đếm bằng 頭 (とう).'
      }
    ]
  },
  {
    id: 'read-l12-pa',
    lessonId: 12,
    kind: 'plus-alpha',
    titleJa: 'クイズ 世界と 日本',
    titleVi: 'Đố vui: Thế giới và Nhật Bản (Plus Alpha 12)',
    paragraphsJa: [
      '例 イタリアは イギリスより 大きいです。（○）　1. 世界の 山で エベレスト（チョモランマ）が いちばん 高いです。（○ ×）　2. 世界の 川で アマゾン川が いちばん 長いです。（○ ×）',
      '3. 世界で カナダが いちばん 大きいです。（○ ×）　4. アフリカは 南アメリカより 大きいです。（○ ×）　5. アジアと アフリカと ヨーロッパで アジアが いちばん 国が 多いです。（○ ×）',
      '6. 世界で インドが いちばん 人口が 多いです。（○ ×）　7. 太平洋は 大西洋より 大きいです。（○ ×）',
      '8. 大阪と 京都と どちらが 大学が 多いですか。（①大阪 ②京都）　9. 那覇と 札幌と どちらが 大阪から 近いですか。（①那覇 ②札幌）　10. 奈良と 京都と どちらが 古いですか。（①奈良 ②京都）',
      '11. 大阪と 横浜と どちらが 人口が 多いですか。（①大阪 ②横浜）　12. どこが いちばん 観光客が 多いですか。（①東京 ②京都 ③奈良）　13. どこの 桜が いちばん 早く 咲きますか。（①九州 ②四国 ③沖縄）',
      '［11〜13］あなたは 天才！　［4〜10］あなたは 普通の 人　［0〜3］あなたは 宇宙人？'
    ],
    paragraphsKana: [
      'れい イタリアは イギリスより おおきいです。（○）　1. せかいの やまで エベレスト（チョモランマ）が いちばん たかいです。（○ ×）　2. せかいの かわで アマゾンがわが いちばん ながいです。（○ ×）',
      '3. せかいで カナダが いちばん おおきいです。（○ ×）　4. アフリカは みなみアメリカより おおきいです。（○ ×）　5. アジアと アフリカと ヨーロッパで アジアが いちばん くにが おおいです。（○ ×）',
      '6. せかいで インドが いちばん じんこうが おおいです。（○ ×）　7. たいへいようは たいせいようより おおきいです。（○ ×）',
      '8. おおさかと きょうとと どちらが だいがくが おおいですか。（①おおさか ②きょうと）　9. なはと さっぽろと どちらが おおさかから ちかいですか。（①なは ②さっぽろ）　10. ならと きょうとと どちらが ふるいですか。（①なら ②きょうと）',
      '11. おおさかと よこはまと どちらが じんこうが おおいですか。（①おおさか ②よこはま）　12. どこが いちばん かんこうきゃくが おおいですか。（①とうきょう ②きょうと ③なら）　13. どこの さくらが いちばん はやく さきますか。（①きゅうしゅう ②しこく ③おきなわ）',
      '［11〜13］あなたは てんさい！　［4〜10］あなたは ふつうの ひと　［0〜3］あなたは うちゅうじん？'
    ],
    glossary: [
      { termJa: '世界', kana: 'せかい', meaningVi: 'thế giới' },
      { termJa: '人口', kana: 'じんこう', meaningVi: 'dân số' },
      { termJa: '太平洋', kana: 'たいへいよう', meaningVi: 'Thái Bình Dương' },
      { termJa: '観光客', kana: 'かんこうきゃく', meaningVi: 'khách du lịch' },
      { termJa: '桜', kana: 'さくら', meaningVi: 'hoa anh đào' },
      { termJa: '天才', kana: 'てんさい', meaningVi: 'thiên tài' }
    ],
    summaryVi:
      'Bài đố vui 13 câu về địa lý thế giới và Nhật Bản để luyện mẫu so sánh より và いちばん. Lưu ý cập nhật: Ấn Độ đã vượt Trung Quốc về dân số từ năm 2023 (câu 6 hiện là ○).',
    questions: [
      {
        id: 'r12-pa-q1',
        promptJa: '1番「世界の 山で エベレストが いちばん 高いです」は ○ ですか、× ですか。',
        promptVi: 'Câu 1 "Everest là ngọn núi cao nhất thế giới" đúng hay sai?',
        options: ['○（正しい）', '×（富士山が いちばん 高い）', '×（いちばん 低い）', 'クイズに ありません'],
        correctIndex: 0,
        explanationVi: 'Everest (Chomolungma) là đỉnh núi cao nhất thế giới, nên đáp án là ○.'
      },
      {
        id: 'r12-pa-q2',
        promptJa: '3番「世界で カナダが いちばん 大きいです」は ○ ですか、× ですか。',
        promptVi: 'Câu 3 "Canada là nước lớn nhất thế giới" đúng hay sai?',
        options: ['○（正しい）', '×（ロシアが いちばん 大きい）', '×（日本が いちばん 大きい）', '×（イタリアが いちばん 大きい）'],
        correctIndex: 1,
        explanationVi: 'Nga (ロシア) mới là quốc gia có diện tích lớn nhất thế giới; Canada đứng thứ hai.'
      },
      {
        id: 'r12-pa-q3',
        promptJa: '10番：奈良と 京都と どちらが 古いですか。',
        promptVi: 'Câu 10: Giữa Nara và Kyoto, nơi nào cổ hơn?',
        options: ['奈良', '京都', '同じぐらい', '東京'],
        correctIndex: 0,
        explanationVi: 'Cố đô Heijo-kyo ở Nara được lập năm 710, sớm hơn Heian-kyo ở Kyoto (năm 794).'
      },
      {
        id: 'r12-pa-q4',
        promptJa: '11番：大阪と 横浜と どちらが 人口が 多いですか。',
        promptVi: 'Câu 11: Giữa thành phố Osaka và Yokohama, nơi nào đông dân hơn?',
        options: ['大阪', '横浜', '同じぐらい', '奈良'],
        correctIndex: 1,
        explanationVi: 'Xét cấp thành phố, Yokohama có khoảng 3,7 triệu dân, đông hơn Osaka (khoảng 2,7 triệu).'
      },
      {
        id: 'r12-pa-q5',
        promptJa: '13番：九州・四国・沖縄で どこの 桜が いちばん 早く 咲きますか。',
        promptVi: 'Câu 13: Trong Kyushu, Shikoku và Okinawa, hoa anh đào nở sớm nhất ở đâu?',
        options: ['九州', '四国', '沖縄', '北海道'],
        correctIndex: 2,
        explanationVi: 'Okinawa nằm ở phía nam nhất và có khí hậu ấm áp nên hoa anh đào thường nở sớm nhất từ tháng 1 đến tháng 2.'
      }
    ]
  },
  {
    id: 'read-l14-pa',
    lessonId: 14,
    kind: 'plus-alpha',
    titleJa: 'みんなの 伝言板',
    titleVi: 'Bảng tin cộng đồng (Plus Alpha 14)',
    paragraphsJa: [
      'A. ベトナム語を 習いたいです。 一週間に 一回 夜 2時間ぐらい 教えて ください。 電話を 待って います。 山本 電話（988）0132',
      'B. うちの ねこを 見ませんでしたか。 3歳の 白い ねこです。 名前は ミーです。 2丁目 小野 951-4465',
      'C. いっしょに 生け花を しませんか。 月・木 10:00〜12:00 18:00〜20:00 ゆっくり 教えますから、 初めての 人も 大丈夫です。 見に 来て ください。 スーパーの うしろ ABCビル3階 ララ生け花教室 TEL 918-7855',
      'D. げんきな こいぬが 5ひき います。 しろいのが 3びきと くろいのが 2ひきです。 もらって ください。 たかはし でんわ 989-4431',
      'E. ベッドを あげます。 取りに 来て ください。 仕事は 夜 8時までですから、 9時ごろ 電話を かけて ください。 田中 988-2286',
      'F. いっしょに テニスを しませんか。 毎週 日曜日 十時から 三丁目 さくら公園で。 三丁目 テニスクラブ'
    ],
    paragraphsKana: [
      'A. ベトナムごを ならいたいです。 いっしゅうかんに いっかい よる 2じかんぐらい おしえて ください。 でんわを まって います。 やまもと でんわ（988）0132',
      'B. うちの ねこを みませんでしたか。 3さいの しろい ねこです。 なまえは ミーです。 2ちょうめ おの 951-4465',
      'C. いっしょに いけばなを しませんか。 げつ・もく 10:00〜12:00 18:00〜20:00 ゆっくり おしえますから、 はじめての ひとも だいじょうぶです。 みに きて ください。 スーパーの うしろ ABCビル3がい ららいけばなきょうしつ TEL 918-7855',
      'D. げんきな こいぬが 5ひき います。 しろいのが 3びきと くろいのが 2ひきです。 もらって ください。 たかはし でんわ 989-4431',
      'E. ベッドを あげます。 とりに きて ください。 しごとは よる 8じまでですから、 9じごろ でんわを かけて ください。 たなか 988-2286',
      'F. いっしょに テニスを しませんか。 まいしゅう にちようび じゅうじから さんちょうめ さくらこうえんで。 さんちょうめ テニスクラブ'
    ],
    glossary: [
      { termJa: '伝言板', kana: 'でんごんばん', meaningVi: 'bảng tin nhắn' },
      { termJa: '習う', kana: 'ならう', meaningVi: 'học (từ ai)' },
      { termJa: '生け花', kana: 'いけばな', meaningVi: 'nghệ thuật cắm hoa' },
      { termJa: 'こいぬ', kana: 'こいぬ', meaningVi: 'chó con' },
      { termJa: 'もらう', kana: 'もらう', meaningVi: 'nhận (làm quà/nuôi)' },
      { termJa: '公園', kana: 'こうえん', meaningVi: 'công viên' }
    ],
    summaryVi:
      'Sáu mẩu tin ngắn trên bảng tin cộng đồng (tìm gia sư tiếng Việt, tìm mèo lạc, lớp cắm hoa, cho chó con, cho giường, rủ chơi tennis) để luyện đọc tìm thông tin liên hệ và mẫu てください.',
    questions: [
      {
        id: 'r14-pa-q1',
        promptJa: '1番：ペットが 欲しいです。 だれに 電話を かけますか。',
        promptVi: 'Câu 1: Bạn muốn nuôi thú cưng. Bạn sẽ gọi cho ai?',
        options: ['山本さん（988-0132）', '小野さん（951-4465）', 'たかはしさん（989-4431）', '田中さん（988-2286）'],
        correctIndex: 2,
        explanationVi: 'Mẩu tin D của たかはし (989-4431) đăng cho tặng 5 chú chó con (3 trắng, 2 đen).'
      },
      {
        id: 'r14-pa-q2',
        promptJa: '2番：ベトナムの 留学生です。 アルバイトを したいです。 だれに 電話を かけますか。',
        promptVi: 'Câu 2: Bạn là du học sinh Việt Nam và muốn làm thêm. Bạn sẽ gọi cho ai?',
        options: ['山本さん（988-0132）', 'たかはしさん（989-4431）', '田中さん（988-2286）', 'ララ生け花教室（918-7855）'],
        correctIndex: 0,
        explanationVi: 'Mẩu tin A của 山本 (988-0132) đang tìm người dạy tiếng Việt mỗi tuần 1 lần, buổi tối khoảng 2 giờ.'
      },
      {
        id: 'r14-pa-q3',
        promptJa: '田中さんに 電話を かけるのは 何時ごろが いいですか。',
        promptVi: 'Nên gọi điện cho anh Tanaka vào khoảng mấy giờ?',
        options: ['朝 8時ごろ', '昼 12時ごろ', '夜 8時ごろ', '夜 9時ごろ'],
        correctIndex: 3,
        explanationVi: 'Tin E ghi rõ: công việc kéo dài đến 8 giờ tối nên hãy gọi khoảng 9 giờ tối (9時ごろ 電話を かけて ください).'
      },
      {
        id: 'r14-pa-q4',
        promptJa: 'ララ生け花教室は 何曜日と 何曜日に ありますか。',
        promptVi: 'Lớp cắm hoa Rara học vào những thứ nào?',
        options: ['月曜日と 木曜日', '火曜日と 金曜日', '土曜日と 日曜日', '月曜日と 水曜日'],
        correctIndex: 0,
        explanationVi: 'Tin C ghi lịch học 月・木 (thứ Hai và thứ Năm) với hai ca 10:00-12:00 và 18:00-20:00.'
      },
      {
        id: 'r14-pa-q5',
        promptJa: '小野さんが さがしている ねこは どんな ねこですか。',
        promptVi: 'Con mèo mà nhà Ono đang tìm như thế nào?',
        options: ['2歳の 黒い ねこ', '3歳の 白い ねこ（ミー）', '3歳の 黒い ねこ', '5匹の こいぬ'],
        correctIndex: 1,
        explanationVi: 'Tin B mô tả: 3歳の 白い ねこです。名前は ミーです (mèo trắng 3 tuổi tên Mii).'
      }
    ]
  }
];
