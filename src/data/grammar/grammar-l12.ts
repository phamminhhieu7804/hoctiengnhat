import type { GrammarPoint } from '../../types/curriculum';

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
      },
      {
        ja: '奈良は とても 静かでした。',
        kana: 'ならは とても しずかでした。',
        vi: 'Nara đã rất yên tĩnh.'
      }
    ],
    drill: {
      promptJa: '先週の 日曜日は あまり 暇（　）。',
      promptVi: 'Chủ Nhật tuần trước tôi không rảnh lắm.',
      options: ['じゃありません', 'じゃありませんでした', 'くなかったです', 'でした'],
      correctIndex: 1,
      hintVi: '暇 là tính từ đuôi な nên quá khứ phủ định là 暇じゃ ありませんでした.'
    }
  },
  {
    id: 'g12-2',
    pattern: 'Thời quá khứ của Tính từ い',
    meaningVi: '〜かったです / 〜くなかったです',
    explanationVi:
      '• Quá khứ khẳng định: Bỏ い cuối ở tính từ rồi cộng かったです (VD: 忙しい → 忙しかったです).\n• Quá khứ phủ định: Bỏ い cuối rồi cộng くなかったです (VD: 難しい → 難しくなかったです).\n• Ngoại lệ いい (tốt): Đổi từ gốc よい thành よかった (quá khứ +) và よくなかった (quá khứ -).',
    examples: [
      {
        ja: '旅行は 楽しかったです。',
        kana: 'りょこうは たのしかったです。',
        vi: 'Chuyến du lịch rất vui.'
      },
      {
        ja: 'パーティーは あまり よくなかったです。（いい → よくなかった）',
        kana: 'ぱーてぃーは あまり よくなかったです。',
        vi: 'Bữa tiệc không được hay lắm.'
      },
      {
        ja: '試験は 全然 難しくなかったです。',
        kana: 'しけんは ぜんぜん むずかしくなかったです。',
        vi: 'Bài thi hoàn toàn không khó.'
      }
    ],
    drill: {
      promptJa: 'きのうの 天気は どうでしたか。― とても （　）。',
      promptVi: 'Thời tiết hôm qua thế nào? — Đã rất đẹp (tốt).',
      options: ['いいでした', 'よかったです', 'いくないでした', 'よかったでした'],
      correctIndex: 1,
      hintVi: 'Quá khứ của いい là よかったです (không bao giờ thêm でした sau かった!).'
    }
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
      },
      {
        ja: '新幹線は 飛行機より 便利です。',
        kana: 'しんかんせんは ひこうきより べんりです。',
        vi: 'Tàu Shinkansen tiện lợi hơn máy bay.'
      },
      {
        ja: '北海道は 九州より 寒いです。',
        kana: 'ほっかいどうは きゅうしゅうより さむいです。',
        vi: 'Hokkaido lạnh hơn Kyushu.'
      }
    ],
    drill: {
      promptJa: '東京は わたしの 国（　） 人が 多いです。',
      promptVi: 'Tokyo đông người hơn nước tôi.',
      options: ['ほど', 'より', 'から', 'と'],
      correctIndex: 1,
      hintVi: 'So sánh hơn giữa hai đối tượng dùng trợ từ より sau đối tượng bị so.'
    }
  },
  {
    id: 'g12-4',
    pattern: 'N1 と N2 と どちらが A ですか',
    meaningVi: 'Giữa N1 và N2, cái nào A hơn?',
    explanationVi:
      'Hỏi so sánh giữa 2 đối tượng (luôn dùng どちら kể cả cho đồ vật, người hay thời điểm). Câu trả lời chọn một vế dùng N1/N2 のほうが A です; nếu bằng nhau nói どちらも A です.',
    examples: [
      {
        ja: 'サッカーと 野球と どちらが おもしろいですか。― サッカーの ほうが おもしろいです。',
        kana: 'さっかーと やきゅうと どちらが おもしろいですか。― さっかーの ほうが おもしろいです。',
        vi: 'Giữa bóng đá và bóng chày, môn nào thú vị hơn? — Bóng đá thú vị hơn.'
      },
      {
        ja: 'コーヒーと 紅茶と どちらが 好きですか。― どちらも 好きです。',
        kana: 'こーひーと こうちゃと どちらが すきですか。― どちらも すきです。',
        vi: 'Giữa cà phê và hồng trà bạn thích cái nào hơn? — Cả hai tôi đều thích.'
      },
      {
        ja: '夏と 冬と どちらが 好きですか。― 冬の ほうが 好きです。',
        kana: 'なつと ふゆと どちらが すきですか。― ふゆの ほうが すきです。',
        vi: 'Giữa mùa hè và mùa đông bạn thích mùa nào hơn? — Tôi thích mùa đông hơn.'
      }
    ],
    drill: {
      promptJa: '飛行機と 新幹線と （　）が 速いですか。― 飛行機の ほうが 速いです。',
      promptVi: 'Giữa máy bay và tàu Shinkansen, cái nào nhanh hơn?',
      options: ['どれ', 'どちら', 'なに', 'どこ'],
      correctIndex: 1,
      hintVi: 'Hỏi lựa chọn so sánh giữa 2 đối tượng (A と B と) luôn phải dùng どちら.'
    }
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
      },
      {
        ja: '1年で いつが いちばん 寒いですか。― 2月が いちばん 寒いです。',
        kana: 'いちねんで いつが いちばん さむいですか。― にがつが いちばん さむいです。',
        vi: 'Trong một năm, khi nào lạnh nhất? — Tháng 2 lạnh nhất.'
      },
      {
        ja: '家族で だれが いちばん 背が 高いですか。― 父が いちばん 高いです。',
        kana: 'かぞくで だれが いちばん せが たかいですか。― ちちが いちばん たかいです。',
        vi: 'Trong gia đình ai cao nhất? — Bố tôi cao nhất.'
      }
    ],
    drill: {
      promptJa: '日本の 都市（とし）の 中で （　）が いちばん きれいですか。― 京都です。',
      promptVi: 'Trong các thành phố của Nhật, nơi nào đẹp nhất? — Kyoto.',
      options: ['いつ', 'だれ', 'どこ', 'どちら'],
      correctIndex: 2,
      hintVi: 'So sánh nhất hỏi địa điểm/thành phố (từ 3 nơi trở lên) dùng どこ.'
    }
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
      },
      {
        ja: 'どの 傘ですか。― あの 赤いの（かさ）です。',
        kana: 'どの かさですか。― あの あかいのです。',
        vi: 'Chiếc ô nào vậy? — Là chiếc màu đỏ kia.'
      },
      {
        ja: '静かな 部屋が いいです。きれいなのが 好きです。',
        kana: 'しずかな へやが いいです。きれいなのが すきです。',
        vi: 'Phòng yên tĩnh thì tốt. Tôi thích phòng sạch đẹp.'
      }
    ],
    drill: {
      promptJa: '大きい りんごより （　）を 買いたいです。',
      promptVi: 'Tôi muốn mua quả ngọt hơn là quả to.',
      options: ['甘いくの', '甘いの', '甘いこと', '甘いです'],
      correctIndex: 1,
      hintVi: 'Tính từ い gắn trực tiếp với の thay cho danh từ (甘い + のを).'
    }
  }
];
