import type { GrammarKaiwaData } from '../../types/kaiwa';
import { kw } from './kaiwa-tuple-l01-06';

export const KAIWA_L03_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g3-1': kw(
    'g3-1',
    3,
    'Dẫn khách tham quan văn phòng mới',
    [
      [
        '佐藤',
        'A',
        'ミラーさん、ここは 食堂です。',
        'みらーさん、ここは しょくどうです。',
        'Anh Miller, đây là nhà ăn ạ.',
        'ここは'
      ],
      [
        'ミラー',
        'B',
        'きれいですね。会議室は どこですか。',
        'きれいですね。かいぎしつは どこですか。',
        'Đẹp quá nhỉ. Phòng họp ở đâu vậy?'
      ],
      [
        '佐藤',
        'A',
        '会議室は そこです。あちらが エレベーターです。',
        'かいぎしつは そこです。あちらが えれべーたーです。',
        'Phòng họp ở ngay đó. Phía kia là thang máy ạ.',
        'あちら'
      ],
      [
        'ミラー',
        'B',
        '分かりました。お手洗いは あそこですね。',
        'わかりました。おてあらいは あそこですね。',
        'Tôi hiểu rồi. Nhà vệ sinh ở đằng kia nhỉ.',
        'あそこ'
      ]
    ],
    ['ここは 食堂です', '会議室は そこです', '受付は あちらです'],
    [
      'すみません、エレベーターは どちらですか。',
      'Xin lỗi, thang máy ở phía nào ạ?',
      [
        ['Ngay đây', 'こちらです。どうぞ。', 'こちらです。どうぞ。', 'Ở lối này ạ. Xin mời.'],
        [
          'Phía xa',
          'あちらです。右に あります。',
          'あちらです。みぎに あります。',
          'Ở phía đằng kia ạ.'
        ]
      ],
      'こちら・そちら・あちら lịch sự hơn ここ・そこ・あそこ khi tiếp khách hoặc bán hàng.'
    ]
  ),
  'g3-2': kw(
    'g3-2',
    3,
    'Hỏi vị trí các khu vực trong trung tâm thương mại',
    [
      [
        'カリナ',
        'A',
        'すみません、靴売り場は どこですか。',
        'すみません、くつうりばは どこですか。',
        'Xin lỗi, quầy giày ở đâu ạ?'
      ],
      [
        '店員',
        'B',
        '靴売り場は 地下1階です。',
        'くつうりばは ちかいっかいです。',
        'Quầy giày ở tầng hầm B1 ạ.',
        '地下1階です'
      ],
      [
        'カリナ',
        'A',
        'そうですか。お手洗いは 何階ですか。',
        'そうですか。おてあらいは なんがいですか。',
        'Vậy à. Nhà vệ sinh ở tầng mấy ạ?'
      ],
      [
        '店員',
        'B',
        'お手洗いは あそこです。電話の 隣です。',
        'おてあらいは あそこです。でんわの となりです。',
        'Nhà vệ sinh ở đằng kia, cạnh điện thoại ạ.',
        'あそこです'
      ]
    ],
    ['食堂は 1階です', '電話は 2階です', '山田さんは 事務所です'],
    [
      'すみません、山田さんは どこですか。',
      'Xin lỗi, anh Yamada đang ở đâu vậy?',
      [
        ['Phòng họp', '会議室です。', 'かいぎしつです。', 'Đang ở phòng họp ạ.'],
        [
          'Văn phòng',
          '山田さんは 事務所です。',
          'やまださんは じむしょです。',
          'Anh Yamada ở văn phòng ạ.'
        ],
        ['Nhà ăn', '今 食堂です。', 'いま しょくどうです。', 'Bây giờ anh ấy ở nhà ăn ạ.']
      ],
      'Ở Bài 3, chỉ vị trí đơn giản dùng N は [Địa điểm] です.'
    ]
  ),
  'g3-3': kw(
    'g3-3',
    3,
    'Chuyện trò với đồng nghiệp mới về quê hương và công ty',
    [
      [
        '佐藤',
        'A',
        'ワンさん、お国は どちらですか。',
        'わんさん、おくには どちらですか。',
        'Anh Wang, quê hương anh ở đâu vậy?',
        'どちらですか'
      ],
      [
        'ワン',
        'B',
        '中国です。佐藤さんの 会社は どちらですか。',
        'ちゅうごくです。さとうさんの かいしゃは どちらですか。',
        'Ở Trung Quốc. Công ty của chị Sato là công ty nào?',
        'どちらですか'
      ],
      [
        '佐藤',
        'A',
        'わたしは IMCです。あ、ネクタイ売り場は どこですか。',
        'わたしは いーえむしーです。あ、ねくたいうりばは どこですか。',
        'Tôi làm ở IMC. À, quầy cà vạt ở đâu nhỉ?',
        'どこですか'
      ],
      [
        'ワン',
        'B',
        '3階ですよ。一緒に 行きましょう。',
        'さんがいですよ。いっしょに いきましょう。',
        'Ở tầng 3 đấy. Cùng đi nào.'
      ]
    ],
    ['お国は どちらですか', '会社は どちらですか', 'トイレは どこですか'],
    [
      'お国と 会社（学校）は どちらですか。',
      'Đất nước và công ty (hoặc trường học) của bạn là gì?',
      [
        [
          'Việt Nam / FPT',
          'ベトナムです。会社は FPTです。',
          'べとなむです。かいしゃは えふぴーてぃーです。',
          'Tôi từ Việt Nam. Công ty là FPT.'
        ],
        [
          'Việt Nam / ĐH Sakura',
          'ベトナムです。さくら大学の 学生です。',
          'べとなむです。さくらだいがくの がくせいです。',
          'Tôi từ Việt Nam. Là sinh viên ĐH Sakura.'
        ]
      ],
      'Hỏi lịch sự tên nước, công ty hoặc trường học luôn ưu tiên dùng どちら.'
    ]
  )
};
