import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L09_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g9-1': makeKaiwa({
    id: 'g9-1',
    lessonId: 9,
    situationVi: 'Rủ đi xem phim và hỏi khả năng hiểu tiếng Nhật',
    turns: [
      [
        '鈴木',
        'A',
        'ミラーさん、きょう 日本語の 映画に 行きませんか。',
        'みらーさん、きょう にほんごの えいがに いきませんか。',
        'Anh Miller, hôm nay đi xem phim Nhật không?'
      ],
      [
        'ミラー',
        'B',
        'すみません、きょうは 用事が ありますから、早く 帰ります。',
        'すみません、きょうは ようじが ありますから、はやく かえります。',
        'Xin lỗi, hôm nay tôi có việc bận nên về sớm.',
        '用事が あります'
      ],
      [
        '鈴木',
        'A',
        'そうですか。じゃあ、また 今度。映画の 日本語が わかりますか。',
        'そうですか。じゃあ、また こんど。えいがの にほんごが わかりますか。',
        'Vậy à. Thế để lần sau nhé. Anh hiểu tiếng Nhật trong phim không?',
        '日本語が わかります'
      ],
      [
        'ミラー',
        'B',
        'はい、だいたい わかりますよ。字幕が ありますから。',
        'はい、だいたい わかりますよ。じまくが ありますから。',
        'Có, hiểu đại khái đấy. Vì có phụ đề.'
      ]
    ],
    substitutions: ['時間が あります', 'お金が あまり ありません', 'ひらがなが わかります'],
    promptJa: 'あしたの 夜、時間が ありますか。',
    promptVi: 'Tối mai bạn có thời gian không?',
    ideas: [
      ['あります', 'はい、時間が あります。', 'はい、じかんが あります。', 'Có, tôi có thời gian.'],
      [
        '用事が あります',
        'すみません、用事が あります。',
        'すみません、ようじが あります。',
        'Xin lỗi, tôi có việc bận.'
      ]
    ],
    tipVi: 'Động từ あります (có) và わかります (hiểu) luôn dùng trợ từ が thay vì を.'
  }),
  'g9-2': makeKaiwa({
    id: 'g9-2',
    lessonId: 9,
    situationVi: 'Trò chuyện về món ăn yêu thích và năng khiếu',
    turns: [
      [
        '木村',
        'A',
        'カリナさんは イタリア料理が 好きですか。',
        'かりなさんは いたりありょうりが すきですか。',
        'Chị Karina có thích món Ý không?',
        'イタリア料理が 好き'
      ],
      [
        'カリナ',
        'B',
        'はい、大好きです！パスタも ピザも 好きです。',
        'はい、だいすきです！ぱすたも ぴざも すきです。',
        'Vâng, thích lắm! Mì Ý hay pizza đều thích.'
      ],
      [
        '木村',
        'A',
        'カリナさんは 料理が 上手ですね。わたしは 下手ですが。',
        'かりなさんは りょうりが じょうずですね。わたしは へたですが。',
        'Chị Karina nấu ăn giỏi nhỉ. Tôi thì nấu dở.',
        '料理が 上手'
      ],
      [
        'カリナ',
        'B',
        'いいえ、まだまだです。でも 絵は 好きですよ。',
        'いいえ、まだまだです。でも えは すきですよ。',
        'Không, vẫn còn kém lắm. Nhưng vẽ tranh thì tôi thích.'
      ]
    ],
    substitutions: ['野球が 上手です', '歌が 下手です', '魚が 嫌いです'],
    promptJa: 'どんな 食べ物が 好きですか。',
    promptVi: 'Bạn thích món ăn nào?',
    ideas: [
      ['日本料理', '日本料理が 好きです。', 'にほんりょうりが すきです。', 'Tôi thích món Nhật.'],
      ['ベトナム料理', 'フォーが 好きです。', 'ふぉーが すきです。', 'Tôi thích phở.'],
      ['甘い 物', 'ケーキが 好きです。', 'けーきが すきです。', 'Tôi thích bánh kem.']
    ],
    tipVi: 'Đối tượng của 好き・嫌い・上手・下手 luôn đánh dấu bằng trợ từ が.'
  }),
  'g9-3': makeKaiwa({
    id: 'g9-3',
    lessonId: 9,
    situationVi: 'Hỏi gu thể thao và âm nhạc cụ thể',
    turns: [
      [
        'ワン',
        'A',
        'ミラーさんは どんな スポーツが 好きですか。',
        'みらーさんは どんな すぽーつが すきですか。',
        'Anh Miller thích môn thể thao nào?',
        'どんな スポーツ'
      ],
      [
        'ミラー',
        'B',
        'サッカーが 好きです。週末に よく 見ます。',
        'さっかーが すきです。しゅうまつに よく みます。',
        'Tôi thích bóng đá. Cuối tuần hay xem lắm.'
      ],
      [
        'ワン',
        'A',
        'いいですね。音楽は どんな 音楽を 聞きますか。',
        'いいですね。おんがくは どんな おんがくを ききますか。',
        'Hay nhỉ. Còn nhạc thì anh nghe loại nhạc nào?',
        'どんな 音楽'
      ],
      [
        'ミラー',
        'B',
        'クラシックを よく 聞きます。静かで いいですよ。',
        'くらしっくを よく ききます。しずかで いいですよ。',
        'Tôi hay nghe nhạc cổ điển. Nhẹ nhàng dễ chịu lắm.'
      ]
    ],
    substitutions: [
      'どんな 映画が 好きですか',
      'どんな 日本料理が 好きですか',
      'どんな 本を 読みますか'
    ],
    promptJa: 'どんな 映画が 好きですか。',
    promptVi: 'Bạn thích thể loại phim nào?',
    ideas: [
      [
        'アクション',
        'アクション映画が 好きです。',
        'あくしょんえいがが すきです。',
        'Tôi thích phim hành động.'
      ],
      [
        'アニメ',
        '日本の アニメが 好きです。',
        'にほんの あにめが すきです。',
        'Tôi thích anime Nhật.'
      ]
    ],
    tipVi:
      'どんな + N ở đây dùng để hỏi loại cụ thể trong nhóm (bóng đá, nhạc cổ điển, phim hành động).'
  })
};
