import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L08_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g8-5': makeKaiwa({
    id: 'g8-5',
    lessonId: 8,
    situationVi: 'Hỏi thăm mức độ lạnh và nhận xét bộ phim',
    turns: [
      [
        '鈴木',
        'A',
        '北海道は 今、とても 寒いですか。',
        'ほっかいどうは いま、とても さむいですか。',
        'Hokkaido bây giờ có lạnh lắm không?',
        'とても 寒い'
      ],
      [
        'ワン',
        'B',
        'ええ、とても 寒いですよ。毎日 雪です。',
        'ええ、とても さむいですよ。まいにち ゆきです。',
        'Ừ, rất lạnh đấy. Ngày nào cũng có tuyết.',
        'とても 寒い'
      ],
      [
        '鈴木',
        'A',
        'そうですか。あ、きのうの 映画は どうでしたか。',
        'そうですか。あ、きのうの えいがは どうでしたか。',
        'Vậy à. À, bộ phim hôm qua thế nào?'
      ],
      [
        'ワン',
        'B',
        'うーん、あまり おもしろくないですね。',
        'うーん、あまり おもしろくないですね。',
        'Ừm, không thú vị lắm nhỉ.',
        'あまり おもしろくない'
      ]
    ],
    substitutions: ['とても おいしいです', 'あまり 静かじゃ ありません', 'あまり 高くないです'],
    promptJa: '日本の 冬は 寒いですか。',
    promptVi: 'Mùa đông ở Nhật có lạnh không?',
    ideas: [
      ['とても 寒い', 'はい、とても 寒いです。', 'はい、とても さむいです。', 'Vâng, rất lạnh.'],
      [
        'あまり 寒くない',
        'いいえ、あまり 寒くないです。',
        'いいえ、あまり さむくないです。',
        'Không, không lạnh lắm.'
      ]
    ],
    tipVi: 'とても luôn đi với khẳng định; あまり bắt buộc đi với phủ định.'
  }),
  'g8-6': makeKaiwa({
    id: 'g8-6',
    lessonId: 8,
    situationVi: 'Hỏi thăm cuộc sống và công việc ở Nhật',
    turns: [
      [
        '中村',
        'A',
        'ナムさん、日本の 生活は どうですか。',
        'なむさん、にほんの せいかつは どうですか。',
        'Nam ơi, cuộc sống ở Nhật thế nào?',
        'どうですか'
      ],
      [
        'ナム',
        'B',
        '楽しいです。町の 人は とても 親切です。',
        'たのしいです。まちの ひとは とても しんせつです。',
        'Vui lắm ạ. Người ở đây rất thân thiện.'
      ],
      [
        '中村',
        'A',
        '会社の 仕事は どうですか。',
        'かいしゃの しごとは どうですか。',
        'Công việc ở công ty thế nào?',
        'どうですか'
      ],
      [
        'ナム',
        'B',
        'ちょっと 忙しいですが、おもしろいです。',
        'ちょっと いそがしいですが、おもしろいです。',
        'Hơi bận một chút nhưng thú vị ạ.'
      ]
    ],
    substitutions: [
      '大学の 寮は どうですか',
      '日本語の 勉強は どうですか',
      '新しい 仕事は どうですか'
    ],
    promptJa: '今の 仕事（勉強）は どうですか。',
    promptVi: 'Công việc (hoặc việc học) hiện tại của bạn thế nào?',
    ideas: [
      ['楽しいです', 'とても 楽しいです。', 'とても たのしいです。', 'Rất vui.'],
      [
        '忙しいですが',
        '忙しいですが、おもしろいです。',
        'いそがしいですが、おもしろいです。',
        'Bận nhưng thú vị.'
      ]
    ],
    tipVi:
      'Hỏi cảm nhận chung (đứng trước ですか) dùng どう; hỏi tính chất đi kèm danh từ dùng どんな + N.'
  }),
  'g8-7': makeKaiwa({
    id: 'g8-7',
    lessonId: 8,
    situationVi: 'Hỏi mô tả về một thành phố và đồng nghiệp mới',
    turns: [
      [
        'カリナ',
        'A',
        'ハノイは どんな 町ですか。',
        'はのいは どんな まちですか。',
        'Hà Nội là thành phố như thế nào?',
        'どんな 町ですか'
      ],
      [
        'ナム',
        'B',
        'にぎやかな 町です。食べ物が とても おいしいですよ。',
        'にぎやかな まちです。たべものが とても おいしいですよ。',
        'Là thành phố náo nhiệt. Đồ ăn rất ngon đấy.'
      ],
      [
        'カリナ',
        'A',
        'わあ、いいですね。あ、佐藤さんは どんな 人ですか。',
        'わあ、いいですね。あ、さとうさんは どんな ひとですか。',
        'Ồ, thích nhỉ. À, anh Sato là người như thế nào?',
        'どんな 人ですか'
      ],
      [
        'ナム',
        'B',
        'ハンサムで 親切な 人です。みんなに 人気が あります。',
        'はんさむで しんせつな ひとです。みんなに にんきが あります。',
        'Là người đẹp trai và thân thiện. Ai cũng quý.'
      ]
    ],
    substitutions: [
      '富士山は どんな 山ですか',
      '奈良は どんな 町ですか',
      'ミラーさんは どんな 人ですか'
    ],
    promptJa: 'あなたの 友達は どんな 人ですか。',
    promptVi: 'Bạn của bạn là người như thế nào?',
    ideas: [
      ['親切な 人', '親切な 人です。', 'しんせつな ひとです。', 'Là người thân thiện.'],
      [
        'おもしろい 人',
        'とても おもしろい 人です。',
        'とても おもしろい ひとです。',
        'Là người rất thú vị.'
      ]
    ],
    tipVi:
      'どんな đặt trực tiếp trước danh từ (どんな 町, どんな 人) để yêu cầu câu trả lời có tính từ.'
  }),
  'g8-8': makeKaiwa({
    id: 'g8-8',
    lessonId: 8,
    situationVi: 'Ngập ngừng suy nghĩ trước khi đưa ra đánh giá',
    turns: [
      [
        '山田',
        'A',
        '日本の 食べ物は どうですか。',
        'にほんの たべものは どうですか。',
        'Đồ ăn Nhật thế nào?'
      ],
      [
        'サントス',
        'B',
        'そうですね…、おいしいですが、ちょっと 高いですね。',
        'そうですね…、おいしいですが、ちょっと たかいですね。',
        'Để xem nào…, ngon nhưng hơi đắt nhỉ.',
        'そうですね…'
      ],
      [
        '山田',
        'A',
        '日本の 生活には 慣れましたか。',
        'にほんの せいかつには なれましたか。',
        'Anh quen cuộc sống ở Nhật chưa?'
      ],
      [
        'サントス',
        'B',
        'そうですね、だいぶ 慣れました。もう 大丈夫です。',
        'そうですね、だいぶ なれました。もう だいじょうぶです。',
        'Ừm, tôi quen nhiều rồi. Bây giờ ổn rồi.',
        'そうですね'
      ]
    ],
    substitutions: [
      'そうですね、おいしいですよ',
      'そうですね…、難しいです',
      'そうですね、少し 寒いです'
    ],
    promptJa: '日本の 電車は どうですか。',
    promptVi: 'Tàu điện ở Nhật thế nào?',
    ideas: [
      [
        '便利ですが',
        'そうですね…、便利ですが、朝は 大変です。',
        'そうですね…、べんりですが、あさは たいへんです。',
        'Để xem nào…, tiện nhưng buổi sáng đông đúc.'
      ],
      [
        'きれいです',
        'そうですね、とても きれいですよ。',
        'そうですね、とても きれいですよ。',
        'Ừm, sạch lắm đấy.'
      ]
    ],
    tipVi: 'Nói そうですね… kéo dài ở đầu câu để có nhịp suy nghĩ tự nhiên trước khi trả lời.'
  })
};
