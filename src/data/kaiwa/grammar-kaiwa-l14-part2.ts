import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';

export const CURATED_GRAMMAR_KAIWA_L14_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g14-5': buildKaiwaEntry({
    grammarId: 'g14-5',
    lessonId: 14,
    situationVi: 'Chủ động xách đồ và cho mượn ô khi trời mưa',
    turns: [
      [
        '田中',
        'A',
        'ミラーさん、荷物が 重そうですね。一つ 持ちましょうか。',
        'みらーさん、にもつが おもそうですね。ひとつ もちましょうか。',
        'Anh Miller, đồ trông nặng quá. Để tôi xách giúp một cái nhé?',
        '持ちましょうか'
      ],
      [
        'ミラー',
        'B',
        'すみません、お願いします。',
        'すみません、おねがいします。',
        'Xin lỗi, phiền anh giúp nhé.'
      ],
      [
        '田中',
        'A',
        '外は 雨ですね。傘を 貸しましょうか。',
        'そとは あめですね。かさを かしましょうか。',
        'Ngoài trời mưa đấy. Để tôi cho anh mượn ô nhé?',
        '貸しましょうか'
      ],
      [
        'ミラー',
        'B',
        'ええ、ありがとうございます。とても 助かります。',
        'ええ、ありがとうございます。とても たすかります。',
        'Vâng, cảm ơn anh nhiều. Đỡ quá rồi.'
      ]
    ],
    substitutions: [
      '窓を 閉めましょうか',
      '駅まで 迎えに 行きましょうか',
      'タクシーを 呼びましょうか'
    ],
    replyJa: '友達が 大きな 荷物を 持って います。何と言いますか。',
    replyVi: 'Thấy bạn đang xách nhiều đồ nặng, bạn nói gì?',
    ideas: [
      ['手伝う', '手伝いましょうか。', 'てつだいましょうか。', 'Để tôi giúp bạn nhé?'],
      [
        '荷物を 持つ',
        '荷物を 持ちましょうか。',
        'にもつを もちましょうか。',
        'Để tôi xách đồ giúp nhé?'
      ]
    ],
    tipVi: 'Chủ động đề nghị giúp người nghe dùng V(bỏ ます) + ましょうか.'
  }),
  'g14-6': buildKaiwaEntry({
    grammarId: 'g14-6',
    lessonId: 14,
    situationVi: 'Nhìn ra cửa sổ thấy tuyết rơi và xe buýt vừa tới',
    turns: [
      [
        'ワン',
        'A',
        'あ、外を 見て ください。雪が 降って いますよ。',
        'あ、そとを みて ください。ゆきが ふって いますよ。',
        'Ôi, nhìn ra ngoài xem. Tuyết đang rơi kìa.',
        '雪が 降って います'
      ],
      [
        '佐藤',
        'B',
        'ほんとうだ！風も 吹いて いますね。今日は 寒いですね。',
        'ほんとうだ！かぜも ふいて いますね。きょうは さむいですね。',
        'Thật đấy! Gió cũng đang thổi nữa. Hôm nay lạnh quá.',
        '風も 吹いて います'
      ],
      [
        'ワン',
        'A',
        'あ、あそこに バスが 来ましたよ。急ぎましょう！',
        'あ、あそこに ばすが きましたよ。いそぎましょう！',
        'À, xe buýt đến đằng kia rồi kìa. Nhanh lên thôi!',
        'バスが 来ました'
      ],
      ['佐藤', 'B', 'よかった。乗りましょう！', 'よかった。のりましょう！', 'May quá. Lên xe thôi!']
    ],
    substitutions: ['雨が 降って います', '桜が 咲いて います', '電車が 来ました'],
    replyJa: '今の 天気は どうですか。',
    replyVi: 'Thời tiết bây giờ đang thế nào?',
    ideas: [
      [
        '雨が 降る',
        '今 雨が 降って います。',
        'いま あめが ふって います。',
        'Bây giờ trời đang mưa.'
      ],
      [
        '風が 吹く',
        '強い 風が 吹いて います。',
        'つよい かぜが ふいて います。',
        'Gió đang thổi mạnh.'
      ]
    ],
    tipVi:
      'Hiện tượng tự nhiên (mưa, tuyết, gió, hoa nở) và sự việc trực quan (tàu đến) luôn đi với が.'
  }),
  'g14-7': buildKaiwaEntry({
    grammarId: 'g14-7',
    lessonId: 14,
    situationVi: 'Nhờ người bản xứ nhắc chậm lại và chỉ đường ra ga',
    turns: [
      [
        'ミラー',
        'A',
        'すみませんが、もう一度 ゆっくり 言って ください。',
        'すみませんが、もういちど ゆっくり いって ください。',
        'Xin lỗi nhưng anh vui lòng nói chậm lại một lần nữa ạ.',
        'すみませんが'
      ],
      [
        '佐藤',
        'B',
        'あ、ごめんなさい。この 道を まっすぐ 行って、右へ まがって ください。',
        'あ、ごめんなさい。この みちを まっすぐ いって、みぎへ まがって ください。',
        'À, xin lỗi nhé. Anh đi thẳng đường này rồi rẽ phải nhé.'
      ],
      [
        'ミラー',
        'A',
        'すみませんが、ここに 駅への 地図を 書いて くださいませんか。',
        'すみませんが、ここに えきへの ちずを かいて くださいませんか。',
        'Phiền anh chút ạ, anh vẽ giúp tôi bản đồ ra ga vào đây được không?',
        'すみませんが'
      ],
      [
        '佐藤',
        'B',
        'いいですよ。ちょっと 待って くださいね。',
        'いいですよ。ちょっと まって くださいね。',
        'Được chứ. Anh chờ một chút nhé.'
      ]
    ],
    substitutions: [
      '塩を 取って ください',
      '電話番号を 書いて ください',
      '駅への 道を 教えて ください'
    ],
    replyJa: '相手の 話が 速かったです。どう 頼みますか。',
    replyVi: 'Người kia nói nhanh quá. Bạn mở đầu nhờ lịch sự thế nào?',
    ideas: [
      [
        'ゆっくり 言う',
        'すみませんが、ゆっくり 言って ください。',
        'すみませんが、ゆっくり いって ください。',
        'Xin lỗi, vui lòng nói chậm lại ạ.'
      ],
      [
        'もう一度 言う',
        'すみませんが、もう一度 お願いします。',
        'すみませんが、もういちど おねがいします。',
        'Xin lỗi, vui lòng nhắc lại một lần nữa ạ.'
      ]
    ],
    tipVi: 'Đặt すみませんが trước câu nhờ vả Vて ください để lời nói lịch sự, mềm mại hơn.'
  })
};
