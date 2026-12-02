import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L11: readonly GrammarPoint[] = [
  {
    id: 'g11-1',
    pattern: 'Cách đếm đồ vật (ひとつ 〜 とお, いくつ)',
    meaningVi: 'Số đếm thuần Nhật 1–10 cho đồ vật chung',
    explanationVi:
      'Từ 1 đến 10 dùng hệ đếm thuần Nhật (ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお). Từ 11 trở lên dùng số đếm Hán-Nhật. Câu hỏi dùng いくつ.',
    examples: [
      {
        ja: 'りんごを 4つ 買いました。',
        kana: 'りんごを よっつ かいました。',
        vi: 'Tôi đã mua 4 quả táo.'
      },
      {
        ja: 'みかんは いくつ ありますか。― 12 あります。',
        kana: 'みかんは いくつ ありますか。― じゅうに あります。',
        vi: 'Có bao nhiêu quả quýt? — Có 12 quả.'
      }
    ]
  },
  {
    id: 'g11-2',
    pattern: 'Trợ số từ cơ bản (人・台・枚・回・時間・週間・か月・年)',
    meaningVi: 'Đơn vị đếm người, máy móc, vật mỏng, lần & thời lượng',
    explanationVi:
      '〜人 (người: ひとり, ふたり, さんにん...), 〜台 (xe, máy móc), 〜枚 (giấy, áo, tem, vé), 〜回 (số lần). Đếm khoảng thời gian: 〜時間 (tiếng), 〜週間 (tuần), 〜か月 (tháng), 〜年 (năm). Câu hỏi thêm 何 trước trợ số từ.',
    examples: [
      {
        ja: '家族は 何人ですか。― 4人です。',
        kana: 'かぞくは なんにんですか。― よにんです。',
        vi: 'Gia đình bạn có mấy người? — Có 4 người.'
      },
      {
        ja: '駅に 自転車が 3台 あります。',
        kana: 'えきに じてんしゃが さんだい あります。',
        vi: 'Ở nhà ga có 3 chiếc xe đạp.'
      }
    ]
  },
  {
    id: 'g11-3',
    pattern: 'Vị trí số lượng từ & Hỏi khoảng thời gian (どのくらい / 〜ぐらい)',
    meaningVi: 'Đặt số lượng từ trước động từ & Khoảng bao lâu',
    explanationVi:
      'Số lượng từ thường đứng ngay trước động từ và KHÔNG thêm trợ từ ở giữa. Dùng どのくらい để hỏi khoảng thời gian hoặc độ dài, và thêm 〜ぐらい sau số lượng để chỉ mức độ ước lượng "khoảng".',
    examples: [
      {
        ja: '80円の 切手を 5枚 買いました。',
        kana: 'はちじゅうえんの きってを ごまい かいました。',
        vi: 'Tôi đã mua 5 con tem 80 yên.'
      },
      {
        ja: '日本に どのくらい いますか。― 2年ぐらい います。',
        kana: 'にほんに どのくらい いますか。― にねんぐらい います。',
        vi: 'Bạn ở Nhật khoảng bao lâu? — Khoảng 2 năm.'
      }
    ]
  },
  {
    id: 'g11-4',
    pattern: '[Khoảng thời gian] に 〜回 V',
    meaningVi: 'Làm V bao nhiêu lần trong một khoảng thời gian',
    explanationVi:
      'Diễn tả tần suất lặp lại của hành động. Trợ từ に gắn sau danh từ chỉ chu kỳ thời gian (1 tuần, 1 tháng, 1 năm...).',
    examples: [
      {
        ja: '1か月に 2回 映画を 見ます。',
        kana: 'いっかげつに にかい えいがを みます。',
        vi: 'Một tháng tôi xem phim 2 lần.'
      }
    ]
  },
  {
    id: 'g11-5',
    pattern: 'Số lượng từ / Danh từ + だけ',
    meaningVi: 'Chỉ ... thôi',
    explanationVi:
      'Trợ từ だけ gắn sau số lượng từ hoặc danh từ để giới hạn phạm vi "chỉ có bấy nhiêu, không nhiều hơn".',
    examples: [
      {
        ja: '休みは 日曜日だけです。',
        kana: 'やすみは にちようびだけです。',
        vi: 'Ngày nghỉ chỉ có Chủ Nhật thôi.'
      },
      {
        ja: '会社に 外国人の 社員が 一人だけ います。',
        kana: 'かいしゃに がいこくじんの しゃいんが ひとりだけ います。',
        vi: 'Ở công ty chỉ có một nhân viên người nước ngoài.'
      }
    ]
  }
];

