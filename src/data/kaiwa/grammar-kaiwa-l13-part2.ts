import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';

export const CURATED_GRAMMAR_KAIWA_L13_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g13-4': buildKaiwaEntry({
    grammarId: 'g13-4',
    lessonId: 13,
    situationVi: 'Hỏi thăm kỳ nghỉ và rủ nhau uống nước giờ giải lao',
    turns: [
      [
        '佐藤',
        'A',
        'キムさん、夏休みは どこか 行きましたか。',
        'きむさん、なつやすみは どこか いきましたか。',
        'Chị Kim, kỳ nghỉ hè chị có đi đâu đó không?',
        'どこか'
      ],
      [
        'キム',
        'B',
        'ええ、北海道へ 行きました。すずしくて きれいでしたよ。',
        'ええ、ほっかいどうへ いきました。すずしくて きれいでしたよ。',
        'Có, tôi đi Hokkaido. Vừa mát vừa đẹp lắm.'
      ],
      [
        '佐藤',
        'A',
        'いいなあ。あ、のどが 渇きましたね。何か 飲みませんか。',
        'いいなあ。あ、のどが かわきましたね。なにか のみませんか。',
        'Thích thật. À, khát nước rồi nhỉ. Uống cái gì đó không?',
        '何か'
      ],
      [
        'キム',
        'B',
        'いいですね。つめたい お茶を 飲みたいです。',
        'いいですね。つめたい おちゃを のみたいです。',
        'Được đấy. Tôi muốn uống trà lạnh.'
      ]
    ],
    substitutions: ['何か 食べましょう', 'どこか 遊びに 行きませんか', '何か 買いたいですね'],
    replyJa: 'のどが 渇きましたね。何か 飲みますか。',
    replyVi: 'Khát nước rồi nhỉ. Bạn uống cái gì đó không?',
    ideas: [
      [
        '何か 飲みたい',
        'はい、何か つめたい ものを 飲みたいです。',
        'はい、なにか つめたい ものを のみたいです。',
        'Vâng, tôi muốn uống thứ gì đó lạnh.'
      ],
      [
        'コーヒーを 飲む',
        'ええ、コーヒーを 飲みましょう。',
        'ええ、こーひーを のみましょう。',
        'Ừ, mình uống cà phê đi.'
      ]
    ],
    tipVi: 'Sau どこか và 何か thường lược bỏ trợ từ へ và を; dùng trong câu hỏi hoặc khẳng định.'
  }),
  'g13-5': buildKaiwaEntry({
    grammarId: 'g13-5',
    lessonId: 13,
    situationVi: 'Hỏi thăm lịch sự về gia đình người quen',
    turns: [
      [
        '佐藤',
        'A',
        '松本さん、ご家族は どちらに いらっしゃいますか。',
        'まつもとさん、ごかぞくは どちらに いらっしゃいますか。',
        'Chị Matsumoto, gia đình chị hiện ở đâu ạ?',
        'ご家族'
      ],
      [
        '松本',
        'B',
        '両親と 姉は 九州に います。',
        'りょうしんと あねは きゅうしゅうに います。',
        'Bố mẹ và chị gái tôi ở Kyushu.'
      ],
      [
        '佐藤',
        'A',
        'そうですか。ご主人は どんな お仕事を なさいますか。',
        'そうですか。ごしゅじんは どんな おしごとを なさいますか。',
        'Vậy ạ. Chồng chị làm công việc gì thế ạ?',
        'ご主人'
      ],
      [
        '松本',
        'B',
        '病院の 医者です。毎日 とても 忙しいです。',
        'びょういんの いしゃです。まいにち とても いそがしいです。',
        'Anh ấy là bác sĩ bệnh viện. Ngày nào cũng rất bận.'
      ]
    ],
    substitutions: ['ご注文', 'ご住所', 'ご旅行'],
    replyJa: 'ご主人は（ご家族は）どちらに いらっしゃいますか。',
    replyVi: 'Gia đình bạn đang ở đâu ạ?',
    ideas: [
      [
        'ハノイに います',
        '家族は ハノイに います。',
        'かぞくは はのいに います。',
        'Gia đình tôi đang ở Hà Nội.'
      ],
      [
        '大阪に います',
        '両親は 大阪に います。',
        'りょうしんは おおさかに います。',
        'Bố mẹ tôi ở Osaka.'
      ]
    ],
    tipVi:
      'Tiền tố ご gắn trước danh từ gốc Hán (ご家族, ご主人, ご注文) để nói lịch sự với người nghe.'
  })
};
