import type { ReadingPassage } from '../../types/curriculum';

export const PLUS_ALPHA_L20_L22: readonly ReadingPassage[] = [
  {
    id: 'read-l20-pa',
    lessonId: 20,
    kind: 'plus-alpha',
    titleJa: 'クイズ 地図の 記号・日本の 地理',
    titleVi: 'Plus Alpha: Đố vui ký hiệu bản đồ & Địa lý Nhật Bản (Bài 20)',
    paragraphsJa: [
      '【クイズ 地図の 記号】地図を 見て います。いろいろな 記号が あります。1. 神社へ 行きたいです（①丸に〒 / ②卍 / ③鳥居）。2.「文」は 何ですか（①美術館 / ②学校 / ③図書館）。3. 温泉に 入りたいです（①♨ / ②煙突のような記号 / ③風車のような記号）。4. 地図に 多い 盾の中の「＋」は 何ですか（①市役所 / ②老人ホーム / ③病院）。5. 非常口に 似ている 走る 人の 記号は 何ですか（①緊急避難場所 / ②駅 / ③トイレ）。',
      '【クイズ 日本の 地理】1. 日本は 島国です。島が いくつ ありますか（①6,800ぐらい / ②3,000ぐらい / ③1,500ぐらい）。2. 日本の 海岸線は 29,751キロメートル あります。カナダと インドネシアと 日本で、どこが いちばん 海岸線が 長いですか。3. 日本は 山が 多いです。国土の 何% ぐらいですか（①50% / ②70% / ③90%）。4. 北海道と 九州と 四国と どこが いちばん 大きいですか。5. 富士山は 地図の b（本州の 中央付近、東京の 西南西）に あります。a は 中国地方、c は 東北地方です。'
    ],
    paragraphsKana: [
      '【クイズ ちずの きごう】ちずを みて います。いろいろな きごうが あります。1. じんじゃへ いきたいです（①まるに〒 / ②まんじ / ③とりい）。2.「ぶん」は なんですか（①びじゅつかん / ②がっこう / ③としょかん）。3. おんせんに はいりたいです（①おんせんマーク / ②えんとつのような きごう / ③ふうしゃのような きごう）。4. ちずに おおい たてのなかの「＋」は なんですか（①しやくしょ / ②ろうじんホーム / ③びょういん）。5. ひじょうぐちに にている はしる ひとの きごうは なんですか（①きんきゅうひなんばしょ / ②えき / ③トイレ）。',
      '【クイズ にほんの ちり】1. にほんは しまぐにです。しまが いくつ ありますか（①6,800ぐらい / ②3,000ぐらい / ③1,500ぐらい）。2. にほんの かいがんせんは 29,751キロメートル あります。カナダと インドネシアと にほんで、どこが いちばん かいがんせんが ながいですか。3. にほんは やまが おおいです。こくどの なんパーセント ぐらいですか（①50% / ②70% / ③90%）。4. ほっかいどうと きゅうしゅうと しこくと どこが いちばん おおきいですか。5. ふじさんは ちずの b（ほんしゅうの ちゅうおうふきん、とうきょうの せいなんせい）に あります。a は ちゅうごくちほう、c は とうほくちほうです。'
    ],
    glossary: [
      { termJa: '記号', kana: 'きごう', meaningVi: 'ký hiệu (trên bản đồ)' },
      { termJa: '神社', kana: 'じんじゃ', meaningVi: 'đền Thần đạo' },
      { termJa: '緊急避難場所', kana: 'きんきゅうひなんばしょ', meaningVi: 'nơi sơ tán khẩn cấp' },
      { termJa: '島国', kana: 'しまぐに', meaningVi: 'đất nước nhiều đảo (quốc đảo)' },
      { termJa: '海岸線', kana: 'かいがんせん', meaningVi: 'đường bờ biển' }
    ],
    summaryVi:
      'Hai bài đố vui trang 48-49 giới thiệu ký hiệu bản đồ Nhật Bản (đền, chùa, bưu điện, trường học, suối nước nóng, bệnh viện, nơi sơ tán khẩn cấp) và các kiến thức cơ bản về địa lý Nhật Bản (số lượng đảo theo giáo trình là khoảng 6.800, đường bờ biển 29.751 km, khoảng 70% là núi, Hokkaido lớn nhất trong 3 đảo được hỏi, vị trí núi Phú Sĩ ở điểm b).',
    questions: [
      {
        id: 'r20pa-q1',
        promptJa: '神社へ 行きたいです。どの 記号ですか。',
        promptVi: 'Bạn muốn đến đền Thần đạo (神社). Ký hiệu nào là đúng?',
        options: ['〒（郵便局の 記号）', '卍（お寺の 記号）', '鳥居（とりい）の 記号', '♨（おんせんの 記号）'],
        correctIndex: 2,
        explanationVi: 'Cổng torii (鳥居) là ký hiệu của đền Thần đạo (神社). Còn 〒 là bưu điện, 卍 là chùa (お寺), ♨ là suối nước nóng.'
      },
      {
        id: 'r20pa-q2',
        promptJa: '地図の「文」は 何の 記号ですか。',
        promptVi: 'Ký hiệu 「文」 trên bản đồ Nhật Bản chỉ nơi nào?',
        options: ['美術館', '学校', '図書館', '市役所'],
        correctIndex: 1,
        explanationVi: 'Trên bản đồ Nhật Bản, chữ 「文」 ký hiệu cho trường học (学校).'
      },
      {
        id: 'r20pa-q3',
        promptJa: '非常口に 似ていますが、ちょっと 違う 走る 人の 記号は 何ですか。',
        promptVi: 'Ký hiệu hình người đang chạy giống biển lối thoát hiểm là gì?',
        options: ['緊急避難場所', '駅', 'トイレ', '病院'],
        correctIndex: 0,
        explanationVi: 'Ký hiệu hình người đang chạy trên bản đồ là 緊急避難場所 (nơi sơ tán khẩn cấp khi xảy ra thiên tai).'
      },
      {
        id: 'r20pa-q4',
        promptJa: 'カナダと インドネシアと 日本と 韓国で、どこが いちばん 海岸線が 長いですか。',
        promptVi: 'Trong các nước sau, nước nào có đường bờ biển dài nhất?',
        options: ['カナダ', 'インドネシア', '日本', '韓国'],
        correctIndex: 0,
        explanationVi: 'Theo câu 2 trang 49, Canada có đường bờ biển dài nhất thế giới, dài hơn cả Indonesia và Nhật Bản (29.751 km).'
      },
      {
        id: 'r20pa-q5',
        promptJa: '北海道と 九州と 四国と 沖縄で、どこが いちばん 大きいですか。',
        promptVi: 'Giữa Hokkaido, Kyushu, Shikoku và Okinawa, đảo nào lớn nhất?',
        options: ['北海道', '九州', '四国', '沖縄'],
        correctIndex: 0,
        explanationVi: 'Trong 4 đảo này, 北海道 (Hokkaido) có diện tích lớn nhất (đứng thứ hai toàn Nhật Bản sau Honshu). Ghi chú thêm ở câu 1: số liệu trong sách cũ là khoảng 6.800 đảo.'
      }
    ]
  },
  {
    id: 'read-l21-pa',
    lessonId: 21,
    kind: 'plus-alpha',
    titleJa: '結婚!!??（結婚アンケート・結婚は 大変？）',
    titleVi: 'Plus Alpha: Hôn nhân ở Nhật qua khảo sát & thống kê (Bài 21)',
    paragraphsJa: [
      '【結婚アンケート】1. 結婚したいと 思いますか（①結婚したい / ②結婚したくない）。2. どうして そう 思いますか。①の 人：a. 好きな 人と いつも いっしょに いたいから / b. 自分の 家族を 持ちたいから / c. 一人の 生活は 寂しいから。②の 人：a. 独身の ほうが 自由だから / b. 生活が 大変だから / c. 会社で 働いて、うちの 仕事も しなければならないから。3. 結婚は 何歳ぐらいが いいと 思いますか。4. 結婚相手の 条件（性格・年齢・趣味・顔・学歴・仕事・お金）。5. 子どもが 欲しいですか。',
      '【結婚は 大変？】初めて 会ってから、結婚まで（2010年 調査）：どこで どうやって 会いましたか。「会社、仕事」29.3%、「友達・兄弟・姉妹の 紹介」29.7%、「学校」11.9%。何歳で 結婚しましたか。男の 人 29.8歳、女の 人 28.5歳。結婚まで 何年 かかりましたか。4.26年。',
      '【独身・結婚・離婚（1980年〜2010年）】結婚して いない 人の 割合（総務省統計局「平成22年国勢調査」）は、25〜29歳・30〜34歳・35〜49歳の どの 年代でも 男・女ともに 増えました（2010年の 25〜29歳は 男 約72%、女 約60%）。1年の 結婚は 2010年に 約70万組、離婚は 約25万組でした（厚生労働省「人口動態調査」2010年）。'
    ],
    paragraphsKana: [
      '【けっこんアンケート】1. けっこんしたいと おもいますか（①けっこんしたい / ②けっこんしたくない）。2. どうして そう おもいますか。①の ひと：a. すきな ひとと いつも いっしょに いたいから / b. じぶんの かぞくを もちたいから / c. ひとりの せいかつは さびしいから。②の ひと：a. どくしんの ほうが じゆうだから / b. せいかつが たいへんだから / c. かいしゃで はたらいて、うちの しごとも しなければならないから。3. けっこんは なんさいぐらいが いいと おもいますか。4. けっこんあいての じょうけん（せいかく・ねんれい・しゅみ・かお・がくれき・しごと・おかね）。5. こどもが ほしいですか。',
      '【けっこんは たいへん？】はじめて あってから、けっこんまで（2010ねん ちょうさ）：どこで どうやって あいましたか。「かいしゃ、しごと」29.3%、「ともだち・きょうだい・しまいの しょうかい」29.7%、「がっこう」11.9%。なんさいで けっこんしましたか。おとこの ひと 29.8さい、おんなの ひと 28.5さい。けっこんまで なんねん かかりましたか。4.26ねん。',
      '【どくしん・けっこん・りこん（1980ねん〜2010ねん）】けっこんして いない ひとの わりあい（そうむしょうとうけいきょく「へいせい22ねんこくせいちょうさ」）は、25〜29さい・30〜34さい・35〜49さいの どの ねんだいでも おとこ・おんなともに ふえました（2010ねんの 25〜29さいは おとこ やく72%、おんな やく60%）。1ねんの けっこんは 2010ねんに やく70まんくみ、りこんは やく25まんくみでした（こうせいろうどうしょう「じんこうどうたいちょうさ」2010ねん）。'
    ],
    glossary: [
      { termJa: '独身', kana: 'どくしん', meaningVi: 'độc thân' },
      { termJa: '紹介', kana: 'しょうかい', meaningVi: 'giới thiệu' },
      { termJa: '条件', kana: 'じょうけん', meaningVi: 'điều kiện, tiêu chuẩn' },
      { termJa: '性格', kana: 'せいかく', meaningVi: 'tính cách' },
      { termJa: '離婚', kana: 'りこん', meaningVi: 'ly hôn' }
    ],
    summaryVi:
      'Trang 52 là phiếu khảo sát ý kiến về hôn nhân (muốn kết hôn hay không, lý do, độ tuổi, tiêu chuẩn chọn bạn đời, mong muốn sinh con). Trang 53 tổng hợp thống kê Nhật Bản năm 2010: quen qua người quen giới thiệu chiếm 29,7%, nơi làm việc 29,3%, trường học 11,9%; tuổi kết hôn trung bình nam 29,8 và nữ 28,5; thời gian quen đến khi cưới 4,26 năm; tỷ lệ độc thân tăng mạnh ở cả nam lẫn nữ từ 1980 đến 2010.',
    questions: [
      {
        id: 'r21pa-q1',
        promptJa: '初めて 会ってから 結婚まで、いちばん 多い 出会い方は 何ですか。',
        promptVi: 'Theo khảo sát năm 2010, cách gặp gỡ dẫn đến hôn nhân chiếm tỷ lệ cao nhất là gì?',
        options: ['会社、仕事（29.3%）', '友達・兄弟・姉妹の 紹介（29.7%）', '学校（11.9%）', 'インターネットの 紹介'],
        correctIndex: 1,
        explanationVi: 'Tỷ lệ cao nhất là qua bạn bè, anh chị em giới thiệu (29,7%), nhỉnh hơn một chút so với nơi làm việc (29,3%) và trường học (11,9%).'
      },
      {
        id: 'r21pa-q2',
        promptJa: '2010年の 調査では、結婚した 年齢は 男の 人と 女の 人で 何歳ですか。',
        promptVi: 'Trong khảo sát năm 2010, tuổi kết hôn trung bình của nam và nữ là bao nhiêu?',
        options: ['男 28.5歳・女 29.8歳', '男 29.8歳・女 28.5歳', '男 27.0歳・女 25.5歳', '男 31.2歳・女 29.0歳'],
        correctIndex: 1,
        explanationVi: 'Mục 「何歳で 結婚しましたか」 ghi rõ 男の 人：29.8歳 và 女の 人：28.5歳.'
      },
      {
        id: 'r21pa-q3',
        promptJa: '初めて 会ってから 結婚まで、何年 かかりましたか。',
        promptVi: 'Từ lúc gặp lần đầu đến khi kết hôn trung bình mất bao nhiêu năm?',
        options: ['2.46年', '3.50年', '4.26年', '6.12年'],
        correctIndex: 2,
        explanationVi: 'Mục 「結婚まで 何年 かかりましたか」 ghi rõ con số 4.26年.'
      },
      {
        id: 'r21pa-q4',
        promptJa: '1980年から 2010年の グラフを 見て、結婚して いない 人の 割合は どう なりましたか。',
        promptVi: 'Nhìn biểu đồ 1980 đến 2010, tỷ lệ người chưa kết hôn thay đổi thế nào?',
        options: [
          '男も 女も 下がりました',
          '男は 上がりましたが、女は 下がりました',
          '男も 女も 上がりました',
          '1980年から 変わりませんでした'
        ],
        correctIndex: 2,
        explanationVi: 'Ở cả ba nhóm tuổi (25-29, 30-34, 35-49), đường biểu diễn của cả nam lẫn nữ đều đi lên rõ rệt từ 1980 đến 2010.'
      }
    ]
  },
  {
    id: 'read-l22-pa',
    lessonId: 22,
    kind: 'plus-alpha',
    titleJa: 'テレビ番組 / 東京スカイツリーと 法隆寺五重塔',
    titleVi: 'Plus Alpha: Lịch truyền hình & Tokyo Skytree với tháp 5 tầng Horyu-ji (Bài 22)',
    paragraphsJa: [
      '【テレビ番組（主な番組）】3 みんなテレビ：18:00 ニュース600 / 19:00 みんなニュース / 19:30 現代の視点 / 20:00 みんなスペシャル「世界遺産富士山の不思議」 / 21:00 今日の出来事 / 21:30 みんなの時間 / 22:00 現代の医療 / 23:00 スポーツハイライト。9 おはようテレビ：18:30 東京案内 スカイツリー / 19:00 親子で楽しむ温泉旅行 / 20:00 ドラマ「こんばんは」（終） / 21:00 川上彰のインタビュー / 22:00 スポーツアワー FIFAサッカー「日本代表対オランダ代表」。14 まいどテレビ：18:00 世界の山「キリマンジャロ」 / 19:00 ビックリ大変身 / 20:00 クイズでがってん「江戸の生活」 / 21:00 映画 宮崎駿スペシャル「千と千尋の神隠し」 / 22:54 歴史の道 / 23:00 ニューススタンド。',
      '【東京スカイツリーと 法隆寺五重塔】東京スカイツリーは 2012年に できました。今 世界で いちばん 高い 電波塔で、634メートルです。350メートルと 450メートルの 高さに ある 展望台から 東京の 町や 富士山を 見る ことが できます。',
      '奈良の 法隆寺は 世界で いちばん 古い 木の 建物で、五重塔（高さ 31.5メートル）は 地震や 風に とても 強いです。ですから、東京スカイツリーは 五重塔の 構造を 参考に 作りました。'
    ],
    paragraphsKana: [
      '【テレビばんぐみ（おもな ばんぐみ）】3 みんなテレビ：18:00 ニュース600 / 19:00 みんなニュース / 19:30 げんだいの してん / 20:00 みんなスペシャル「せかいいさん ふじさんの ふしぎ」 / 21:00 きょうの できごと / 21:30 みんなの じかん / 22:00 げんだいの いりょう / 23:00 スポーツハイライト。9 おはようテレビ：18:30 とうきょうあんない スカイツリー / 19:00 おやこで たのしむ おんせんりょこう / 20:00 ドラマ「こんばんは」（おわり） / 21:00 かわかみあきらの インタビュー / 22:00 スポーツアワー FIFAサッカー「にほんだいひょう たい オランダだいひょう」。14 まいどテレビ：18:00 せかいの やま「キリマンジャロ」 / 19:00 ビックリだいへんしん / 20:00 クイズでがってん「えどの せいかつ」 / 21:00 えいが みやざきはやおスペシャル「せんと ちひろの かみかくし」 / 22:54 れきしの みち / 23:00 ニューススタンド。',
      '【とうきょうスカイツリーと ほうりゅうじ ごじゅうのとう】とうきょうスカイツリーは 2012ねんに できました。いま せかいで いちばん たかい でんぱとうで、634メートルです。350メートルと 450メートルの たかさに ある てんぼうだいから とうきょうの まちや ふじさんを みる ことが できます。',
      'ならの ほうりゅうじは せかいで いちばん ふるい きの たてもので、ごじゅうのとう（たかさ 31.5メートル）は じしんや かぜに とても つよいです。ですから、とうきょうスカイツリーは ごじゅうのとうの こうぞうを さんこうに つくりました。'
    ],
    glossary: [
      { termJa: '番組', kana: 'ばんぐみ', meaningVi: 'chương trình (TV, radio)' },
      { termJa: '電波塔', kana: 'でんぱとう', meaningVi: 'tháp truyền sóng' },
      { termJa: '展望台', kana: 'てんぼうだい', meaningVi: 'đài quan sát' },
      { termJa: '五重塔', kana: 'ごじゅうのとう', meaningVi: 'tháp 5 tầng' },
      { termJa: '構造', kana: 'こうぞう', meaningVi: 'cấu trúc, kết cấu' },
      { termJa: '参考にします', kana: 'さんこうにします', meaningVi: 'tham khảo' }
    ],
    summaryVi:
      'Trang 56 cho lịch phát sóng TV của 3 kênh (3, 9, 14) từ 18:00 đến 23:00 kèm bài tập đặt lịch ghi hình cho anh Mel (bóng đá Nhật - Hà Lan) và chị An (chương trình đặc biệt về núi Phú Sĩ). Trang 57 giới thiệu Tokyo Skytree (hoàn thành 2012, cao 634 m, có đài quan sát ở 350 m và 450 m) đã tham khảo kết cấu chống động đất và gió của tháp 5 tầng chùa Horyu-ji (Nara, cao 31,5 m).',
    questions: [
      {
        id: 'r22pa-q1',
        promptJa: 'メルさんは 日本と オランダの サッカーを 見たいです。何時から 何チャンネルを 予約しますか。',
        promptVi: 'Anh Mel muốn xem trận bóng đá giữa Nhật và Hà Lan. Anh cần hẹn ghi hình từ mấy giờ, kênh nào?',
        options: ['20:00から 3チャンネル', '21:00から 14チャンネル', '22:00から 9チャンネル', '23:00から 3チャンネル'],
        correctIndex: 2,
        explanationVi: 'Trên kênh 9 (おはようテレビ) lúc 22:00 có chương trình FIFAサッカー「日本代表対オランダ代表」.'
      },
      {
        id: 'r22pa-q2',
        promptJa: 'アンさんは 富士山の 特別番組を 見たいです。何時から 何チャンネルを 予約しますか。',
        promptVi: 'Chị An muốn xem chương trình đặc biệt về núi Phú Sĩ. Chị cần hẹn ghi hình từ mấy giờ, kênh nào?',
        options: ['18:30から 9チャンネル', '20:00から 3チャンネル', '20:00から 14チャンネル', '21:00から 14チャンネル'],
        correctIndex: 1,
        explanationVi: 'Trên kênh 3 (みんなテレビ) lúc 20:00 có みんなスペシャル「世界遺産富士山の不思議」.'
      },
      {
        id: 'r22pa-q3',
        promptJa: '宮崎駿の 映画「千と千尋の神隠し」は 何時から 何チャンネルですか。',
        promptVi: 'Phim hoạt hình 「Sen to Chihiro no Kamikakushi」 chiếu lúc mấy giờ, trên kênh nào?',
        options: ['19:00（3チャンネル）', '20:00（9チャンネル）', '21:00（14チャンネル）', '22:00（9チャンネル）'],
        correctIndex: 2,
        explanationVi: 'Bảng lịch ghi phim của Miyazaki Hayao phát lúc 21:00 trên kênh 14 (まいどテレビ).'
      },
      {
        id: 'r22pa-q4',
        promptJa: '東京スカイツリーの 高さと 展望台の 高さは どれですか。',
        promptVi: 'Chiều cao của Tokyo Skytree và các đài quan sát là bao nhiêu?',
        options: [
          '高さ 31.5メートル / 展望台 20メートル',
          '高さ 634メートル / 展望台 350メートルと 450メートル',
          '高さ 450メートル / 展望台 350メートル',
          '高さ 634メートル / 展望台 300メートルと 500メートル'
        ],
        correctIndex: 1,
        explanationVi: 'Bài đọc ghi Tokyo Skytree cao 634 m, có hai đài quan sát ở độ cao 350 m và 450 m. Còn 31,5 m là chiều cao tháp 5 tầng Horyu-ji.'
      },
      {
        id: 'r22pa-q5',
        promptJa: '東京スカイツリーは どうして 五重塔の 構造を 参考に 作りましたか。',
        promptVi: 'Vì sao Tokyo Skytree tham khảo kết cấu của tháp 5 tầng chùa Horyu-ji?',
        options: [
          '世界で いちばん 安く 作れるからです',
          '地震や 風に とても 強いからです',
          '木の 建物が 好きだからです',
          '31.5メートルに したかったからです'
        ],
        correctIndex: 1,
        explanationVi: 'Bài viết nêu rõ tháp 5 tầng của chùa Horyu-ji rất vững chắc trước động đất và gió (地震や 風に とても 強い).'
      }
    ]
  }
];
