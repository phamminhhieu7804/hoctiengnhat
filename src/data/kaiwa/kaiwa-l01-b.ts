import type { GrammarKaiwaData } from '../../types/kaiwa';
import { kw } from './kaiwa-tuple-l01-06';

export const KAIWA_L01_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g1-4': kw(
    'g1-4',
    1,
    'Làm quen với đồng nghiệp cùng nghề',
    [
      [
        'ワン',
        'A',
        'わたしは 神戸病院の 医者です。',
        'わたしは こうべびょういんの いしゃです。',
        'Tôi là bác sĩ của bệnh viện Kobe.'
      ],
      [
        'イー',
        'B',
        'あ、わたしも 医者です。よろしく お願いします。',
        'あ、わたしも いしゃです。よろしく おねがいします。',
        'À, tôi cũng là bác sĩ. Rất mong được giúp đỡ.',
        'わたしも'
      ],
      [
        'ワン',
        'A',
        'イーさんは 中国人ですか。',
        'いーさんは ちゅうごくじんですか。',
        'Chị Lee là người Trung Quốc à?'
      ],
      [
        'イー',
        'B',
        'いいえ、韓国人です。グプタさんも 研究者ですか。',
        'いいえ、かんこくじんです。ぐぷたさんも けんきゅうしゃですか。',
        'Không, tôi là người Hàn Quốc. Anh Gupta cũng là nhà nghiên cứu à?',
        'グプタさんも'
      ]
    ],
    ['わたしも 学生です', '山田さんも 銀行員です', 'マリアさんも ブラジル人です'],
    [
      'わたしは 会社員です。あなたも 会社員ですか。',
      'Tôi là nhân viên công ty. Bạn cũng là nhân viên công ty à?',
      [
        [
          'Đồng ý',
          'はい、わたしも 会社員です。',
          'はい、わたしも かいしゃいんです。',
          'Vâng, tôi cũng là nhân viên công ty.'
        ],
        [
          'Khác nghề',
          'いいえ、わたしは 学生です。',
          'いいえ、わたしは がくせいです。',
          'Không, tôi là sinh viên.'
        ]
      ],
      'Dùng も thay cho は khi chủ đề mới có cùng tính chất với câu trước.'
    ]
  ),
  'g1-5': kw(
    'g1-5',
    1,
    'Giới thiệu cơ quan và trường học đang công tác',
    [
      [
        'ミラー',
        'A',
        'カリナさんは どちらの 大学ですか。',
        'かりなさんは どちらの だいがくですか。',
        'Chị Karina học trường đại học nào vậy?'
      ],
      [
        'カリナ',
        'B',
        '富士大学の 学生です。ミラーさんは？',
        'ふじだいがくの がくせいです。みらーさんは？',
        'Tôi là sinh viên ĐH Fuji. Còn anh Miller?',
        '富士大学の 学生'
      ],
      [
        'ミラー',
        'A',
        'わたしは IMCの 社員です。',
        'わたしは いーえむしーの しゃいんです。',
        'Tôi là nhân viên của công ty IMC.',
        'IMCの 社員'
      ],
      [
        'カリナ',
        'B',
        'あ、山田さんは パワー電気の 社員ですね。',
        'あ、やまださんは ぱわーでんきの しゃいんですね。',
        'À, anh Yamada là nhân viên Điện lực Power nhỉ.',
        'パワー電気の 社員'
      ]
    ],
    ['IMCの 社員', 'さくら大学の 先生', '神戸病院の 医者'],
    [
      'どちらの 会社（学校）の 方ですか。',
      'Bạn thuộc công ty (hoặc trường học) nào?',
      [
        [
          'IMC',
          'IMCの 社員です。',
          'いーえむしーの しゃいんです。',
          'Tôi là nhân viên công ty IMC.'
        ],
        [
          '富士大学',
          '富士大学の 学生です。',
          'ふじだいがくの がくせいです。',
          'Tôi là sinh viên ĐH Fuji.'
        ],
        [
          '神戸病院',
          '神戸病院の 医者です。',
          'こうべびょういんの いしゃです。',
          'Tôi là bác sĩ bệnh viện Kobe.'
        ]
      ],
      'Cấu trúc N1(tổ chức) の N2(vai trò); tránh nói 会社の 会社員.'
    ]
  ),
  'g1-6': kw(
    'g1-6',
    1,
    'Chào hỏi gia đình hàng xóm và con nhỏ',
    [
      [
        '佐藤',
        'A',
        'こんにちは。初めまして、佐藤です。',
        'こんにちは。はじめまして、さとうです。',
        'Xin chào. Rất hân hạnh, tôi là Sato.',
        '佐藤です'
      ],
      [
        'サントス',
        'B',
        '初めまして、サントスです。佐藤さん、よろしく。',
        'はじめまして、さんとすです。さとうさん、よろしく。',
        'Rất hân hạnh, tôi là Santos. Nhờ chị Sato giúp đỡ.',
        '佐藤さん'
      ],
      [
        '佐藤',
        'A',
        'あの子は サントスさんの お子さんですか。',
        'あのこは さんとすさんの おこさんですか。',
        'Bé kia là con của anh Santos à?'
      ],
      [
        'サントス',
        'B',
        'はい、テレサちゃんです。テレサ、挨拶して。',
        'はい、てれさちゃんです。てれさ、あいさつして。',
        'Vâng, là bé Teresa. Teresa, chào cô đi con.',
        'テレサちゃん'
      ]
    ],
    ['山田さん', 'カリナさん', 'テレサちゃん'],
    [
      'お名前を 教えて ください。',
      'Hãy giới thiệu tên của bạn cho người mới gặp.',
      [
        [
          'Tự giới thiệu',
          '初めまして。田中です。',
          'はじめまして。たなかです。',
          'Rất hân hạnh. Tôi là Tanaka.'
        ],
        [
          'Gọi người đối diện',
          '佐藤さん、よろしく お願いします。',
          'さとうさん、よろしく おねがいします。',
          'Chị Sato, rất mong được giúp đỡ.'
        ]
      ],
      'Không tự gắn さん hay ちゃん vào tên mình; chỉ gắn cho người khác.'
    ]
  )
};