export const GRAMMAR_L12: readonly GrammarPoint[] = [
  {
    id: 'g12-1',
    pattern: 'Thời quá khứ của Danh từ & Tính từ な',
    meaningVi: '〜でした / 〜じゃ(では) ありませんでした',
    explanationVi:
      'Quá khứ khẳng định của danh từ và tính từ な là でした (bỏ な). Quá khứ phủ định là じゃ ありませんでした (hoặc では ありませんでした).',
    examples: [
      {
        ja: 'きのうは 雨でした。',
        kana: 'きのうは あめでした。',
        vi: 'Hôm qua trời mưa.'
      },
      {
        ja: 'おとといは 暇じゃ ありませんでした。',
        kana: 'おとといは ひまじゃ ありませんでした。',
        vi: 'Hôm kia tôi không rảnh.'
      }
    ]
  },
  {
    id: 'g12-2',
    pattern: 'Thời quá khứ của Tính từ い',
    meaningVi: '〜かったです / 〜くなかったです',
    explanationVi:
      'Quá khứ khẳng định: bỏ い + かったです. Quá khứ phủ định: bỏ い + くなかったです. Ngoại lệ いい đổi thành よかった (khẳng định) và よくなかった (phủ định).',
    examples: [
      {
        ja: '旅行は 楽しかったです。',
        kana: 'りょこうは たのしかったです。',
        vi: 'Chuyến du lịch rất vui.'
      },
      {
        ja: 'パーティーは あまり よくなかったです。',
        kana: 'ぱーてぃーは あまり よくなかったです。',
        vi: 'Bữa tiệc không được hay lắm.'
      }
    ]
  },
  {
    id: 'g12-3',
    pattern: 'N1 は N2 より A です',
    meaningVi: 'N1 thì A hơn N2 (So sánh hơn)',
    explanationVi:
      'So sánh tính chất giữa hai đối tượng N1 và N2, trong đó N1 mang mức độ tính từ A cao hơn N2.',
    examples: [
      {
        ja: 'この 車は あの 車より 大きいです。',
        kana: 'この くるまは あの くるまより おおきいです。',
        vi: 'Chiếc xe này to hơn chiếc xe kia.'
      }
    ]
  },
  {
    id: 'g12-4',
    pattern: 'N1 と N2 と どちらが A ですか',
    meaningVi: 'Giữa N1 và N2, cái nào A hơn?',
    explanationVi:
      'Dùng hỏi so sánh giữa hai đối tượng N1 và N2 (luôn dùng どちら kể cả cho đồ vật, người hay thời điểm). Câu trả lời chọn một vế dùng N1/N2 のほうが A です; nếu bằng nhau nói どちらも A です.',
    examples: [
      {
        ja: 'サッカーと 野球と どちらが おもしろいですか。― サッカーの ほうが おもしろいです。',
        kana: 'さっかーと やきゅうと どちらが おもしろいですか。― さっかーの ほうが おもしろいです。',
        vi: 'Giữa bóng đá và bóng chày, môn nào thú vị hơn? — Bóng đá thú vị hơn.'
      }
    ]
  },
  {
    id: 'g12-5',
    pattern: 'N1 [の中で] 何/どこ/だれ/いつ が いちばん A ですか',
    meaningVi: 'Trong nhóm N1, đối tượng nào A nhất? (So sánh nhất)',
    explanationVi:
      'N1 chỉ phạm vi tập hợp (gia đình, bốn mùa, đồ ăn Nhật...). Chọn nghi vấn từ phù hợp (何: vật, どこ: nơi, だれ: người, いつ: thời gian) kết hợp với いちばん (nhất).',
    examples: [
      {
        ja: 'スポーツの 中で 何が いちばん 好きですか。― テニスが いちばん 好きです。',
        kana: 'すぽーつの なかで なにが いちばん すきですか。― てにすが いちばん すきです。',
        vi: 'Trong các môn thể thao, bạn thích môn nào nhất? — Tôi thích quần vợt nhất.'
      }
    ]
  },
  {
    id: 'g12-6',
    pattern: 'Tính từ + の (Thay thế danh từ)',
    meaningVi: 'Cái (có tính chất A)',
    explanationVi:
      'Khi danh từ chỉ vật đã được nhắc ở câu trước, dùng の thay cho danh từ đứng ngay sau tính từ (Aい + の / Aな + な + の) để tránh lặp từ.',
    examples: [
      {
        ja: '新しい かばんが ほしいです。軽いのを 買いたいです。',
        kana: 'あたらしい かばんが ほしいです。かるいのを かいたいです。',
        vi: 'Tôi muốn một chiếc cặp mới. Tôi muốn mua cái nhẹ.'
      }
    ]
  }
];
