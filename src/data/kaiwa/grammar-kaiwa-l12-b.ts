import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L12_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g12-4': makeKaiwa({
    id: 'g12-4',
    lessonId: 12,
    situationVi: 'So sánh lựa chọn giữa hai món đồ uống và hai mùa',
    turns: [
      [
        '佐藤',
        'A',
        'コーヒーと 紅茶と どちらが 好きですか。',
        'こーひーと こうちゃと どちらが すきですか。',
        'Giữa cà phê và hồng trà bạn thích cái nào hơn?',
        'どちらが 好きですか'
      ],
      [
        'ナム',
        'B',
        'どちらも 好きです。朝は コーヒーを 飲みます。',
        'どちらも すきです。あさは こーひーを のみます。',
        'Tôi thích cả hai. Buổi sáng thì uống cà phê.',
        'どちらも 好きです'
      ],
      [
        '佐藤',
        'A',
        'そうですか。じゃあ、夏と 冬と どちらが 好きですか。',
        'そうですか。じゃあ、なつと ふゆと どちらが すきですか。',
        'Vậy à. Thế giữa mùa hè và mùa đông bạn thích mùa nào hơn?',
        'どちらが 好きですか'
      ],
      [
        'ナム',
        'B',
        'うーん、冬の ほうが 好きです。暑いのは ちょっと。',
        'うーん、ふゆの ほうが すきです。あついのは ちょっと。',
        'Ừm, tôi thích mùa đông hơn. Nóng thì hơi khó chịu.',
        '冬の ほうが'
      ]
    ],
    substitutions: [
      'サッカーと 野球と どちらが',
      '新幹線と 飛行機と どちらが',
      'りんごと みかんと どちらが'
    ],
    promptJa: '夏と 冬と どちらが 好きですか。',
    promptVi: 'Giữa mùa hè và mùa đông bạn thích mùa nào hơn?',
    ideas: [
      ['夏の ほう', '夏の ほうが 好きです。', 'なつの ほうが すきです。', 'Tôi thích mùa hè hơn.'],
      [
        '冬の ほう',
        '冬の ほうが 好きです。',
        'ふゆの ほうが すきです。',
        'Tôi thích mùa đông hơn.'
      ],
      ['どちらも', 'どちらも 好きです。', 'どちらも すきです。', 'Tôi thích cả hai.']
    ],
    tipVi:
      'So sánh 2 đối tượng luôn dùng どちら; trả lời chọn 1 bên dùng 〜の ほうが, bằng nhau dùng どちらも.'
  }),
  'g12-5': makeKaiwa({
    id: 'g12-5',
    lessonId: 12,
    situationVi: 'Hỏi mùa lạnh nhất và môn thể thao thích nhất',
    turns: [
      [
        '木村',
        'A',
        'スポーツの 中で 何が いちばん 好きですか。',
        'すぽーつの なかで なにが いちばん すきですか。',
        'Trong các môn thể thao bạn thích môn nào nhất?',
        '何が いちばん'
      ],
      [
        'ワン',
        'B',
        'テニスが いちばん 好きです。毎週末 します。',
        'てにすが いちばん すきです。まいしゅうまつ します。',
        'Tôi thích quần vợt nhất. Cuối tuần nào cũng chơi.',
        'いちばん 好きです'
      ],
      [
        '木村',
        'A',
        'いいですね。日本は 1年で いつが いちばん 寒いですか。',
        'いいですね。にほんは いちねんで いつが いちばん さむいですか。',
        'Hay nhỉ. Ở Nhật trong một năm khi nào lạnh nhất?',
        'いつが いちばん'
      ],
      [
        'ワン',
        'B',
        '2月が いちばん 寒いですね。雪も 多いです。',
        'にがつが いちばん さむいですね。ゆきも おおいです。',
        'Tháng 2 lạnh nhất đấy. Tuyết cũng nhiều.'
      ]
    ],
    substitutions: [
      '日本の 都市で どこが いちばん',
      '家族で だれが いちばん',
      '季節の中で いつが いちばん'
    ],
    promptJa: '1年で いつが いちばん 好きですか。',
    promptVi: 'Trong một năm bạn thích lúc nào nhất?',
    ideas: [
      ['春', '春が いちばん 好きです。', 'はるが いちばん すきです。', 'Tôi thích mùa xuân nhất.'],
      ['秋', '秋が いちばん 好きです。', 'あきが いちばん すきです。', 'Tôi thích mùa thu nhất.'],
      [
        '12月',
        '12月が いちばん 好きです。',
        'じゅうにがつが いちばん すきです。',
        'Tôi thích tháng 12 nhất.'
      ]
    ],
    tipVi: 'So sánh nhất trong nhóm dùng N の中で (hoặc N で) + 何/どこ/だれ/いつ が いちばん.'
  }),
  'g12-6': makeKaiwa({
    id: 'g12-6',
    lessonId: 12,
    situationVi: 'Chọn mua cặp mới và chỉ chiếc ô màu đỏ',
    turns: [
      [
        'リン',
        'A',
        '新しい かばんが ほしいです。軽いのを 買いたいです。',
        'あたらしい かばんが ほしいです。かるいのを かいたいです。',
        'Tôi muốn mua cặp mới. Muốn chọn cái nhẹ ấy.',
        '軽いの'
      ],
      [
        '店員',
        'B',
        'それでしたら、こちらが おすすめです。丈夫ですよ。',
        'それでしたら、こちらが おすすめです。じょうぶですよ。',
        'Nếu vậy tôi gợi ý cái này. Bền lắm đấy.'
      ],
      [
        'リン',
        'A',
        'いいですね。あ、わたしの 傘は どれですか。',
        'いいですね。あ、わたしの かさは どれですか。',
        'Đẹp nhỉ. À, chiếc ô của tôi là cái nào vậy?'
      ],
      [
        '店員',
        'B',
        'あの 赤いのです。どうぞ。',
        'あの あかいのです。どうぞ。',
        'Là chiếc màu đỏ kia ạ. Xin gửi chị.',
        '赤いの'
      ]
    ],
    substitutions: ['甘いの', 'きれいなの', '静かなの'],
    promptJa: 'どんな かばんが ほしいですか。',
    promptVi: 'Bạn muốn chiếc cặp như thế nào? (Dùng tính từ + の)',
    ideas: [
      ['軽いの', '軽いのが いいです。', 'かるいのが いいです。', 'Cái nhẹ thì tốt.'],
      ['大きいの', '大きいのが ほしいです。', 'おおきいのが ほしいです。', 'Tôi muốn cái to.'],
      ['きれいなの', 'きれいなのが 好きです。', 'きれいなのが すきです。', 'Tôi thích cái đẹp.']
    ],
    tipVi: 'Dùng の thay cho danh từ đã nhắc trước: Aい + の (軽いの), Aな + な + の (きれいなの).'
  })
};
