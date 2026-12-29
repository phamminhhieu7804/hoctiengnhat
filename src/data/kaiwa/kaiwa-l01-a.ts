import type { GrammarKaiwaData } from '../../types/kaiwa';
import { kw } from './kaiwa-tuple-l01-06';

export const KAIWA_L01_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g1-1': kw(
    'g1-1',
    1,
    'Tự giới thiệu tên và nghề nghiệp ở công ty',
    [
      [
        'ミラー',
        'A',
        '初めまして。わたしは マイク・ミラーです。',
        'はじめまして。わたしは まいく・みらーです。',
        'Chào anh/chị. Tôi là Mike Miller.',
        'は マイク・ミラーです'
      ],
      [
        '佐藤',
        'B',
        '初めまして。佐藤です。どうぞ よろしく。',
        'はじめまして。さとうです。どうぞ よろしく。',
        'Chào anh. Tôi là Sato. Rất mong được giúp đỡ.',
        '佐藤です'
      ],
      [
        'ミラー',
        'A',
        'こちらこそ よろしく。わたしは 会社員です。',
        'こちらこそ よろしく。わたしは かいしゃいんです。',
        'Tôi cũng rất mong được giúp đỡ. Tôi là nhân viên công ty.',
        'は 会社員です'
      ],
      [
        '佐藤',
        'B',
        'わたしは 銀行員です。あ、隣の 人は 山田さんです。',
        'わたしは ぎんこういんです。あ、となりの ひとは やまださんです。',
        'Tôi là nhân viên ngân hàng. À, người bên cạnh là anh Yamada.',
        'は 銀行員です'
      ]
    ],
    ['わたしは 学生です', '山田さんは 銀行員です', 'サントスさんは ブラジル人です'],
    [
      '初めまして。お名前と お仕事は？',
      'Chào bạn. Tên và công việc của bạn là gì?',
      [
        [
          'ベトナム人 / 学生',
          'わたしは ベトナム人です。学生です。',
          'わたしは べとなむじんです。がくせいです。',
          'Tôi là người Việt Nam. Là sinh viên.'
        ],
        [
          '会社員',
          'わたしは 会社員です。',
          'わたしは かいしゃいんです。',
          'Tôi là nhân viên công ty.'
        ],
        ['エンジニア', 'わたしは エンジニアです。', 'わたしは えんじにあです。', 'Tôi là kỹ sư.']
      ],
      'Đặt は (đọc là wa) sau chủ đề N1 và kết thúc bằng N2 です.'
    ]
  ),
  'g1-2': kw(
    'g1-2',
    1,
    'Đính chính hiểu nhầm về nghề nghiệp',
    [
      [
        '山田',
        'A',
        'ミラーさんは 学生ですか。',
        'みらーさんは がくせいですか。',
        'Anh Miller là sinh viên phải không?'
      ],
      [
        'ミラー',
        'B',
        'いいえ、学生じゃ ありません。会社員です。',
        'いいえ、がくせいじゃ ありません。かいしゃいんです。',
        'Không, tôi không phải sinh viên. Tôi là nhân viên công ty.',
        'じゃ ありません'
      ],
      [
        '山田',
        'A',
        '失礼しました。サントスさんも 会社員ですか。',
        'しつれいしました。さんとすさんも かいしゃいんですか。',
        'Xin lỗi anh. Anh Santos cũng là nhân viên công ty à?'
      ],
      [
        'ミラー',
        'B',
        'はい。でも、わたしは エンジニアでは ありません。',
        'はい。でも、わたしは えんじにあでは ありません。',
        'Vâng. Nhưng tôi không phải kỹ sư.',
        'では ありません'
      ]
    ],
    ['医者じゃ ありません', '学生では ありません', '先生じゃ ありません'],
    [
      'あなたは 先生ですか。',
      'Bạn có phải là giáo viên không?',
      [
        [
          '学生',
          'いいえ、先生じゃ ありません。学生です。',
          'いいえ、せんせいじゃ ありません。がくせいです。',
          'Không, tôi không phải giáo viên. Là sinh viên.'
        ],
        [
          '会社員',
          'いいえ、先生では ありません。会社員です。',
          'いいえ、せんせいでは ありません。かいしゃいんです。',
          'Không, tôi không phải giáo viên. Là nhân viên công ty.'
        ]
      ],
      'Nói thường dùng じゃ ありません; phát biểu trang trọng dùng では ありません.'
    ]
  ),
  'g1-3': kw(
    'g1-3',
    1,
    'Hỏi thăm thông tin vị khách mới đến',
    [
      [
        'カリナ',
        'A',
        '佐藤さん、あの方は どなたですか。',
        'さとうさん、あのかたは どなたですか。',
        'Chị Sato ơi, vị kia là ai vậy?',
        'どなたですか'
      ],
      [
        '佐藤',
        'B',
        'ワットさんです。さくら大学の 先生です。',
        'わっとさんです。さくらだいがくの せんせいです。',
        'Là thầy Watt. Thầy là giáo viên ĐH Sakura.'
      ],
      [
        'カリナ',
        'A',
        'そうですか。あの子は テレサちゃんですか。',
        'そうですか。あのこは てれさちゃんですか。',
        'Vậy à. Bé kia là bé Teresa phải không?',
        'ですか'
      ],
      [
        '佐藤',
        'B',
        'はい、そうです。9歳です。',
        'はい、そうです。きゅうさいです。',
        'Vâng, đúng rồi. Bé 9 tuổi.',
        '9歳です'
      ]
    ],
    ['会社員ですか', 'おいくつですか', 'あの方は どなたですか'],
    [
      'すみません、あの方は どなたですか。',
      'Xin lỗi, vị kia là ai vậy ạ?',
      [
        ['山田先生', '山田先生です。', 'やまだせんせいです。', 'Là thầy Yamada.'],
        [
          'IMCの ミラーさん',
          'IMCの ミラーさんです。',
          'いーえむしーの みらーさんです。',
          'Là anh Miller của công ty IMC.'
        ],
        [
          '学生の カリナさん',
          '富士大学の カリナさんです。',
          'ふじだいがくの かりなさんです。',
          'Là chị Karina của ĐH Fuji.'
        ]
      ],
      'Thêm か cuối câu để hỏi; hỏi lịch sự về người dùng どなた thay cho だれ.'
    ]
  )
};
