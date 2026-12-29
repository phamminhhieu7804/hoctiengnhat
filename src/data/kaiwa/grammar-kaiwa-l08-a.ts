import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L08_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g8-1': makeKaiwa({
    id: 'g8-1',
    lessonId: 8,
    situationVi: 'Phân biệt tính từ đuôi な ngoại lệ như きれい, ゆうめい',
    turns: [
      [
        'ナム',
        'A',
        '桜は きれいですね。',
        'さくらは きれいですね。',
        'Hoa anh đào đẹp thật nhỉ.',
        'きれいですね'
      ],
      [
        '佐藤',
        'B',
        'ええ。あ、「きれい」は い形容詞ですか、な形容詞ですか。',
        'ええ。あ、「きれい」は いけいようしですか、なけいようしですか。',
        'Ừ. À, "kirei" là tính từ い hay tính từ な?'
      ],
      [
        'ナム',
        'A',
        'な形容詞ですよ。「ゆうめい」と「きらい」も な形容詞です。',
        'なけいようしですよ。「ゆうめい」と「きらい」も なけいようしです。',
        'Là tính từ な đấy. "Yuumei" và "kirai" cũng là tính từ な.',
        'な形容詞'
      ],
      [
        '佐藤',
        'B',
        'なるほど。だから「きれいじゃ ありません」と 言いますね。',
        'なるほど。だから「きれいじゃ ありません」と いいますね。',
        'Ra vậy. Nên mình phải nói là "kirei ja arimasen" nhỉ.',
        'きれいじゃ ありません'
      ]
    ],
    substitutions: ['富士山は 高いです', 'ワット先生は 親切です', '京都は 有名です'],
    promptJa: '「きれい」は い形容詞ですか、な形容詞ですか。',
    promptVi: '"Kirei" là tính từ đuôi い hay đuôi な?',
    ideas: [
      [
        'な形容詞です',
        'な形容詞です。きれいな 花と 言います。',
        'なけいようしです。きれいな はなと いいます。',
        'Là tính từ な. Nói là きれいな 花.'
      ],
      [
        '否定形',
        '否定形は「きれいじゃ ありません」です。',
        'ひていけいは「きれいじゃ ありません」です。',
        'Phủ định là きれいじゃ ありません.'
      ]
    ],
    tipVi: 'Các từ きれい, ゆうめい, きらい dù tận cùng là い vẫn thuộc nhóm tính từ đuôi な.'
  }),
  'g8-2': makeKaiwa({
    id: 'g8-2',
    lessonId: 8,
    situationVi: 'Nhận xét thời tiết và quyển sách đang đọc',
    turns: [
      [
        '田中',
        'A',
        'きょうは 天気が よくないですね。',
        'きょうは てんきが よくないですね。',
        'Hôm nay thời tiết không đẹp lắm nhỉ.',
        'よくないですね'
      ],
      [
        'マイ',
        'B',
        'そうですね。ちょっと 寒いですね。',
        'そうですね。ちょっと さむいですね。',
        'Đúng vậy. Hơi lạnh nữa.'
      ],
      [
        '田中',
        'A',
        'あ、その 本は おもしろいですか。',
        'あ、その ほんは おもしろいですか。',
        'À, quyển sách đó có thú vị không?'
      ],
      [
        'マイ',
        'B',
        'いいえ、あまり おもしろくないです。でも 図書館は 静かです。',
        'いいえ、あまり おもしろくないです。でも としょかんは しずかです。',
        'Không, không thú vị lắm. Nhưng thư viện yên tĩnh.',
        'おもしろくないです'
      ]
    ],
    substitutions: ['静かじゃ ありません', '高くないです', 'あまり 忙しくないです'],
    promptJa: 'きょうの 天気は いいですか。',
    promptVi: 'Thời tiết hôm nay có đẹp không?',
    ideas: [
      ['いいです', 'はい、とても いいです。', 'はい、とても いいです。', 'Vâng, rất đẹp.'],
      ['よくないです', 'いいえ、よくないです。', 'いいえ、よくないです。', 'Không, không đẹp lắm.']
    ],
    tipVi:
      'Phủ định tính từ い: bỏ い + くないです (いい → よくないです); tính từ な: bỏ な + じゃ ありません.'
  }),
  'g8-3': makeKaiwa({
    id: 'g8-3',
    lessonId: 8,
    situationVi: 'Kể về giáo viên và thành phố đã ghé thăm',
    turns: [
      [
        'ミラー',
        'A',
        'ワットさんは どんな 先生ですか。',
        'わっとさんは どんな せんせいですか。',
        'Thầy Watt là giáo viên như thế nào?'
      ],
      [
        '木村',
        'B',
        '親切な 先生ですよ。いつも わかりやすいです。',
        'しんせつな せんせいですよ。いつも わかりやすいです。',
        'Là giáo viên thân thiện đấy. Lúc nào giảng cũng dễ hiểu.',
        '親切な 先生'
      ],
      [
        'ミラー',
        'A',
        'いいですね。ところで 先週の 京都は どうでしたか。',
        'いいですね。ところで せんしゅうの きょうとは どうでしたか。',
        'Tốt nhỉ. Nhân tiện, Kyoto tuần trước thế nào?'
      ],
      [
        '木村',
        'B',
        '京都は きれいな 町です。古い お寺も たくさん あります。',
        'きょうとは きれいな まちです。ふるい おてらも たくさん あります。',
        'Kyoto là thành phố đẹp. Cũng có nhiều chùa cổ nữa.',
        'きれいな 町'
      ]
    ],
    substitutions: ['高い 山', '静かな 部屋', '有名な レストラン'],
    promptJa: 'あなたの 町は どんな 町ですか。',
    promptVi: 'Thành phố của bạn là nơi như thế nào?',
    ideas: [
      ['にぎやかな 町', 'にぎやかな 町です。', 'にぎやかな まちです。', 'Là thành phố náo nhiệt.'],
      ['静かな 町', '静かな 町です。', 'しずかな まちです。', 'Là thành phố yên tĩnh.'],
      ['大きい 町', '大きい 町です。', 'おおきい まちです。', 'Là thành phố lớn.']
    ],
    tipVi:
      'Đặt trước danh từ: tính từ な phải giữ な (親切な 人), tính từ い giữ nguyên い (高い 山).'
  }),
  'g8-4': makeKaiwa({
    id: 'g8-4',
    lessonId: 8,
    situationVi: 'Đánh giá ưu và nhược điểm của đồ ăn và căn phòng mới',
    turns: [
      [
        '高橋',
        'A',
        '新しい 部屋は どうですか。',
        'あたらしい へやは どうですか。',
        'Căn phòng mới thế nào?'
      ],
      [
        'リン',
        'B',
        'ちょっと 狭いですが、とても きれいです。',
        'ちょっと せまいですが、とても きれいです。',
        'Hơi hẹp nhưng rất sạch đẹp.',
        '狭いですが'
      ],
      [
        '高橋',
        'A',
        '駅前の すし屋には 行きましたか。',
        'えきまえの すしやには いきましたか。',
        'Bạn đã đi quán sushi trước ga chưa?'
      ],
      [
        'リン',
        'B',
        'はい。おいしいですが、少し 高いですね。',
        'はい。おいしいですが、すこし たかいですね。',
        'Rồi. Ngon nhưng hơi đắt nhỉ.',
        'おいしいですが'
      ]
    ],
    substitutions: ['忙しいですが、おもしろいです', '便利ですが、複雑です', '古いですが、広いです'],
    promptJa: '日本語の 勉強は どうですか。',
    promptVi: 'Việc học tiếng Nhật thế nào?',
    ideas: [
      [
        '難しいですが',
        '難しいですが、おもしろいです。',
        'むずかしいですが、おもしろいです。',
        'Khó nhưng thú vị.'
      ],
      [
        '大変ですが',
        '大変ですが、楽しいです。',
        'たいへんですが、たのしいです。',
        'Vất vả nhưng vui.'
      ]
    ],
    tipVi: 'Dùng 〜ですが (hoặc 〜いですが) ở cuối vế 1 để nối hai ý tương phản.'
  })
};
