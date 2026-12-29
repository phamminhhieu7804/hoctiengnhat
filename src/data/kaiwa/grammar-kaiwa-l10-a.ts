import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L10_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g10-1': makeKaiwa({
    id: 'g10-1',
    lessonId: 10,
    situationVi: 'Phân biệt あります (đồ vật, cây cối) và います (người, động vật)',
    turns: [
      [
        'サントス',
        'A',
        'あそこに コンビニが ありますね。',
        'あそこに こんびにが ありますね。',
        'Đằng kia có cửa hàng tiện lợi nhỉ.',
        'あります'
      ],
      [
        '木村',
        'B',
        'はい、24時間です。あ、公園に 白い 猫が いますよ！',
        'はい、にじゅうよじかんです。あ、こうえんに しろい ねこが いますよ！',
        'Ừ, mở 24 tiếng đấy. À, trong công viên có con mèo trắng kìa!',
        'います'
      ],
      [
        'サントス',
        'A',
        'ほんとうですね。かわいいですね。',
        'ほんとうですね。かわいいですね。',
        'Đúng thật. Dễ thương quá.'
      ],
      [
        '木村',
        'B',
        'それに 桜の 木も たくさん ありますね。',
        'それに さくらの きも たくさん ありますね。',
        'Hơn nữa cũng có nhiều cây anh đào nhỉ.',
        'あります'
      ]
    ],
    substitutions: ['ロビーに 佐藤さんが います', '庭に 犬が います', '駅前に 銀行が あります'],
    promptJa: 'あなたの 家の 近くに 何が ありますか。',
    promptVi: 'Gần nhà bạn có gì?',
    ideas: [
      ['コンビニ', 'コンビニが あります。', 'こんびにが あります。', 'Có cửa hàng tiện lợi.'],
      ['公園', '大きい 公園が あります。', 'おおきい こうえんが あります。', 'Có công viên lớn.'],
      ['猫', 'かわいい 猫が います。', 'かわいい ねこが います。', 'Có con mèo dễ thương.']
    ],
    tipVi: 'Đồ vật, địa điểm, cây cối dùng あります; người và động vật dùng います.'
  }),
  'g10-2': makeKaiwa({
    id: 'g10-2',
    lessonId: 10,
    situationVi: 'Hỏi trong tủ lạnh và phòng học có gì, có ai',
    turns: [
      [
        'ミラー',
        'A',
        'ただいま。冷蔵庫の 中に 何が ありますか。',
        'ただいま。れいぞうこの なかに なにが ありますか。',
        'Anh về rồi. Trong tủ lạnh có gì thế?',
        '冷蔵庫の 中に 何が'
      ],
      [
        '木村',
        'B',
        'ビールと 卵と 牛乳が あります。',
        'びーると たまごと ぎゅうにゅうが あります。',
        'Có bia, trứng và sữa.'
      ],
      [
        'ミラー',
        'A',
        'あ、あそこの 公園に だれが いますか。',
        'あ、あそこの こうえんに だれが いますか。',
        'À, ở công viên đằng kia có ai thế?',
        '公園に だれが'
      ],
      [
        '木村',
        'B',
        'いいえ、だれも いませんよ。静かですね。',
        'いいえ、だれも いませんよ。しずかですね。',
        'Không, không có ai cả đâu. Yên tĩnh nhỉ.',
        'だれも いません'
      ]
    ],
    substitutions: ['部屋に 机が あります', '教室に 先生が います', '箱の中に 何も ありません'],
    promptJa: 'あなたの 部屋に 何が ありますか。',
    promptVi: 'Trong phòng bạn có gì?',
    ideas: [
      [
        'ベッドと 机',
        'ベッドと 机が あります。',
        'べっどと つくえが あります。',
        'Có giường và bàn.'
      ],
      [
        'パソコン',
        'パソコンと 本棚が あります。',
        'ぱそこんと ほんだなが あります。',
        'Có máy tính và giá sách.'
      ]
    ],
    tipVi: 'Mẫu [Địa điểm] に N が あります / います dùng trợ từ に chỉ nơi tồn tại.'
  }),
  'g10-3': makeKaiwa({
    id: 'g10-3',
    lessonId: 10,
    situationVi: 'Tìm đồng nghiệp và hỏi vị trí đồ vật',
    turns: [
      [
        '高橋',
        'A',
        'すみません、ミラーさんは どこに いますか。',
        'すみません、みらーさんは どこに いますか。',
        'Xin lỗi, anh Miller đang ở đâu vậy?',
        'どこに いますか'
      ],
      [
        '鈴木',
        'B',
        'ミラーさんは 事務所に いますよ。',
        'みらーさんは じむしょに いますよ。',
        'Anh Miller đang ở văn phòng đấy.',
        '事務所に います'
      ],
      [
        '高橋',
        'A',
        'ありがとう。あ、パスポートは どこに ありますか。',
        'ありがとう。あ、ぱすぽーとは どこに ありますか。',
        'Cảm ơn. À, hộ chiếu ở đâu rồi?',
        'どこに ありますか'
      ],
      [
        '鈴木',
        'B',
        'かばんの 中に あります。きのう 見ました。',
        'かばんの なかに あります。きのう みました。',
        'Ở trong cặp đấy. Hôm qua tôi có thấy.'
      ]
    ],
    substitutions: ['会議室に います', '千葉県に あります', '机の 上に あります'],
    promptJa: 'あなたの スマホは 今 どこに ありますか。',
    promptVi: 'Điện thoại của bạn bây giờ đang ở đâu?',
    ideas: [
      ['かばんの 中', 'かばんの 中に あります。', 'かばんの なかに あります。', 'Ở trong cặp.'],
      ['机の 上', '机の 上に あります。', 'つくえの うえに あります。', 'Ở trên bàn.']
    ],
    tipVi:
      'Đưa đối tượng đã biết lên đầu với は rồi chỉ vị trí bằng [Địa điểm] に あります / います.'
  })
};
