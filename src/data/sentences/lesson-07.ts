import { buildLessonSentences } from './sentence-helper';

export const LESSON_07_SENTENCES = buildLessonSentences(7, [
  {
    o: 1,
    tag: 'Công cụ で V',
    vi: 'Tôi ăn cơm bằng đũa.',
    hint: 'はし で ごはん を たべます。',
    ja: 'はしでごはんを食べます。',
    kana: 'はしでごはんをたべます。',
    alt: ['私ははしでごはんを食べます'],
    exp: 'Trợ từ で đặt sau danh từ chỉ công cụ, phương tiện thực hiện hành động.'
  },
  {
    o: 2,
    tag: 'Công cụ で V',
    vi: 'Tôi cắt giấy bằng kéo.',
    hint: 'はさみ で かみ を きります。',
    ja: 'はさみで紙を切ります。',
    kana: 'はさみでかみをきります。',
    alt: [],
    exp: '切ります (cắt) dùng công cụ với trợ từ で.'
  },
  {
    o: 3,
    tag: 'Công cụ で V',
    vi: 'Tôi viết báo cáo bằng máy tính cá nhân.',
    hint: 'パソコン で レポート を かきます。',
    ja: 'パソコンでレポートを書きます。',
    kana: 'パソコンでレポートをかきます。',
    alt: [],
    exp: 'パソコンで chỉ phương tiện soạn thảo báo cáo.'
  },
  {
    o: 4,
    tag: 'Ngôn ngữ で なんですか',
    vi: '"Cảm ơn" trong tiếng Nhật nói là gì?',
    hint: '「ありがとう」 は にほんご で なん ですか。',
    ja: '「ありがとう」は日本語で何ですか。',
    kana: 'ありがとうはにほんごでなんですか。',
    alt: ['ありがとうは日本語で何ですか'],
    exp: 'Ngôn ngữ + で + 何ですか dùng hỏi cách nói một từ/câu bằng ngôn ngữ khác.'
  },
  {
    o: 5,
    tag: 'Người に あげます',
    vi: 'Tôi đã tặng hoa cho mẹ.',
    hint: 'はは に はな を あげました。',
    ja: '母に花をあげました。',
    kana: 'ははにはなをあげました。',
    alt: ['私は母に花をあげました'],
    exp: 'あげます (cho/tặng) đi với người nhận + trợ từ に; nói về mẹ mình dùng 母.'
  },
  {
    o: 6,
    tag: 'Người に あげます',
    vi: 'Giáng sinh tôi tặng áo sơ mi cho bố.',
    hint: 'クリスマス に ちち に シャツ を あげます。',
    ja: 'クリスマスに父にシャツをあげます。',
    kana: 'クリスマスにちちにシャツをあげます。',
    alt: [],
    exp: 'クリスマスに (vào dịp Giáng sinh); bố mình dùng 父.'
  },
  {
    o: 7,
    tag: 'Người に もらいます',
    vi: 'Tôi đã nhận quà từ bạn bè.',
    hint: 'ともだち に プレゼント を もらいました。',
    ja: '友達にプレゼントをもらいました。',
    kana: 'ともだちにプレゼントをもらいました。',
    alt: ['友達からプレゼントをもらいました'],
    exp: 'もらいます (nhận) dùng に hoặc から sau người cho.'
  },
  {
    o: 8,
    tag: 'Người に 貸します',
    vi: 'Tôi cho anh Yamada mượn từ điển.',
    hint: 'やまださん に じしょ を かします。',
    ja: '山田さんに辞書を貸します。',
    kana: 'やまださんにじしょをかします。',
    alt: ['私は山田さんに辞書を貸します'],
    exp: '貸します là cho mượn (khác với 借ります là đi mượn).'
  },
  {
    o: 9,
    tag: 'Người に 借ります',
    vi: 'Tôi đã mượn tiền từ anh Sato.',
    hint: 'さとうさん に おかね を かりました。',
    ja: '佐藤さんにお金を借りました。',
    kana: 'さとうさんにおかねをかりました。',
    alt: ['佐藤さんからお金を借りました'],
    exp: '借ります (mượn/vay) dùng に hoặc から sau người cho mượn.'
  },
  {
    o: 10,
    tag: 'Người に 教えます',
    vi: 'Thầy giáo dạy tiếng Nhật cho tôi.',
    hint: 'せんせい は わたし に にほんご を おしえます。',
    ja: '先生は私に日本語を教えます。',
    kana: 'せんせいはわたしににほんごをおしえます。',
    alt: [],
    exp: '教えます (dạy) dùng に sau người học.'
  },
  {
    o: 11,
    tag: 'Người に 習います',
    vi: 'Tôi học tiếng Anh từ cô Tanaka.',
    hint: 'たなかさん に えいご を ならいます。',
    ja: '田中さんに英語を習います。',
    kana: 'たなかさんにえいごをならいます。',
    alt: ['田中さんから英語を習います'],
    exp: '習います (học/tập) dùng に hoặc から sau người dạy.'
  },
  {
    o: 12,
    tag: '送ります / メール',
    vi: 'Tôi gửi email cho công ty bằng điện thoại di động.',
    hint: 'ケータイ で かいしゃ に メール を おくります。',
    ja: 'ケータイで会社にメールを送ります。',
    kana: 'ケータイでかいしゃにメールをおくります。',
    alt: ['携帯で会社にメールを送ります'],
    exp: '送ります (gửi) dùng で cho công cụ và に cho nơi nhận.'
  },
  {
    o: 13,
    tag: '電話をかけます',
    vi: 'Tôi đã gọi điện thoại cho gia đình.',
    hint: 'かぞく に でんわ を かけました。',
    ja: '家族に電話をかけました。',
    kana: 'かぞくにでんわをかけました。',
    alt: [],
    exp: 'Gọi điện thoại là 電話をかけます, đối tượng nhận dùng に.'
  },
  {
    o: 14,
    tag: 'もう Vましたか',
    vi: 'Bạn đã gửi hành lý chưa? — Vâng, tôi gửi rồi.',
    hint: 'もう にもつ を おくりましたか。はい、もう おくりました。',
    ja: 'もう荷物を送りましたか。はい、もう送りました。',
    kana: 'もうにもつをおくりましたか。はい、もうおくりました。',
    alt: [],
    exp: 'もう Vましたか (Đã làm ... chưa?); trả lời khẳng định dùng はい、もう Vました.'
  },
  {
    o: 15,
    tag: 'まだです',
    vi: 'Bạn đã làm bài tập về nhà chưa? — Chưa, bây giờ tôi mới làm.',
    hint: 'もう しゅくだい を しましたか。いいえ、まだです。これから します。',
    ja: 'もう宿題をしましたか。いいえ、まだです。これからします。',
    kana: 'もうしゅくだいをしましたか。いいえ、まだです。これからします。',
    alt: ['もう宿題をしましたかいいえまだです'],
    exp: 'Trả lời chưa làm xong dùng いいえ、まだです (không dùng いいえ、しませんでした).'
  }
]);
