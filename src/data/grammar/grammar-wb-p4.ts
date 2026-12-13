import type { GrammarWbTuple } from './grammar-wb-helper';

export const GRAMMAR_WB_P4: readonly GrammarWbTuple[] = [
  [
    10,
    'choice',
    '紅茶売り場は 地下に （あります / います）。',
    'Quầy bán hồng trà ở tầng hầm.',
    ['あります', 'います', 'なります', 'します'],
    0,
    'Đồ vật / địa điểm dùng あります.'
  ],
  [
    10,
    'choice',
    '木の下に 犬が （あります / います）。',
    'Dưới gốc cây có một con chó.',
    ['います', 'あります', 'です', 'いきます'],
    0,
    'Con vật (động vật) dùng います.'
  ],
  [
    10,
    'choice',
    '今 公園に だれも （います / いません）。',
    'Bây giờ trong công viên không có ai cả.',
    ['いません', 'います', 'ありません', 'あります'],
    0,
    'だれも luôn đi với dạng phủ định いません.'
  ],
  [
    10,
    'particle',
    'この ビル（　） 喫茶店（　） ありますか。―はい、地下1階（　） あります。',
    'Trong tòa nhà này có quán cà phê không? — Có ở tầng hầm B1.',
    ['に / が / に', 'で / が / に', 'に / は / で', 'の / が / に'],
    0,
    'Trạng thái tồn tại tại địa điểm dùng に và chủ thể dùng が.'
  ],
  [
    10,
    'particle',
    '車の中（　） だれ（　） いますか。―だれ（　） いません。',
    'Trong xe có ai không? — Không có ai cả.',
    ['に / が / も', 'で / が / も', 'に / は / が', 'に / が / が'],
    0,
    'Hỏi có ai dùng だれが; phủ định không có ai dùng だれも.'
  ],
  [
    10,
    'particle',
    '駅の前（　） イーさん（　） 会いました。',
    'Tôi đã gặp anh Lee ở trước nhà ga.',
    ['で / に', 'に / に', 'で / を', 'に / を'],
    0,
    'Chú ý động từ hành động 会いました: địa điểm dùng で, gặp ai dùng に!'
  ],
  [
    10,
    'qa',
    'スイッチは （　）？ ―ドアの 右に あります。',
    'Hoàn thành câu hỏi tương ứng với câu trả lời:',
    ['どこに ありますか', 'なにが ありますか', 'だれが いますか', 'どこで ありますか'],
    0,
    'Chủ đề スイッチは đặt trước 「どこに ありますか」.'
  ],
  [
    10,
    'order',
    '冷蔵庫 / 中 / いろいろな 物',
    'Ghép thành câu diễn tả "Bên trong tủ lạnh có nhiều thứ":',
    [
      '冷蔵庫の 中に いろいろな 物が あります。',
      '冷蔵庫に 中の いろいろな 物が あります。',
      '冷蔵庫の 中で いろいろな 物を あります。',
      'いろいろな 物は 冷蔵庫に 中が あります。'
    ],
    0,
    '冷蔵庫の 中 (danh từ vị trí) + に + いろいろな 物が あります.'
  ],
  [
    11,
    'particle',
    'りんご（　） 4つ（　） 買いました。',
    'Tôi đã mua 4 quả táo.',
    ['を / ×', 'を / を', 'が / ×', 'に / ×'],
    0,
    'Lượng từ đứng ngay trước động từ KHÔNG thêm trợ từ (×).'
  ],
  [
    11,
    'particle',
    '1週間（　） 1回（　） 両親（　） 電話（　） かけます。',
    'Một tuần 1 lần tôi gọi điện cho bố mẹ.',
    ['に / × / に / を', 'で / に / に / を', 'に / に / と / を', 'に / × / を / に'],
    0,
    'Tần suất 1週間に 1回 (sau số lần không có trợ từ).'
  ],
  [
    11,
    'particle',
    '大阪（　） 東京（　） 新幹線（　） 2時間半ぐらい（　） かかります。',
    'Từ Osaka tới Tokyo bằng Shinkansen mất khoảng 2 tiếng rưỡi.',
    ['から / まで / で / ×', 'から / まで / で / が', 'へ / まで / で / ×', 'から / に / で / に'],
    0,
    'Khoảng thời gian đi với かかります không dùng trợ từ sau ぐらい.'
  ],
  [
    11,
    'qa',
    'お母さんは どこに いますか。―（　） は アメリカに います。',
    'Chọn cách gọi thành viên gia đình MÌNH chính xác:',
    ['母', 'お母さん', 'お父さん', '奥さん'],
    0,
    'Khi nói về mẹ của mình với người ngoài dùng 母 (はは).'
  ],
  [
    11,
    'qa',
    '教室に 男の 人が ［　］ いますか。―4人 います。',
    'Điền từ hỏi số người:',
    ['何人', 'いくつ', '何台', 'いくら'],
    0,
    'Hỏi số lượng người dùng 何人 (なんにん).'
  ],
  [
    11,
    'qa',
    '国で ［　］ 日本語を 勉強しましたか。―6か月ぐらい 勉強しました。',
    'Điền từ hỏi khoảng thời gian:',
    ['どのくらい', 'いくつ', '何回', 'いくら'],
    0,
    'Hỏi khoảng thời lượng học (6 tháng) dùng どのくらい (hoặc どのぐらい).'
  ],
  [
    11,
    'order',
    '事務所 / コンピューター / 5 / あります',
    'Ghép thành câu đếm đúng lượng từ cho máy tính:',
    [
      '事務所に コンピューターが 5台 あります。',
      '事務所で コンピューターが 5枚 あります。',
      '事務所に コンピューターを 5つ あります。',
      '事務所の コンピューターは 5人 あります。'
    ],
    0,
    'Máy móc/máy tính dùng lượng từ 台 (だい).'
  ],
  [
    11,
    'order',
    '90円の 切手 / 1 / はがき / 2 / ください',
    'Ghép thành câu mua tem và bưu thiếp đúng lượng từ:',
    [
      '90円の 切手を 1枚と はがきを 2枚 ください。',
      '90円の 切手を 1台と はがきを 2つ ください。',
      '90円の 切手を 1本と はがきを 2枚 ください。',
      '90円の 切手が 1枚と はがきが 2枚 ください。'
    ],
    0,
    'Vật mỏng phẳng (tem, bưu thiếp) dùng 枚 (まい), tân ngữ dùng を.'
  ],
  [
    12,
    'conjugation',
    'この コーヒーは 熱いですか。―いいえ、（　）。',
    'Chia phủ định hiện tại của 熱い:',
    ['熱くないです', '熱くなかったです', '熱いじゃ ありません', '熱じゃ ありません'],
    0,
    'Tính từ い hiện tại phủ định: 熱い → 熱くないです.'
  ],
  [
    12,
    'conjugation',
    'パーティーは 楽しかったですか。―いいえ、（　）。',
    'Chia phủ định quá khứ của 楽しい:',
    [
      '楽しくなかったです',
      '楽しくないです',
      '楽しいじゃ ありませんでした',
      '楽しかったじゃ ありません'
    ],
    0,
    'Tính từ い quá khứ phủ định: 楽しい → 楽しくなかったです.'
  ],
  [
    12,
    'conjugation',
    'きのうは いい 天気でしたか。―いいえ、（　）。',
    'Chia phủ định quá khứ của Danh từ 天気:',
    [
      'いい 天気じゃ ありませんでした',
      'いい 天気じゃ ありません',
      'いい 天気くないでした',
      'よくない 天気です'
    ],
    0,
    'Danh từ quá khứ phủ định: ～じゃ ありませんでした.'
  ],
  [
    12,
    'particle',
    'とり肉（　） 牛肉（　） 安いです。',
    'Thịt gà rẻ hơn thịt bò.',
    ['は / より', 'より / は', 'と / より', 'が / より'],
    0,
    'A は B より [tính từ] = A hơn B về tính chất gì.'
  ],
  [
    12,
    'particle',
    '暑い 季節（　） 寒い 季節（　） どちら（　） いいですか。―暑い 季節（　） ほう（　） いいです。',
    'Giữa mùa nóng và mùa lạnh bạn thích mùa nào hơn?',
    [
      'と / と / が / の / が',
      'と / や / が / の / が',
      'と / と / は / の / は',
      'と / と / が / × / が'
    ],
    0,
    'So sánh 2 vật: Aと Bと どちらが... → Aの ほうが [tính từ].'
  ],
  [
    12,
    'qa',
    'ここから 東京駅まで バスと 地下鉄と ［　］ が 安いですか。',
    'Điền từ hỏi lựa chọn giữa 2 phương tiện:',
    ['どちら', 'どれ', 'どこ', 'なに'],
    0,
    'So sánh giữa 2 đối tượng luôn dùng どちら (kể cả phương tiện, mùa, địa điểm).'
  ],
  [
    12,
    'qa',
    '東京の 本屋で ［　］ が いちばん 本が 多いですか。',
    'Chọn từ hỏi đúng khi hỏi trong một nhóm nhiều nơi (nhiều hiệu sách):',
    ['どこ', 'どちら', 'どれ', 'だれ'],
    0,
    'Hỏi nhất trong phạm vi địa điểm (nhiều hiệu sách) dùng どこ.'
  ],
  [
    12,
    'order',
    '日本料理 / すし / いちばん / 好き',
    'Ghép thành câu so sánh nhất:',
    [
      '日本料理で すしが いちばん 好きです。',
      '日本料理に すしは いちばん 好きです。',
      '日本料理より すしが いちばん 好きです。',
      'すしで 日本料理が いちばん 好きです。'
    ],
    0,
    'Phạm vi so sánh nhất dùng trợ từ で: N1で N2が いちばん 〜.'
  ]
];
