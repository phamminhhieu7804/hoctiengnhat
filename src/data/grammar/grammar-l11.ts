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
        ja: 'りんごを 4つ（よっつ） 買いました。',
        kana: 'りんごを よっつ かいました。',
        vi: 'Tôi đã mua 4 quả táo.'
      },
      {
        ja: 'みかんは いくつ ありますか。― 12（じゅうに） あります。',
        kana: 'みかんは いくつ ありますか。― じゅうに あります。',
        vi: 'Có bao nhiêu quả quýt? — Có 12 quả.'
      },
      {
        ja: 'サンドイッチを 2つ（ふたつ） ください。',
        kana: 'さんどいっちを ふたつ ください。',
        vi: 'Cho tôi 2 cái bánh mì kẹp.'
      }
    ],
    drill: {
      promptJa: '卵を 6個 買いました。Trong hệ đếm thuần Nhật 「6 cái」 đọc là:',
      promptVi: 'Phân biệt cách đọc nhóm đếm thuần Nhật 1–10.',
      options: ['ろくつ', 'むっつ', 'やっつ', 'よっつ'],
      correctIndex: 1,
      hintVi: 'Số đếm thuần Nhật của 6 là むっつ (8 là やっつ, 4 là よっつ).'
    }
  },
  {
    id: 'g11-2',
    pattern: 'Trợ số từ cơ bản (人・台・枚・回・時間・週間・か月・年)',
    meaningVi: 'Đơn vị đếm người, máy móc, vật mỏng, lần & thời lượng',
    explanationVi:
      '〜人 (người: ひとり, ふたり, さんにん...), 〜台 (xe, máy móc), 〜枚 (giấy, áo, tem, vé), 〜回 (số lần). Thời lượng: 〜時間 (tiếng), 〜週間 (tuần), 〜か月 (tháng), 〜年 (năm). Câu hỏi thêm 何 trước trợ số từ.',
    examples: [
      {
        ja: '家族は 何人ですか。― 4人（よにん）です。',
        kana: 'かぞくは なんにんですか。― よにんです。',
        vi: 'Gia đình bạn có mấy người? — Có 4 người.'
      },
      {
        ja: '駅に 自転車が 3台 あります。',
        kana: 'えきに じてんしゃが さんだい あります。',
        vi: 'Ở nhà ga có 3 chiếc xe đạp.'
      },
      {
        ja: '白い シャツを 2枚 買いました。',
        kana: 'しろい しゃつを にまい かいました。',
        vi: 'Tôi đã mua 2 chiếc áo sơ mi trắng.'
      }
    ],
    drill: {
      promptJa: 'Cách đọc đúng của 「1人」「2人」「4人」 là:',
      promptVi: 'Thuộc 3 ngoại lệ quan trọng nhất khi đếm người.',
      options: [
        'いちにん / ににん / しにん',
        'ひとり / ふたり / よにん',
        'ひとり / ふたり / しにん',
        'ひとつ / ふたつ / よっつ'
      ],
      correctIndex: 1,
      hintVi: '1 người = ひとり, 2 người = ふたり, 4 người = よにん.'
    }
  },
  {
    id: 'g11-3',
    pattern: 'Vị trí số lượng từ & Hỏi khoảng thời gian (どのくらい / 〜ぐらい)',
    meaningVi: 'Đặt số lượng từ trước động từ & Khoảng bao lâu',
    explanationVi:
      'Số lượng từ thường đứng ngay trước động từ và KHÔNG thêm trợ từ ở giữa. Dùng どのくらい để hỏi khoảng thời gian hoặc độ dài, và thêm 〜ぐらい sau số lượng để chỉ ước lượng "khoảng".',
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
      },
      {
        ja: '大阪から 東京まで 新幹線で どのくらい かかりますか。― 2時間半ぐらいです。',
        kana: 'おおさかから とうきょうまで しんかんせんで どのくらい かかりますか。',
        vi: 'Từ Osaka đến Tokyo đi Shinkansen mất bao lâu? — Khoảng 2 tiếng rưỡi.'
      }
    ],
    drill: {
      promptJa: 'Chọn câu đặt vị trí SỐ LƯỢNG TỪ đúng chuẩn:',
      promptVi: 'Lưu ý không chèn trợ từ giữa số lượng từ và động từ.',
      options: [
        'はがきを 3枚を 買いました。',
        'はがきを 3枚 買いました。',
        '3枚の はがきを 買いますか。',
        'はがき 3枚で 買いました。'
      ],
      correctIndex: 1,
      hintVi: 'Số lượng từ (3枚) đứng trực tiếp trước động từ, không gắn thêm trợ từ を.'
    }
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
      },
      {
        ja: '1週間に 3回 日本語を 勉強します。',
        kana: 'いっしゅうかんに さんかい にほんごを べんきょうします。',
        vi: 'Một tuần tôi học tiếng Nhật 3 lần.'
      },
      {
        ja: '1年に 1回 国へ 帰ります。',
        kana: 'いちねんに いっかい くにへ かえります。',
        vi: 'Một năm tôi về nước 1 lần.'
      }
    ],
    drill: {
      promptJa: '1週間（　） 2回 テニスを します。',
      promptVi: 'Một tuần tôi chơi quần vợt 2 lần.',
      options: ['で', 'を', 'に', 'へ'],
      correctIndex: 2,
      hintVi: 'Tần suất "bao nhiêu lần trong một khoảng thời gian" luôn dùng trợ từ に.'
    }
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
      },
      {
        ja: '昼休みは 45分だけ あります。',
        kana: 'ひるやすみは よんじゅうごふんだけ あります。',
        vi: 'Giờ nghỉ trưa chỉ có 45 phút thôi.'
      }
    ],
    drill: {
      promptJa: 'きのう 2時間（　） 寝ましたから、眠いです。',
      promptVi: 'Hôm qua tôi chỉ ngủ có 2 tiếng nên buồn ngủ.',
      options: ['くらい', 'だけ', 'ごろ', 'まで'],
      correctIndex: 1,
      hintVi: 'Nhấn mạnh giới hạn ít ỏi "chỉ ... thôi" dùng だけ.'
    }
  }
];
