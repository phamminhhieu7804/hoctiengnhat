import type { GrammarKaiwaData } from '../../types/kaiwa';
import { kw } from './kaiwa-tuple-l01-06';

export const KAIWA_L05_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g5-5': kw(
    'g5-5',
    5,
    'Hỏi ngày đến Nhật và sinh nhật của bạn mới',
    [
      [
        '山田',
        'A',
        'カリナさんは いつ 日本へ 来ましたか。',
        'かりなさんは いつ にほんへ きましたか。',
        'Chị Karina đến Nhật khi nào vậy?',
        'いつ'
      ],
      [
        'カリナ',
        'B',
        '3月 25日に 来ました。',
        'さんがつ にじゅうごにちに きました。',
        'Tôi đến vào ngày 25 tháng 3.',
        '3月 25日に'
      ],
      [
        '山田',
        'A',
        '誕生日は いつですか。',
        'たんじょうびは いつですか。',
        'Sinh nhật của chị là khi nào?',
        'いつですか'
      ],
      [
        'カリナ',
        'B',
        '7月 14日です。来月 20歳に なります。',
        'しちがつ じゅうよっかです。らいげつ はたちに なります。',
        'Ngày 14 tháng 7. Tháng sau tôi tròn 20 tuổi.'
      ]
    ],
    ['いつ 来ましたか', 'いつ 帰りますか', '誕生日は いつですか'],
    [
      'あなたの 誕生日は いつですか。',
      'Sinh nhật của bạn là khi nào?',
      [
        ['Ngày 14/7', '7月 14日です。', 'しちがつ じゅうよっかです。', 'Ngày 14 tháng 7.'],
        ['Ngày 1/5', '5月 1日です。', 'ごがつ ついたちです。', 'Ngày 1 tháng 5.']
      ],
      'Không bao giờ gắn trợ từ に sau いつ (nói いつ, không nói いつに).'
    ]
  ),
  'g5-6': kw(
    'g5-6',
    5,
    'Hỏi đường tàu điện ở sân ga',
    [
      [
        'ミラー',
        'A',
        'すみません、この 電車は 甲子園へ 行きますか。',
        'すみません、この でんしゃは こうしえんへ いきますか。',
        'Xin lỗi, chuyến tàu này có đi Koshien không?'
      ],
      [
        '駅員',
        'B',
        'いいえ、次の 普通ですよ。',
        'いいえ、つぎの ふつうですよ。',
        'Không, chuyến tàu thường tiếp theo cơ đấy.',
        'ですよ'
      ],
      [
        'ミラー',
        'A',
        'そうですか。何番線ですか。',
        'そうですか。なんばんせんですか。',
        'Vậy à. Ở sân ga số mấy vậy?'
      ],
      [
        '駅員',
        'B',
        '5番線です。あと 3分で 来ますよ。',
        'ごばんせんです。あと さんぷんで きますよ。',
        'Sân ga số 5 ạ. 3 phút nữa là tàu tới đấy.',
        '来ますよ'
      ]
    ],
    ['次の 普通ですよ', '5番線ですよ', 'あした テストが ありますよ'],
    [
      'すみません、明日の 会議は 何時ですか。',
      'Xin lỗi, cuộc họp ngày mai mấy giờ vậy? (Nhấn thông tin mới)',
      [
        [
          '10 giờ đấy',
          '10時ですよ。忘れないで くださいね。',
          'じゅうじですよ。わすれないで くださいね。',
          '10 giờ đấy nhé. Đừng quên nha.'
        ],
        [
          'Sân ga số 5',
          'いいえ、5番線ですよ。',
          'いいえ、ごばんせんですよ。',
          'Không, ở sân ga số 5 cơ đấy.'
        ]
      ],
      'Dùng 〜よ cuối câu khi cung cấp thông tin mà người nghe chưa biết.'
    ]
  ),
  'g5-7': kw(
    'g5-7',
    5,
    'Trò chuyện về thời tiết đầu giờ làm',
    [
      [
        '佐藤',
        'A',
        'きょうは とても 暑いですね。',
        'きょうは とても あついですね。',
        'Hôm nay nóng quá nhỉ.'
      ],
      [
        '山田',
        'B',
        'ええ、そうですね。夏が 来ましたね。',
        'ええ、そうですね。なつが きましたね。',
        'Ừ, đúng vậy nhỉ. Mùa hè tới rồi.',
        'そうですね'
      ],
      [
        '佐藤',
        'A',
        'あしたは 日曜日ですね。',
        'あしたは にちようびですね。',
        'Ngày mai là Chủ Nhật rồi nhỉ.'
      ],
      [
        '山田',
        'B',
        'そうですね。よく 休みましょう。',
        'そうですね。よく やすみましょう。',
        'Đúng thế nhỉ. Nghỉ ngơi cho khỏe nhé.',
        'そうですね'
      ]
    ],
    ['ええ、そうですね', 'はい、そうですね', 'ほんとうに そうですね'],
    [
      '日本語の 勉強は おもしろいですね。',
      'Học tiếng Nhật thú vị quá nhỉ.',
      [
        ['Tán thành', 'ええ、そうですね。', 'ええ、そうですね。', 'Ừ, đúng vậy nhỉ.'],
        [
          'Đồng tình mạnh',
          'はい、そうですね。でも 少し 難しいです。',
          'はい、そうですね。でも すこし むずかしいです。',
          'Vâng, đúng thế. Nhưng hơi khó một chút.'
        ]
      ],
      'Đồng tình với nhận xét 〜ですね dùng そうですね (khác với そうですか tiếp nhận tin mới).'
    ]
  )
};
