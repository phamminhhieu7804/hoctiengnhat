import type { ReadingPassage } from '../../types/curriculum';

export const PLUS_ALPHA_S1B: readonly ReadingPassage[] = [
  {
    id: 'read-l15-pa',
    lessonId: 15,
    kind: 'plus-alpha',
    titleJa: '日本の 高校生に 聞きました',
    titleVi: 'Khảo sát học sinh cấp 3 Nhật Bản (Plus Alpha 15)',
    paragraphsJa: [
      '1. 学校は 楽しいですか。 とても楽しい 53.7%、まあ楽しい 42.2%、あまり楽しくない 2.9%、全然楽しくない 1.1%、わかりません・無回答 0.2%。',
      '2. ふだん 学校の 外で 1日に どのくらい 勉強しますか。 ほとんど勉強しません 29.8%、30分ぐらい 17.6%、1時間ぐらい 22.6%、2時間ぐらい 17.8%、3時間ぐらい 7.9%、4時間ぐらい 2.5%、5時間以上 1.8%。',
      '3. 学校で どんな クラブに 入って いますか。 体育系に入って います 43.8%、文化系に入って います 25.9%、入って いません 29.4%、わかりません・無回答 0.9%。',
      '4. 将来 留学したいですか。 留学したい 12.4%、どちらかといえば留学したい 14.5%、どちらかといえば留学したくない 15.1%、留学したくない 56.7%、わかりません・無回答 1.3%。（NHK「中学生・高校生の生活と意識調査・2012」より）',
      '［日本の 学校制度］ 義務教育：小学校 6年（6歳〜）、中学校 3年（12歳〜）。 その後：高校 3年（15歳〜）や 高等専修学校 1年〜3年。 さらに 大学 4年・短期大学 2年・専門学校 1年〜4年、大学院（修士課程 2年・博士課程 3年）。'
    ],
    paragraphsKana: [
      '1. がっこうは たのしいですか。 とてもたのしい 53.7%、まあたのしい 42.2%、あまりたのしくない 2.9%、ぜんぜんたのしくない 1.1%、わかりません・むかいとう 0.2%。',
      '2. ふだん がっこうの そとで いちにちに どのくらい べんきょうしますか。 ほとんどべんきょうしません 29.8%、30ぷんぐらい 17.6%、1じかんぐらい 22.6%、2じかんぐらい 17.8%、3じかんぐらい 7.9%、4じかんぐらい 2.5%、5じかんいじょう 1.8%。',
      '3. がっこうで どんな クラブに はいって いますか。 たいいくけいに はいって います 43.8%、ぶんかけいに はいって います 25.9%、はいって いません 29.4%、わかりません・むかいとう 0.9%。',
      '4. しょうらい りゅうがくしたいですか。 りゅうがくしたい 12.4%、どちらかといえばりゅうがくしたい 14.5%、どちらかといえばりゅうがくしたくない 15.1%、りゅうがくしたくない 56.7%、わかりません・むかいとう 1.3%。（NHK「ちゅうがくせい・こうこうせいの せいかつと いしきちょうさ・2012」より）',
      '［にほんの がっこうせいど］ ぎむきょういく：しょうがっこう 6ねん（6さい〜）、ちゅうがっこう 3ねん（12さい〜）。 そのあと：こうこう 3ねん（15さい〜）や こうとうせんしゅうがっこう 1ねん〜3ねん。 さらに だいがく 4ねん・たんきだいがく 2ねん・せんもんがっこう 1ねん〜4ねん、だいがくいん（しゅうしかてい 2ねん・はくしかてい 3ねん）。'
    ],
    glossary: [
      { termJa: '高校生', kana: 'こうこうせい', meaningVi: 'học sinh cấp 3' },
      { termJa: '無回答', kana: 'むかいとう', meaningVi: 'không trả lời' },
      { termJa: '体育系', kana: 'たいいくけい', meaningVi: 'khối thể thao' },
      { termJa: '文化系', kana: 'ぶんかけい', meaningVi: 'khối văn hóa' },
      { termJa: '留学', kana: 'りゅうがく', meaningVi: 'du học' },
      { termJa: '義務教育', kana: 'ぎむきょういく', meaningVi: 'giáo dục bắt buộc' }
    ],
    summaryVi:
      'Kết quả 4 biểu đồ khảo sát học sinh cấp 3 Nhật Bản của NHK (2012) về niềm vui đi học, giờ tự học, câu lạc bộ và mong muốn du học, kèm sơ đồ hệ thống giáo dục Nhật Bản.',
    questions: [
      {
        id: 'r15-pa-q1',
        promptJa: '1番「高校生の 約30%は ふだん 学校の 外で 勉強しません」は 正しいですか。',
        promptVi: 'Câu 1 "Khoảng 30% học sinh cấp 3 bình thường không tự học ngoài giờ ở trường" đúng hay sai?',
        options: ['○（29.8%）', '×（17.6%）', '×（53.7%）', '×（1.8%）'],
        correctIndex: 0,
        explanationVi: 'Biểu đồ 2 ghi tỉ lệ ほとんど勉強しません là 29.8%, tức khoảng 30%, nên đáp án là ○.'
      },
      {
        id: 'r15-pa-q2',
        promptJa: '2番「高校生は 体育系クラブより 文化系クラブの ほうが 好きです」は 正しいですか。',
        promptVi: 'Câu 2 "Học sinh cấp 3 thích câu lạc bộ văn hóa hơn thể thao" đúng hay sai?',
        options: ['○（文化系が 43.8%）', '×（体育系 43.8% ＞ 文化系 25.9%）', '×（どちらも 29.4%）', '○（同じぐらい）'],
        correctIndex: 1,
        explanationVi: 'Theo biểu đồ 3, khối thể thao (体育系) chiếm 43.8%, cao hơn khối văn hóa (文化系) là 25.9%.'
      },
      {
        id: 'r15-pa-q3',
        promptJa: '3番：将来、留学したくない（「留学したくない」＋「どちらかといえば留学したくない」）高校生は 約何%ですか。',
        promptVi: 'Tổng tỉ lệ học sinh không muốn đi du học là khoảng bao nhiêu phần trăm?',
        options: ['約 12.4%', '約 26.9%', '約 56.7%', '約 71.8%'],
        correctIndex: 3,
        explanationVi: 'Cộng 56.7% và 15.1% được 71.8%. Do đó câu 3 trong sách nói khoảng 70% muốn ra nước ngoài học là sai (×).'
      },
      {
        id: 'r15-pa-q4',
        promptJa: 'ふだん 学校の 外で 1日に「1時間ぐらい」勉強する 高校生は 何%ですか。',
        promptVi: 'Bao nhiêu phần trăm học sinh tự học khoảng 1 giờ mỗi ngày ngoài trường?',
        options: ['17.6%', '17.8%', '22.6%', '29.8%'],
        correctIndex: 2,
        explanationVi: 'Ở biểu đồ 2, mức 1時間ぐらい chiếm 22.6%.'
      },
      {
        id: 'r15-pa-q5',
        promptJa: '日本の 義務教育（小学校＋中学校）は 合わせて 何年ですか。',
        promptVi: 'Giáo dục bắt buộc tại Nhật Bản (tiểu học và trung học cơ sở) tổng cộng mấy năm?',
        options: ['6年', '9年', '12年', '15年'],
        correctIndex: 1,
        explanationVi: 'Sơ đồ hệ thống trường học cho thấy tiểu học 6 năm và trung học cơ sở 3 năm tạo thành 9 năm giáo dục bắt buộc.'
      }
    ]
  },
  {
    id: 'read-l18-pa',
    lessonId: 18,
    kind: 'plus-alpha',
    titleJa: 'ここは どこですか',
    titleVi: 'Đây là đâu? (Plus Alpha 18)',
    paragraphsJa: [
      'A. ここに 入る まえに、 お金を 払わなければ なりません。 ここでは 遠い 国の いろいろな 人の 生活を 見る ことが できます。 でも、 隣の 人と 話さないで ください。 暗いですから、 寝ても いいですが、 静かに 寝て ください。',
      'B. ここでは 人が たくさん 待って います。 でも、 元気な 人は 少ないです。 ロビーで ケータイを 使っても いいですが、 部屋で 使っては いけません。 ここに 入る まえに、 お金を 払わなくても いいですが、 出る まえに、 払わなければ なりません。 時々 とても 高いです。',
      'C. ここに 入る まえに、 服を 脱いで ください。 温かくて、 気持ちが いいですが、 絶対に 寝ないで ください。 時々 泳ぐ ことが できます。',
      'D. ここでは 本を 読む ことや 寝る ことが できますが、 たばこを 吸う ことが できません。 大きい 声で 話しては いけません。 危ないですから、 窓から 手や 顔を 出さないで ください。 小さい 子どもは お金を 払わなくても いいです。',
      '☆ A〜Dは ①図書館 ②病院 ③電車 ④温泉 ⑤プール ⑥映画館 の どこですか。'
    ],
    paragraphsKana: [
      'A. ここに はいる まえに、 おかねを はらわなければ なりません。 ここでは とおい くにの いろいろな ひとの せいかつを みる ことが できます。 でも、 となりの ひとと はなさないで ください。 くらいですから、 ねても いいですが、 しずかに ねて ください。',
      'B. ここでは ひとが たくさん まって います。 でも、 げんきな ひとは すくないです。 ロビーで ケータイを つかっても いいですが、 へやで つかっては いけません。 ここに はいる まえに、 おかねを はらわなくても いいですが、 でる まえに、 はらわなければ なりません。 ときどき とても たかいです。',
      'C. ここに はいる まえに、 ふくを ぬいで ください。 あたたかくて、 きもちが いいですが、 ぜったいに ねないで ください。 ときどき およぐ ことが できます。',
      'D. ここでは ほんを よむ ことや ねる ことが できますが、 たばこを すう ことが できません。 おおきい こえで はなしては いけません。 あぶないですから、 まどから てや かおを ださないで ください。 ちいさい こどもは おかねを はらわなくても いいです。',
      '☆ A〜Dは ①としょかん ②びょういん ③でんしゃ ④おんせん ⑤プール ⑥えいがかん の どこですか。'
    ],
    glossary: [
      { termJa: '払う', kana: 'はらう', meaningVi: 'trả tiền' },
      { termJa: '生活', kana: 'せいかつ', meaningVi: 'đời sống, sinh hoạt' },
      { termJa: '脱ぐ', kana: 'ぬぐ', meaningVi: 'cởi (quần áo)' },
      { termJa: '気持ちがいい', kana: 'きもちがいい', meaningVi: 'thoải mái, dễ chịu' },
      { termJa: '温泉', kana: 'おんせん', meaningVi: 'suối nước nóng' },
      { termJa: '危ない', kana: 'あぶない', meaningVi: 'nguy hiểm' }
    ],
    summaryVi:
      'Bốn câu đố đoán địa điểm (rạp chiếu phim, bệnh viện, suối nước nóng, tàu điện) sử dụng các mẫu quy tắc 〜まえに, 〜なければなりません, 〜てもいいです, 〜てはいけません, 〜ないでください.',
    questions: [
      {
        id: 'r18-pa-q1',
        promptJa: 'A は どこですか。',
        promptVi: 'Đoạn A đang mô tả địa điểm nào?',
        options: ['① 図書館', '③ 電車', '⑤ プール', '⑥ 映画館'],
        correctIndex: 3,
        explanationVi: 'Phải trả tiền trước khi vào, không gian tối, xem được đời sống người ở xa và không nói chuyện với người bên cạnh là rạp chiếu phim (映画館).'
      },
      {
        id: 'r18-pa-q2',
        promptJa: 'B は どこですか。',
        promptVi: 'Đoạn B đang mô tả địa điểm nào?',
        options: ['② 病院', '④ 温泉', '⑤ プール', '⑥ 映画館'],
        correctIndex: 0,
        explanationVi: 'Có nhiều người chờ nhưng ít người khỏe mạnh, dùng điện thoại ở sảnh được nhưng cấm trong phòng, trả tiền trước khi ra là bệnh viện (病院).'
      },
      {
        id: 'r18-pa-q3',
        promptJa: 'C は どこですか。',
        promptVi: 'Đoạn C đang mô tả địa điểm nào?',
        options: ['① 図書館', '③ 電車', '④ 温泉', '⑤ プール'],
        correctIndex: 2,
        explanationVi: 'Phải cởi quần áo trước khi vào, ấm áp dễ chịu nhưng tuyệt đối không được ngủ là suối nước nóng (温泉).'
      },
      {
        id: 'r18-pa-q4',
        promptJa: 'D は どこですか。',
        promptVi: 'Đoạn D đang mô tả địa điểm nào?',
        options: ['① 図書館', '② 病院', '③ 電車', '⑥ 映画館'],
        correctIndex: 2,
        explanationVi: 'Có thể đọc sách hoặc ngủ, cấm hút thuốc, cấm nói to, không thò tay hay mặt ra ngoài cửa sổ vì nguy hiểm và trẻ nhỏ được miễn tiền là tàu điện (電車).'
      },
      {
        id: 'r18-pa-q5',
        promptJa: 'B で ケータイを 使っても いい ところは どこですか。',
        promptVi: 'Ở địa điểm B, được phép dùng điện thoại ở đâu?',
        options: ['部屋', 'ロビー', '窓の そば', 'どこでも いい'],
        correctIndex: 1,
        explanationVi: 'Đoạn B nêu rõ: ロビーで ケータイを 使っても いいですが、 部屋で 使っては いけません.'
      }
    ]
  }
];
