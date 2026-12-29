import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L07_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g7-1': makeKaiwa({
    id: 'g7-1',
    lessonId: 7,
    situationVi: 'Nói về công cụ ăn uống và viết báo cáo',
    turns: [
      [
        '木村',
        'A',
        'ミラーさんは いつも はしで ごはんを 食べますか。',
        'みらーさんは いつも はしで ごはんを たべますか。',
        'Anh Miller lúc nào cũng ăn cơm bằng đũa à?',
        'はしで'
      ],
      [
        'ミラー',
        'B',
        'はい、日本料理は はしで 食べます。でも ステーキは ナイフと フォークで 食べます。',
        'はい、にほんりょうりは はしで たべます。でも すてーきは ないふと ふぉーくで たべます。',
        'Vâng, món Nhật tôi ăn bằng đũa. Nhưng bít tết thì ăn bằng dao và nĩa.',
        'ナイフと フォークで'
      ],
      [
        '木村',
        'A',
        'なるほど。会社の レポートも 日本語で 書きますか。',
        'なるほど。かいしゃの れぽーとも にほんごで かきますか。',
        'Ra vậy. Báo cáo của công ty anh cũng viết bằng tiếng Nhật à?',
        '日本語で'
      ],
      [
        'ミラー',
        'B',
        'はい、パソコンで 書きます。まだ ちょっと 遅いですが。',
        'はい、ぱそこんで かきます。まだ ちょっと おそいですが。',
        'Vâng, tôi gõ bằng máy tính. Dù vẫn còn hơi chậm.',
        'パソコンで'
      ]
    ],
    substitutions: ['スプーンで 食べます', 'ボールペンで 書きます', '英語で 話します'],
    promptJa: 'ふだん 何で メールを 書きますか。',
    promptVi: 'Bình thường bạn viết email bằng gì?',
    ideas: [
      ['スマホで', 'スマホで 書きます。', 'すまほで かきます。', 'Tôi viết bằng điện thoại.'],
      ['パソコンで', 'パソコンで 書きます。', 'ぱそこんで かきます。', 'Tôi viết bằng máy tính.'],
      ['英語で', '英語で 書きます。', 'えいごで かきます。', 'Tôi viết bằng tiếng Anh.']
    ],
    tipVi: 'Trợ từ で đặt ngay sau công cụ hoặc ngôn ngữ dùng để thực hiện hành động.'
  }),
  'g7-2': makeKaiwa({
    id: 'g7-2',
    lessonId: 7,
    situationVi: 'Hỏi cách nói một từ sang ngôn ngữ khác',
    turns: [
      [
        'ナム',
        'A',
        'すみません、「おつかれさまです」は 英語で 何ですか。',
        'すみません、「おつかれさまです」は えいごで なんですか。',
        'Xin lỗi, "otsukaresama desu" trong tiếng Anh là gì vậy?',
        '英語で 何ですか'
      ],
      [
        'ミラー',
        'B',
        'そうですね、だいたい “Good work” です。',
        'そうですね、だいたい “Good work” です。',
        'Để xem nào, đại khái là "Good work".'
      ],
      [
        'ナム',
        'A',
        'なるほど。「Cảm ơn」は 日本語で 何ですか。',
        'なるほど。「Cảm ơn」は にほんごで なんですか。',
        'Ra vậy. Thế "Cảm ơn" trong tiếng Nhật là gì?',
        '日本語で 何ですか'
      ],
      [
        'ミラー',
        'B',
        '「ありがとう」です。ていねいに 言うと「ありがとうございます」ですね。',
        '「ありがとう」です。ていねいに いうと「ありがとうございます」ですね。',
        'Là "arigatou". Nói lịch sự thì là "arigatou gozaimasu".'
      ]
    ],
    substitutions: [
      '「ありがとう」は 英語で',
      '「さようなら」は ベトナム語で',
      '「Xin lỗi」は 日本語で'
    ],
    promptJa: '「こんにちは」は 英語で 何ですか。',
    promptVi: '"Konnichiwa" trong tiếng Anh là gì?',
    ideas: [
      ['Hello', '“Hello” です。', '“Hello” です。', 'Là "Hello".'],
      [
        'ベトナム語で',
        'ベトナム語で 「Xin chào」 です。',
        'べとなむごで 「Xin chào」 です。',
        'Trong tiếng Việt là "Xin chào".'
      ]
    ],
    tipVi: 'Dùng 「Từ」は 〜語で 何ですか để hỏi cách nói tương đương ở ngôn ngữ khác.'
  }),
  'g7-3': makeKaiwa({
    id: 'g7-3',
    lessonId: 7,
    situationVi: 'Tặng quà sinh nhật và cho đồng nghiệp mượn sách',
    turns: [
      [
        '山田',
        'A',
        'きのう 木村さんの 誕生日でしたね。',
        'きのう きむらさんの たんじょうびでしたね。',
        'Hôm qua là sinh nhật chị Kimura nhỉ.'
      ],
      [
        '佐藤',
        'B',
        'はい、わたしは 木村さんに 花を あげました。',
        'はい、わたしは きむらさんに はなを あげました。',
        'Vâng, tôi đã tặng hoa cho chị Kimura.',
        '木村さんに 花を あげました'
      ],
      [
        '山田',
        'A',
        'いいですね。あ、イーさんに 日本語の 本を 貸しましたか。',
        'いいですね。あ、いーさんに にほんごの ほんを かしましたか。',
        'Hay nhỉ. À, chị cho chị Lee mượn sách tiếng Nhật chưa?',
        'イーさんに'
      ],
      [
        '佐藤',
        'B',
        'はい、きょうの 朝 貸しました。ときどき 漢字も 教えます。',
        'はい、きょうの あさ かしました。ときどき かんじも おしえます。',
        'Rồi, sáng nay tôi cho mượn rồi. Thỉnh thoảng tôi cũng dạy cả chữ Hán.',
        '教えます'
      ]
    ],
    substitutions: ['友達に CDを 貸します', '母に 花を あげます', '後輩に 仕事を 教えます'],
    promptJa: '誕生日に 友達に 何を あげますか。',
    promptVi: 'Sinh nhật bạn bè bạn thường tặng gì?',
    ideas: [
      [
        '花を あげます',
        '友達に 花を あげます。',
        'ともだちに はなを あげます。',
        'Tôi tặng hoa cho bạn.'
      ],
      ['ケーキを あげます', 'ケーキを あげます。', 'けーきを あげます。', 'Tôi tặng bánh kem.'],
      [
        '本を 貸します',
        'おもしろい 本を 貸します。',
        'おもしろい ほんを かします。',
        'Tôi cho mượn sách hay.'
      ]
    ],
    tipVi: 'Với あげます / 貸します / 教えます, người nhận luôn đi với に (không dùng から).'
  })
};
