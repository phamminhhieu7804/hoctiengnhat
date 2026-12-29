import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';
import { CURATED_GRAMMAR_KAIWA_L15_B } from './grammar-kaiwa-l15-part2';

const CURATED_GRAMMAR_KAIWA_L15_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g15-1': buildKaiwaEntry({
    grammarId: 'g15-1',
    lessonId: 15,
    situationVi: 'Xin phép chụp ảnh và lấy tờ rơi ở bảo tàng',
    turns: [
      [
        'サントス',
        'A',
        'すみません、ここで 写真を 撮っても いいですか。',
        'すみません、ここで しゃしんを とっても いいですか。',
        'Xin lỗi, tôi chụp ảnh ở đây có được không ạ?',
        '撮っても いいですか'
      ],
      [
        '係員',
        'B',
        'ええ、いいですよ。でも、フラッシュは 使わないで ください。',
        'ええ、いいですよ。でも、ふらっしゅは つかわないで ください。',
        'Vâng, được chứ ạ. Nhưng xin đừng dùng đèn flash.'
      ],
      [
        'サントス',
        'A',
        '分かりました。この カタログも もらっても いいですか。',
        'わかりました。この かたろぐも もらっても いいですか。',
        'Tôi hiểu rồi. Tôi xin quyển danh mục này có được không?',
        'もらっても いいですか'
      ],
      [
        '係員',
        'B',
        'はい、どうぞ お持ち ください。',
        'はい、どうぞ おもち ください。',
        'Vâng, xin mời anh lấy.'
      ]
    ],
    substitutions: [
      'ペンを 借りても いいですか',
      '窓を 開けても いいですか',
      'ここに 座っても いいですか'
    ],
    replyJa: 'すみません、この ペンを 借りても いいですか。',
    replyVi: 'Xin lỗi, tôi mượn cây bút này có được không?',
    ideas: [
      [
        'はい、どうぞ',
        'ええ、いいですよ。どうぞ。',
        'ええ、いいですよ。どうぞ。',
        'Vâng, được chứ. Xin mời bạn.'
      ],
      [
        'すみません、ちょっと',
        'すみません、今 使って いますから、ちょっと……。',
        'すみません、いま つかって いますから、ちょっと……。',
        'Xin lỗi, tôi đang dùng nên hơi bất tiện...'
      ]
    ],
    tipVi: 'Đồng ý dùng ええ、いいですよ / どうぞ; từ chối khéo dùng すみません、ちょっと…….'
  }),
  'g15-2': buildKaiwaEntry({
    grammarId: 'g15-2',
    lessonId: 15,
    situationVi: 'Nhắc nội quy không gọi điện và nói to trong thư viện',
    turns: [
      [
        'キム',
        'A',
        '山田さん、この 部屋で 電話を かけても いいですか。',
        'やまださん、この へやで でんわを かけても いいですか。',
        'Chị Yamada, tôi gọi điện thoại trong phòng này được không?'
      ],
      [
        '山田',
        'B',
        'いいえ、図書館の 中では 電話を かけては いけませんよ。',
        'いいえ、としょかんの なかでは でんわを かけては いけませんよ。',
        'Không, trong thư viện không được phép gọi điện đâu.',
        'かけては いけません'
      ],
      [
        'キム',
        'A',
        'あっ、そうでした。大きい 声で 話すのも だめですね。',
        'あっ、そうでした。おおきい こえで はなすのも だめですね。',
        'À, đúng rồi. Nói chuyện to tiếng cũng không được nhỉ.'
      ],
      [
        '山田',
        'B',
        'ええ。電話は 外の ロビーで かけて くださいね。',
        'ええ。でんわは そとの ろびーで かけて くださいね。',
        'Ừ. Gọi điện thì ra sảnh ngoài nhé.'
      ]
    ],
    substitutions: [
      'ここで 写真を 撮っては いけません',
      'あそこに 車を 止めては いけません',
      'たばこを 吸っては いけません'
    ],
    replyJa: '美術館の 中で 何を しては いけませんか。',
    replyVi: 'Trong bảo tàng mỹ thuật không được phép làm gì?',
    ideas: [
      [
        '写真を 撮る',
        '写真を 撮っては いけません。',
        'しゃしんを とっては いけません。',
        'Không được chụp ảnh.'
      ],
      [
        '電話を かける',
        '電話を かけては いけません。',
        'でんわを かけては いけません。',
        'Không được gọi điện thoại.'
      ]
    ],
    tipVi:
      'Cấm đoán theo nội quy dùng Vて + は いけません; tránh nói câu này trực tiếp với người trên.'
  }),
  'g15-3': buildKaiwaEntry({
    grammarId: 'g15-3',
    lessonId: 15,
    situationVi: 'Hỏi thăm nơi ở và số điện thoại người quen cũ',
    turns: [
      [
        '佐藤',
        'A',
        'ミラーさんは 今 どこに 住んで いますか。',
        'みらーさんは いま どこに すんで いますか。',
        'Anh Miller hiện đang sống ở đâu thế?',
        '住んで います'
      ],
      [
        'ミラー',
        'B',
        '大阪に 住んで います。姉は 銀行で 働いて いますよ。',
        'おおさかに すんで います。あねは ぎんこうで はたらいて いますよ。',
        'Tôi sống ở Osaka. Chị gái tôi làm việc ở ngân hàng đấy.',
        '働いて います'
      ],
      [
        '佐藤',
        'A',
        'そうですか。あ、木村さんの 電話番号を 知って いますか。',
        'そうですか。あ、きむらさんの でんわばんごうを しって いますか。',
        'Vậy à. À, anh có biết số điện thoại của chị Kimura không?',
        '知って いますか'
      ],
      [
        'ミラー',
        'B',
        'いいえ、知りません。山田さんに 聞いて みましょうか。',
        'いいえ、しりません。やまださんに きいて みましょうか。',
        'Không, tôi không biết. Để mình thử hỏi chị Yamada xem sao nhé?',
        '知りません'
      ]
    ],
    substitutions: ['もう 結婚して います', '車を 持って います', '市役所の 住所を 知りません'],
    replyJa: '市役所の 電話番号を 知って いますか。',
    replyVi: 'Bạn có biết số điện thoại của Ủy ban thành phố không?',
    ideas: [
      [
        'はい、知っています',
        'はい、知って います。メモに ありますよ。',
        'はい、しって います。めもに ありますよ。',
        'Vâng, tôi có biết. Tôi có ghi trong sổ tay.'
      ],
      [
        'いいえ、知りません',
        'いいえ、知りません。調べて みましょう。',
        'いいえ、しりません。しらべて みましょう。',
        'Không, tôi không biết. Để tôi tra thử xem.'
      ]
    ],
    tipVi: 'Trạng thái kéo dài dùng Vて います; đặc biệt phủ định của 知って います là 知りません.'
  })
};

export const CURATED_GRAMMAR_KAIWA_L15: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L15_A,
  ...CURATED_GRAMMAR_KAIWA_L15_B
};
