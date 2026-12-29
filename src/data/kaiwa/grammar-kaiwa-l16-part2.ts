import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';

export const CURATED_GRAMMAR_KAIWA_L16_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g16-4': buildKaiwaEntry({
    grammarId: 'g16-4',
    lessonId: 16,
    situationVi: 'Mô tả ngoại hình người sắp gặp và đặc điểm thành phố',
    turns: [
      [
        'ミラー',
        'A',
        '初めて 会う 山田さんは どんな 人ですか。',
        'はじめて あう やまださんは どんな ひとですか。',
        'Chị Yamada sắp gặp lần đầu trông thế nào?'
      ],
      [
        '佐藤',
        'B',
        '背が 高くて、髪が 長い 人です。すぐ 分かりますよ。',
        'せが たかくて、かみが ながい ひとです。すぐ わかりますよ。',
        'Chị ấy cao và tóc dài. Nhìn là nhận ra ngay đấy.',
        '背が 高くて、髪が 長い'
      ],
      [
        'ミラー',
        'A',
        '分かりました。山田さんの 出身は 大阪ですか。',
        'わかりました。やまださんの しゅっしんは おおさかですか。',
        'Tôi biết rồi. Quê chị Yamada ở Osaka à?'
      ],
      [
        '佐藤',
        'B',
        'いいえ、福岡です。福岡は 食べ物が おいしいですよ。',
        'いいえ、ふくおかです。ふくおかは たべものが おいしいですよ。',
        'Không, ở Fukuoka. Đồ ăn ở Fukuoka ngon lắm đấy.',
        '福岡は 食べ物が おいしい'
      ]
    ],
    substitutions: ['マリアさんは 髪が 長いです', '象は 鼻が 長いです', 'ワンさんは 頭が いいです'],
    replyJa: 'あなたの 町は 何が 有名（おいしい）ですか。',
    replyVi: 'Thành phố của bạn có điểm gì nổi bật (ngon)?',
    ideas: [
      [
        '食べ物が おいしい',
        'ハノイは 食べ物が おいしいです。',
        'はのいは たべものが おいしいです。',
        'Hà Nội có đồ ăn ngon.'
      ],
      [
        '景色が きれい',
        'ダラットは 景色が きれいです。',
        'だらっとは けしきが きれいです。',
        'Đà Lạt có phong cảnh đẹp.'
      ]
    ],
    tipVi: 'Cấu trúc N1 は N2 が A dùng tả bộ phận/đặc điểm N2 của chủ đề lớn N1.'
  }),
  'g16-5': buildKaiwaEntry({
    grammarId: 'g16-5',
    lessonId: 16,
    situationVi: 'Hỏi giờ ra khỏi nhà và ga xuống tàu hằng ngày',
    turns: [
      [
        'ワン',
        'A',
        'カリナさんは 毎朝 何時に うちを 出ますか。',
        'かりなさんは まいあさ なんじに うちを でますか。',
        'Chị Karina sáng nào cũng ra khỏi nhà lúc mấy giờ?',
        'うちを 出ます'
      ],
      [
        'カリナ',
        'B',
        '7時半に 出ます。電車に 乗って、京都駅で 降ります。',
        'しちじはんに でます。でんしゃに のって、きょうとえきで おります。',
        '7 rưỡi tôi ra khỏi nhà. Lên tàu rồi xuống ở ga Kyoto.'
      ],
      ['ワン', 'A', '帰りは バスですか。', 'かえりは ばすですか。', 'Lúc về chị đi xe buýt à?'],
      [
        'カリナ',
        'B',
        'はい。5時に 大学を 出て、家の 前で バスを 降ります。',
        'はい。ごじに だいがくを でて、いえの まえで ばすを おります。',
        'Vâng. 5 giờ rời trường, rồi xuống xe buýt ngay trước nhà.',
        'バスを 降ります'
      ]
    ],
    substitutions: ['新幹線を 降りました', '来年 大学を 出ます', '会議室を 出ます'],
    replyJa: '朝 何時に うちを 出ますか。',
    replyVi: 'Buổi sáng bạn ra khỏi nhà lúc mấy giờ?',
    ideas: [
      [
        '7時に 出る',
        '毎朝 7時に うちを 出ます。',
        'まいあさ しちじに うちを でます。',
        'Mỗi sáng tôi ra khỏi nhà lúc 7 giờ.'
      ],
      [
        '駅で 降りる',
        '7時半に 出て、大阪駅で 電車を 降ります。',
        'しちじはんに でて、おおさかえきで でんしゃを おります。',
        '7 rưỡi đi và xuống tàu tại ga Osaka.'
      ]
    ],
    tipVi:
      'Điểm rời khỏi (nhà, trường, phương tiện) luôn gắn trợ từ を: うちを 出ます, 電車を 降ります.'
  }),
  'g16-6': buildKaiwaEntry({
    grammarId: 'g16-6',
    lessonId: 16,
    situationVi: 'Hỏi cách rút tiền và chọn đúng nút trên máy ATM',
    turns: [
      [
        'サントス',
        'A',
        'すみません、お金を おろしたいんですが。どうやって おろしますか。',
        'すみません、おかねを おろしたいんですが。どうやって おろしますか。',
        'Xin lỗi, tôi muốn rút tiền. Rút bằng cách nào vậy ạ?',
        'どうやって'
      ],
      [
        '銀行員',
        'B',
        'まず カードを 入れて、暗証番号を 押して ください。',
        'まず かーどを いれて、あんしょうばんごうを おして ください。',
        'Trước tiên anh cho thẻ vào, rồi bấm mã PIN ạ.'
      ],
      [
        'サントス',
        'A',
        'ボタンが たくさん ありますね。「ひきだし」は どれですか。',
        'ぼたんが たくさん ありますね。「ひきだし」は どれですか。',
        'Nhiều nút quá nhỉ. Nút "rút tiền" là cái nào ạ?',
        'どれですか'
      ],
      [
        '銀行員',
        'B',
        'あの 緑の ボタンですよ。金額を 押して 確認して ください。',
        'あの みどりの ぼたんですよ。きんがくを おして かくにんして ください。',
        'Là cái nút màu xanh lá kia ạ. Anh nhập số tiền rồi xác nhận nhé.'
      ]
    ],
    substitutions: ['大学まで どうやって 行きますか', 'どの かばんですか', 'どうやって 調べますか'],
    replyJa: 'ここから 駅まで どうやって 行きますか。',
    replyVi: 'Từ đây ra nhà ga đi bằng cách nào?',
    ideas: [
      [
        'バスに 乗る',
        'バスに 乗って、3つ目の 停留所で 降ります。',
        'ばすに のって、みっつめの ていりゅうじょで おります。',
        'Lên xe buýt rồi xuống ở trạm thứ 3.'
      ],
      [
        '歩いて 行く',
        'まっすぐ 歩いて 10分くらいです。',
        'まっすぐ あるいて じゅっぷんくらいです。',
        'Đi bộ thẳng khoảng 10 phút.'
      ]
    ],
    tipVi: 'どうやって hỏi cách thức thực hiện; どれ/どの N dùng chọn từ 3 đối tượng trở lên.'
  })
};
