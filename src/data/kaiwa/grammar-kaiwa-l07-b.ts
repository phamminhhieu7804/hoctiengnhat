import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L07_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g7-4': makeKaiwa({
    id: 'g7-4',
    lessonId: 7,
    situationVi: 'Kể chuyện nhận quà và học ngoại ngữ',
    turns: [
      [
        'リン',
        'A',
        'その チョコレート、おいしそうですね。',
        'その ちょこれーと、おいしそうですね。',
        'Sô-cô-la đó trông ngon nhỉ.'
      ],
      [
        '田中',
        'B',
        'ありがとう。カリナさんに もらいました。お土産です。',
        'ありがとう。かりなさんに もらいました。おみやげです。',
        'Cảm ơn. Tôi nhận từ chị Karina đấy. Quà du lịch.',
        'カリナさんに もらいました'
      ],
      [
        'リン',
        'A',
        'いいですね。ところで 田中さんは 中国語も わかりますか。',
        'いいですね。ところで たなかさんは ちゅうごくごも わかりますか。',
        'Thích nhỉ. Nhân tiện, anh Tanaka cũng hiểu tiếng Trung à?'
      ],
      [
        '田中',
        'B',
        '少しだけ。ワンさんに 習いました。テキストは 学校から 借りました。',
        'すこしだけ。わんさんに ならいました。てきすとは がっこうから かりました。',
        'Một chút thôi. Tôi học từ anh Wang, giáo trình thì mượn từ trường.',
        '学校から 借りました'
      ]
    ],
    substitutions: ['銀行から お金を 借ります', '先生に 英語を 習います', '母に 手紙を もらいます'],
    promptJa: 'だれに 日本語を 習いますか。',
    promptVi: 'Bạn học tiếng Nhật từ ai?',
    ideas: [
      [
        '先生に 習います',
        '先生に 日本語を 習います。',
        'せんせいに にほんごを ならいます。',
        'Tôi học từ cô/thầy giáo.'
      ],
      [
        '友達に 習います',
        '日本人の 友達に 習います。',
        'にほんじんの ともだちに ならいます。',
        'Tôi học từ bạn người Nhật.'
      ]
    ],
    tipVi: 'Người cho có thể đi với に hoặc から; nếu là tổ chức (学校, 会社, 銀行) thì dùng から.'
  }),
  'g7-5': makeKaiwa({
    id: 'g7-5',
    lessonId: 7,
    situationVi: 'Hỏi đồng nghiệp đã ăn trưa và gửi báo cáo chưa',
    turns: [
      [
        '佐藤',
        'A',
        'ナムさん、もう 昼ごはんを 食べましたか。',
        'なむさん、もう ひるごはんを たべましたか。',
        'Nam ơi, bạn ăn cơm trưa chưa?',
        'もう 昼ごはんを 食べましたか'
      ],
      [
        'ナム',
        'B',
        'いいえ、まだです。これから 食べます。',
        'いいえ、まだです。これから たべます。',
        'Chưa, vẫn chưa ăn. Bây giờ tôi mới đi ăn.',
        'まだです'
      ],
      [
        '佐藤',
        'A',
        'わたしもです。あ、課長に レポートは もう 送りましたか。',
        'わたしもです。あ、かちょうに れぽーとは もう おくりましたか。',
        'Tôi cũng vậy. À, báo cáo cho trưởng phòng bạn gửi chưa?',
        'もう 送りましたか'
      ],
      [
        'ナム',
        'B',
        'はい、もう 送りました。じゃあ、一緒に 行きましょう。',
        'はい、もう おくりました。じゃあ、いっしょに いきましょう。',
        'Rồi, tôi gửi rồi. Thế mình cùng đi nhé.',
        'もう 送りました'
      ]
    ],
    substitutions: [
      'もう 荷物を 送りましたか',
      'もう 切符を 買いましたか',
      'もう 宿題を しましたか'
    ],
    promptJa: 'きょう、もう 朝ごはんを 食べましたか。',
    promptVi: 'Hôm nay bạn đã ăn sáng chưa?',
    ideas: [
      [
        'はい、食べました',
        'はい、もう 食べました。',
        'はい、もう たべました。',
        'Rồi, tôi ăn rồi.'
      ],
      [
        'いいえ、まだです',
        'いいえ、まだです。これから 食べます。',
        'いいえ、まだです。これから たべます。',
        'Chưa, bây giờ tôi mới ăn.'
      ]
    ],
    tipVi: 'Trả lời phủ định cho もう〜ましたか luôn là いいえ、まだです (không dùng ませんでした).'
  }),
  'g7-6': makeKaiwa({
    id: 'g7-6',
    lessonId: 7,
    situationVi: 'Ghé nhà đồng nghiệp chơi và mời đồ uống',
    turns: [
      [
        'ミラー',
        'A',
        'ごめんください。これ、お土産です。どうぞ。',
        'ごめんください。これ、おみやげです。どうぞ。',
        'Xin phép vào ạ. Cái này là quà ạ. Xin mời anh chị.',
        'これ、お土産です'
      ],
      [
        '山田',
        'B',
        'わあ、ありがとうございます。どうぞ 上がって ください。',
        'わあ、ありがとうございます。どうぞ あがって ください。',
        'Ôi cảm ơn anh nhiều. Mời anh vào nhà.'
      ],
      [
        'ミラー',
        'A',
        '失礼します。あ、いい においですね。',
        'しつれいします。あ、いい においですね。',
        'Xin phép ạ. À, mùi thơm quá.'
      ],
      [
        '山田',
        'B',
        'コーヒー、もう 一杯 いかがですか。',
        'こーひー、もう いっぱい いかがですか。',
        'Anh dùng thêm một tách cà phê nữa nhé?',
        'コーヒー、もう 一杯'
      ]
    ],
    substitutions: ['お茶、いかがですか', 'あした 東京 行く？', 'これ、どうぞ'],
    promptJa: '友達に「コーヒー、もう 一杯 いかがですか」と聞かれました。',
    promptVi: 'Bạn hỏi: "Dùng thêm một tách cà phê nữa nhé?"',
    ideas: [
      [
        'いただきます',
        'ありがとうございます。いただきます。',
        'ありがとうございます。いただきます。',
        'Cảm ơn, tôi xin dùng thêm.'
      ],
      ['けっこうです', 'いいえ、けっこうです。', 'いいえ、けっこうです。', 'Không, tôi đủ rồi ạ.']
    ],
    tipVi:
      'Trong hội thoại thân mật, có thể lược bỏ は/を/へ khi đã rõ; từ chối lịch sự bằng いいえ、けっこうです.'
  })
};
