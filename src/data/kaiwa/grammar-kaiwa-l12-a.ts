import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L12_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g12-1': makeKaiwa({
    id: 'g12-1',
    lessonId: 12,
    situationVi: 'Kể lại thời tiết và chuyến đi Nara cuối tuần trước',
    turns: [
      [
        '高橋',
        'A',
        'おとといは 暇でしたか。',
        'おとといは ひまでしたか。',
        'Hôm kia bạn có rảnh không?',
        '暇でしたか'
      ],
      [
        'リン',
        'B',
        'いいえ、暇じゃ ありませんでした。でも きのうは 休みでした。',
        'いいえ、ひまじゃ ありませんでした。でも きのうは やすみでした。',
        'Không, tôi không rảnh. Nhưng hôm qua là ngày nghỉ.',
        '暇じゃ ありませんでした'
      ],
      [
        '高橋',
        'A',
        'あ、奈良へ 行きましたか。天気は どうでしたか。',
        'あ、ならへ いきましたか。てんきは どうでしたか。',
        'À, bạn đi Nara à? Thời tiết thế nào?'
      ],
      [
        'リン',
        'B',
        'きのうは 雨でした。でも 町は とても 静かでしたよ。',
        'きのうは あめでした。でも まちは とても しずかでしたよ。',
        'Hôm qua trời mưa. Nhưng thành phố yên tĩnh lắm.',
        '静かでした'
      ]
    ],
    substitutions: ['雨でした', '静かじゃ ありませんでした', '元気でした'],
    promptJa: '先週の 日曜日は 暇でしたか。',
    promptVi: 'Chủ nhật tuần trước bạn có rảnh không?',
    ideas: [
      ['暇でした', 'はい、暇でした。', 'はい、ひまでした。', 'Vâng, tôi rảnh.'],
      [
        '暇じゃなかった',
        'いいえ、暇じゃ ありませんでした。',
        'いいえ、ひまじゃ ありませんでした。',
        'Không, tôi không rảnh.'
      ]
    ],
    tipVi: 'Quá khứ danh từ và tính từ な: khẳng định でした, phủ định じゃ ありませんでした.'
  }),
  'g12-2': makeKaiwa({
    id: 'g12-2',
    lessonId: 12,
    situationVi: 'Hỏi thăm chuyến du lịch và bài thi tuần trước',
    turns: [
      [
        '山田',
        'A',
        '北海道旅行は どうでしたか。',
        'ほっかいどうりょこうは どうでしたか。',
        'Chuyến du lịch Hokkaido thế nào?'
      ],
      [
        'マイ',
        'B',
        'とても 楽しかったです！天気も よかったですよ。',
        'とても たのしかったです！てんきも よかったですよ。',
        'Vui lắm ạ! Thời tiết cũng đẹp nữa.',
        '楽しかったです'
      ],
      [
        '山田',
        'A',
        'よかったですね。あ、きょうの 試験は 難しかったですか。',
        'よかったですね。あ、きょうの しけんは むずかしかったですか。',
        'Hay quá. À, bài thi hôm nay có khó không?',
        '難しかったですか'
      ],
      [
        'マイ',
        'B',
        'いいえ、全然 難しくなかったです。',
        'いいえ、ぜんぜん むずかしくなかったです。',
        'Không, hoàn toàn không khó chút nào.',
        '難しくなかったです'
      ]
    ],
    substitutions: ['忙しかったです', 'よくなかったです', '高くなかったです'],
    promptJa: 'きのうの 天気は どうでしたか。',
    promptVi: 'Thời tiết hôm qua thế nào?',
    ideas: [
      ['よかったです', 'とても よかったです。', 'とても よかったです。', 'Rất đẹp.'],
      ['寒かったです', 'ちょっと 寒かったです。', 'ちょっと さむかったです。', 'Hơi lạnh.'],
      ['よくなかった', 'あまり よくなかったです。', 'あまり よくなかったです。', 'Không đẹp lắm.']
    ],
    tipVi:
      'Bỏ い + かったです / くなかったです (いい → よかったです / よくなかったです). Không bao giờ nói かったでした.'
  }),
  'g12-3': makeKaiwa({
    id: 'g12-3',
    lessonId: 12,
    situationVi: 'So sánh thời tiết và phương tiện đi lại giữa hai nơi',
    turns: [
      [
        'ミラー',
        'A',
        '北海道は 九州より 寒いですか。',
        'ほっかいどうは きゅうしゅうより さむいですか。',
        'Hokkaido lạnh hơn Kyushu à?',
        '九州より 寒い'
      ],
      [
        '鈴木',
        'B',
        'ええ、ずっと 寒いですよ。',
        'ええ、ずっと さむいですよ。',
        'Ừ, lạnh hơn nhiều đấy.'
      ],
      [
        'ミラー',
        'A',
        '東京は わたしの 国より 人が 多いですね。',
        'とうきょうは わたしの くにより ひとが おおいですね。',
        'Tokyo đông người hơn nước tôi nhỉ.',
        '国より 人が 多い'
      ],
      [
        '鈴木',
        'B',
        'そうですね。でも 新幹線は 飛行機より 便利ですよ。',
        'そうですね。でも しんかんせんは ひこうきより べんりですよ。',
        'Đúng vậy. Nhưng tàu Shinkansen tiện hơn máy bay đấy.',
        '飛行機より 便利'
      ]
    ],
    substitutions: ['この 車は あの 車より 大きい', '電車は バスより 速い', '冬は 秋より 寒い'],
    promptJa: 'あなたの 町は 東京より 寒いですか。',
    promptVi: 'Thành phố của bạn có lạnh hơn Tokyo không?',
    ideas: [
      [
        '東京より 寒い',
        'はい、東京より 寒いです。',
        'はい、とうきょうより さむいです。',
        'Có, lạnh hơn Tokyo.'
      ],
      [
        '東京より 暑い',
        'いいえ、東京より 暑いです。',
        'いいえ、とうきょうより あついです。',
        'Không, nóng hơn Tokyo.'
      ]
    ],
    tipVi: 'Mẫu so sánh hơn: N1 は N2 より + tính từ です (N1 có mức độ cao hơn N2).'
  })
};
