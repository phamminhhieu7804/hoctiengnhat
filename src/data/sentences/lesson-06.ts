import { buildLessonSentences } from './sentence-helper';

export const LESSON_06_SENTENCES = buildLessonSentences(6, [
  {
    o: 1,
    tag: 'N を Vます',
    vi: 'Hàng sáng tôi ăn bánh mì và trứng.',
    hint: 'まいあさ パン と たまご を たべます。',
    ja: '毎朝パンと卵を食べます。',
    kana: 'まいあさパンとたまごをたべます。',
    alt: ['毎朝パンとたまごを食べます'],
    exp: 'Trợ từ を đánh dấu tân ngữ trực tiếp chịu tác động của tha động từ.'
  },
  {
    o: 2,
    tag: 'N を Vます',
    vi: 'Buổi sáng tôi uống cà phê hoặc trà đen.',
    hint: 'あさ コーヒー を のみます。',
    ja: '朝コーヒーを飲みます。',
    kana: 'あさコーヒーをのみます。',
    alt: [],
    exp: '飲みます (uống) đi với trợ từ を.'
  },
  {
    o: 3,
    tag: 'Phủ định thói quen',
    vi: 'Tôi không hút thuốc lá.',
    hint: 'わたし は たばこ を すいません。',
    ja: '私はたばこを吸いません。',
    kana: 'わたしはたばこをすいません。',
    alt: ['たばこを吸いません', 'わたしはタバコを吸いません'],
    exp: '吸います phủ định là 吸いません.'
  },
  {
    o: 4,
    tag: 'なにを しますか',
    vi: 'Tối qua bạn đã làm gì? — Tôi đã xem phim.',
    hint: 'きのう の ばん なに を しましたか。えいが を みました。',
    ja: '昨日の晩何をしましたか。映画を見ました。',
    kana: 'きのうのばんなにをしましたか。えいがをみました。',
    alt: ['きのうの夜何をしましたか映画を見ました'],
    exp: '何 đọc là なに trước trợ từ を.'
  },
  {
    o: 5,
    tag: 'Địa điểm で V',
    vi: 'Tôi đã mua hoa quả ở siêu thị.',
    hint: 'スーパー で くだもの を かいました。',
    ja: 'スーパーで果物を買いました。',
    kana: 'スーパーでくだものをかいました。',
    alt: ['私はスーパーで果物を買いました'],
    exp: 'Trợ từ で đặt sau địa điểm nơi diễn ra hành động.'
  },
  {
    o: 6,
    tag: 'Địa điểm で V',
    vi: 'Tôi luôn ăn cơm trưa ở nhà ăn của công ty.',
    hint: 'いつも かいしゃ の しょくどう で ひるごはん を たべます。',
    ja: 'いつも会社の食堂で昼ごはんを食べます。',
    kana: 'いつもかいしゃのしょくどうでひるごはんをたべます。',
    alt: ['私はいつも会社の食堂で昼ごはんを食べます'],
    exp: 'いつも (luôn luôn) dùng với thì hiện tại.'
  },
  {
    o: 7,
    tag: 'ときどき',
    vi: 'Thỉnh thoảng tôi đọc báo ở thư viện.',
    hint: 'ときどき としょかん で しんぶん を よみます。',
    ja: 'ときどき図書館で新聞を読みます。',
    kana: 'ときどきとしょかんでしんぶんをよみます。',
    alt: ['時々図書館で新聞を読みます'],
    exp: 'Thỉnh thoảng: 時々 (ときどき).'
  },
  {
    o: 8,
    tag: '書きます / レポート',
    vi: 'Tôi viết báo cáo bằng tiếng Nhật.',
    hint: 'にほんご で レポート を かきます / レポート を 書きます。',
    ja: 'レポートを書きます。',
    kana: 'レポートをかきます。',
    alt: ['私はレポートを書きます'],
    exp: '書きます (viết) đi kèm tân ngữ với trợ từ を.'
  },
  {
    o: 9,
    tag: '写真を撮ります',
    vi: 'Tôi đã chụp ảnh ở vườn.',
    hint: 'にわ で しゃしん を とりました。',
    ja: '庭で写真を撮りました。',
    kana: 'にわでしゃしんをとりました。',
    alt: ['庭で写真をとりました'],
    exp: '写真をとります nghĩa là chụp ảnh.'
  },
  {
    o: 10,
    tag: '友達に会います',
    vi: 'Ngày mai tôi sẽ gặp bạn ở nhà ga.',
    hint: 'あした えき で ともだち に あいます。',
    ja: '明日駅で友達に会います。',
    kana: 'あしたえきでともだちにあいます。',
    alt: ['あした駅で友達に会います'],
    exp: 'Động từ 会います (gặp) luôn dùng trợ từ に trước đối tượng được gặp.'
  },
  {
    o: 11,
    tag: 'Vませんか (Rủ rê)',
    vi: 'Cùng uống bia nhé? — Hay quá, chúng ta cùng uống nào.',
    hint: 'いっしょに ビール を のみませんか。いいですね。のみましょう。',
    ja: '一緒にビールを飲みませんか。いいですね。飲みましょう。',
    kana: 'いっしょにビールをのみませんか。いいですね。のみましょう。',
    alt: ['いっしょにビールを飲みませんかいいですね飲みましょう'],
    exp: 'Vませんか để mời mọc lịch sự; đồng ý dùng いいですね hoặc Vましょう.'
  },
  {
    o: 12,
    tag: 'Vませんか (Rủ rê)',
    vi: 'Chủ nhật cùng ngắm hoa anh đào nhé?',
    hint: 'にちようび いっしょに おはなみ を しませんか。',
    ja: '日曜日一緒にお花見をしませんか。',
    kana: 'にちようびいっしょにおはなみをしませんか。',
    alt: ['日曜日いっしょにお花見しませんか'],
    exp: 'お花見をします nghĩa là đi ngắm hoa anh đào.'
  },
  {
    o: 13,
    tag: 'Vましょう (Đề nghị)',
    vi: 'Chúng ta cùng nghỉ một chút nào.',
    hint: 'ちょっと やすみましょう。',
    ja: 'ちょっと休みましょう。',
    kana: 'ちょっとやすみましょう。',
    alt: [],
    exp: 'Vましょう diễn đạt lời rủ/đề nghị tích cực cùng làm.'
  },
  {
    o: 14,
    tag: 'それから',
    vi: 'Tôi làm bài tập về nhà, sau đó chơi bóng đá.',
    hint: 'しゅくだい を します。それから、サッカー を します。',
    ja: '宿題をします。それから、サッカーをします。',
    kana: 'しゅくだいをします。それから、サッカーをします。',
    alt: ['宿題をしますそれからサッカーをします'],
    exp: 'それから (sau đó) nối hai câu chỉ hành động liên tiếp.'
  },
  {
    o: 15,
    tag: 'Đồ ăn & uống',
    vi: 'Hôm qua tôi đã ăn thịt và cá, rồi uống nước hoa quả.',
    hint: 'きのう にく と さかな を たべました。それから ジュース を のみました。',
    ja: '昨日肉と魚を食べました。それから、ジュースを飲みました。',
    kana: 'きのうにくとさかなをたべました。それから、ジュースをのみました。',
    alt: ['昨日肉と魚を食べましたそれからジュースを飲みました'],
    exp: 'Chuỗi hành động trong quá khứ dùng Vました ở cả hai câu.'
  }
]);
