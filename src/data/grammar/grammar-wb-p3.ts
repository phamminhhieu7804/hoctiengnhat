import type { GrammarWbTuple } from './grammar-wb-helper';

export const GRAMMAR_WB_P3: readonly GrammarWbTuple[] = [
  [
    7,
    'particle',
    '日本語（　） レポート（　） 書きますか、英語（　） 書きますか。',
    'Viết báo cáo bằng tiếng Nhật hay viết bằng tiếng Anh?',
    ['で / を / で', 'に / を / に', 'で / が / で', 'を / で / で'],
    0,
    'Ngôn ngữ/công cụ dùng để viết hoặc nói dùng trợ từ で.'
  ],
  [
    7,
    'particle',
    'わたしは 誕生日（　） 友達（　） プレゼント（　） もらいました。',
    'Vào ngày sinh nhật tôi nhận quà từ bạn.',
    ['に / に / を', 'で / に / を', 'に / を / が', 'に / で / を'],
    0,
    'Mốc ngày dùng に; nhận TỪ ai dùng 人に (hoặc から) もらいます.'
  ],
  [
    7,
    'particle',
    '「ありがとう」 （　） 英語（　） 何ですか。',
    '"Arigatou" trong tiếng Anh là gì?',
    ['は / で', 'が / で', 'は / に', 'を / で'],
    0,
    'Mẫu chuẩn SGK: ～は [Ngôn ngữ]で 何ですか.'
  ],
  [
    7,
    'conjugation',
    '山田さんは タワポンさんに 日本語を 教えました。→ Đổi chủ ngữ sang タワポンさんは:',
    'Viết lại câu giữ nguyên nghĩa với 習います/もらいます:',
    [
      'タワポンさんは 山田さんに 日本語を 習いました。',
      'タワポンさんは 山田さんに 日本語を 教えました。',
      'タワポンさんは 山田さんを 日本語に 習いました。',
      'タワポンさんは 山田さんに 日本語を あげました。'
    ],
    0,
    'Người nhận kiến thức làm chủ ngữ → dùng 習いました với 山田さんに.'
  ],
  [
    7,
    'conjugation',
    'ミラーさんは ワンさんに お金を 借りました。→ Đổi chủ ngữ sang ワンさんは:',
    'Viết lại câu với động từ đối ứng 貸します:',
    [
      'ワンさんは ミラーさんに お金を 貸しました。',
      'ワンさんは ミラーさんに お金を 借りました。',
      'ワンさんは ミラーさんにお金を あげました。',
      'ワンさんは ミラーさんを お金を 貸しました。'
    ],
    0,
    'Miller mượn của Wan = Wan cho Miller mượn (貸しました).'
  ],
  [
    7,
    'qa',
    'イーさんは ［　］ で ごはんを 食べますか。―はしと スプーンで 食べます。',
    'Điền từ hỏi phương tiện ăn:',
    ['何', 'だれ', 'どこ', 'いつ'],
    0,
    'Hỏi bằng dụng cụ gì dùng 何で (なんで).'
  ],
  [
    7,
    'qa',
    'もう 荷物を 送りましたか。―いいえ、（　）。',
    'Trả lời dạng phủ định của もう ～ましたか:',
    ['まだです', 'もう 送りませんでした', 'いいえ、送りました', 'まだ 送りません'],
    0,
    'Chưa làm dùng 「いいえ、まだです」 (không dùng ませんでした).'
  ],
  [
    7,
    'qa',
    'もう 年賀状を 書きましたか。―はい、（　）。',
    'Hoàn thành câu khẳng định đã làm rồi:',
    ['もう 書きました', 'まだです', 'もう 書きます', '書きませんでした'],
    0,
    'Khẳng định đã xong với もう dùng động từ chia quá khứ: もう 書きました.'
  ],
  [
    8,
    'conjugation',
    '<ケータイ・新しい> を 買いました。',
    'Nối tính từ với danh từ đứng sau:',
    [
      '新しい ケータイを 買いました。',
      '新しいな ケータイを 買いました。',
      '新しく ケータイを 買いました。',
      '新しの ケータイを 買いました。'
    ],
    0,
    'Tính từ đuôi い giữ nguyên い trước danh từ: 新しい ケータイ.'
  ],
  [
    8,
    'conjugation',
    '<レストラン・静か> で 昼ごはんを 食べました。',
    'Nối tính từ đuôi な với danh từ đứng sau:',
    ['静かな レストランで', '静か レストランで', '静かの レストランで', '静かい レストランで'],
    0,
    'Tính từ đuôi な phải thêm な trước danh từ: 静かな レストラン.'
  ],
  [
    8,
    'qa',
    '日本の 地下鉄は 便利ですか。―はい、とても （　）。',
    'Hoàn thành câu trả lời khẳng định:',
    ['便利です', '便利なです', '便利いです', '便利じゃ ありません'],
    0,
    'Tính từ な khi kết câu giữ nguyên + です: とても 便利です.'
  ],
  [
    8,
    'qa',
    'シャンハイは 寒いですか。―いいえ、あまり （　）。',
    'Hoàn thành câu trả lời phủ định với あまり:',
    ['寒くないです', '寒いです', '寒くありませんでした', '寒くじゃ ありません'],
    0,
    'Phủ định tính từ đuôi い bỏ い → くないです; đi cùng あまり.'
  ],
  [
    8,
    'conjugation',
    'この レストランは （小さい・有名）',
    'Nối hai tính từ trái chiều bằng ～が、～:',
    [
      '小さいですが、有名です。',
      '小さくて、有名です。',
      '小さいです。そして、有名です。',
      '小さいですが、有名じゃありません。'
    ],
    0,
    'Nhỏ nhưng nổi tiếng (hai vế trái chiều) → ～ですが、～.'
  ],
  [
    8,
    'conjugation',
    '日本の 勉強は （難しい・おもしろい）',
    'Nối hai tính từ (khó nhưng thú vị):',
    [
      '難しいですが、おもしろいです。',
      '難しくて、おもしろいです。',
      '難しいです。そして、おもしろいです。',
      '難しいじゃありません。'
    ],
    0,
    'Hai nhận xét tương phản → dùng ～が.'
  ],
  [
    8,
    'qa',
    '会社の 仕事は ［　］ ですか。―おもしろいです。',
    'Chọn từ nghi vấn: (どう / どんな)',
    ['どう', 'どんな', 'なん', 'どこ'],
    0,
    'Không có danh từ theo sau từ hỏi → dùng どうですか.'
  ],
  [
    8,
    'qa',
    'シュミットさんは ［　］ 人ですか。―すてきな 人です。',
    'Chọn từ nghi vấn: (どう / どんな)',
    ['どんな', 'どう', 'なに', 'どれ'],
    0,
    'Có danh từ 人 theo sau → bắt buộc dùng どんな + N.'
  ],
  [
    9,
    'particle',
    '松本さんの 奥さん（　） 料理（　） 上手です。',
    'Vợ anh Matsumoto nấu ăn giỏi.',
    ['は / が', 'が / は', 'の / が', 'は / を'],
    0,
    'Tính từ chỉ năng lực 上手・下手 đi với trợ từ が.'
  ],
  [
    9,
    'particle',
    'タイ語（　） わかりますか。―いいえ、全然（　） わかりません。',
    'Có hiểu tiếng Thái không? — Không hiểu chút nào.',
    ['が / ×', 'を / ×', 'が / も', 'は / が'],
    0,
    'わかります dùng が; đi với phó từ 全然 không cần trợ từ chen vào.'
  ],
  [
    9,
    'particle',
    '細かい お金（　） ありませんでした（　）、佐藤さん（　） 借りました。',
    'Vì không có tiền lẻ nên đã mượn anh Sato.',
    ['が / から / に', 'を / から / に', 'が / でも / から', 'は / から / を'],
    0,
    'Động từ あります dùng が; mệnh đề nguyên nhân dùng から; mượn từ ai dùng に.'
  ],
  [
    9,
    'choice',
    'カタカナが （全然 / だいたい / たくさん） わかります。',
    'Chọn phó từ mức độ đúng cho câu khẳng định:',
    ['だいたい', '全然', 'たくさん', 'あまり'],
    0,
    '全然/あまり dùng với phủ định; たくさん dùng cho số lượng; mức độ đại khái là だいたい.'
  ],
  [
    9,
    'choice',
    'きのうの 晩 （とても / 全然 / だいたい） 勉強しませんでした。',
    'Chọn phó từ đi với động từ phủ định ～ませんでした:',
    ['全然', 'とても', 'だいたい', 'よく'],
    0,
    'Phủ định hoàn toàn dùng 全然 + phủ định.'
  ],
  [
    9,
    'qa',
    '大きい 荷物が ありますから、（　）。',
    'Ghép vế kết quả hợp lý với nguyên nhân:',
    [
      'a. タクシーで 行きます',
      'b. あまり 食べません',
      'c. 漢字が わかりません',
      'd. スポーツが 嫌いです'
    ],
    0,
    'Có hành lý to → nên đi bằng taxi (タクシーで 行きます).'
  ],
  [
    9,
    'qa',
    '（　） から、ひらがなで 書きます。',
    'Chọn nguyên nhân hợp lý:',
    ['a. 漢字が わかりません', 'b. 暑いです', 'c. 音楽が 好きです', 'd. 子どもが 生まれました'],
    0,
    'Vì không biết chữ Hán (漢字が わかりませんから) nên viết bằng Hiragana.'
  ],
  [
    9,
    'qa',
    '［　］ 魚を 食べませんか。―嫌いですから。',
    'Điền từ hỏi lý do:',
    ['どうして', 'どんな', 'どう', 'どの'],
    0,
    'Trả lời có ～から (vì...) nên câu hỏi là どうして (tại sao).'
  ]
];
