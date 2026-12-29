import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';
import { CURATED_GRAMMAR_KAIWA_L13_B } from './grammar-kaiwa-l13-part2';

const CURATED_GRAMMAR_KAIWA_L13_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g13-1': buildKaiwaEntry({
    grammarId: 'g13-1',
    lessonId: 13,
    situationVi: 'Hỏi nhau muốn có món quà gì dịp sinh nhật',
    turns: [
      [
        '佐藤',
        'A',
        'ミラーさん、誕生日に 何が ほしいですか。',
        'みらーさん、たんじょうびに なにが ほしいですか。',
        'Anh Miller ơi, sinh nhật anh muốn có gì thế?',
        '何が ほしいですか'
      ],
      [
        'ミラー',
        'B',
        '新しい カメラが ほしいです。旅行で 使いたいです。',
        'あたらしい かめらが ほしいです。りょこうで つかいたいです。',
        'Tôi muốn có một cái máy ảnh mới. Tôi muốn dùng khi đi du lịch.',
        'カメラが ほしいです'
      ],
      [
        '佐藤',
        'A',
        'いいですね。車も ほしいですか。',
        'いいですね。くるまも ほしいですか。',
        'Hay nhỉ. Anh có muốn có ô tô không?'
      ],
      [
        'ミラー',
        'B',
        'いいえ、車は 今は ほしくないです。駐車場が 高いですから。',
        'いいえ、くるまは いまは ほしくないです。ちゅうしゃじょうが たかいですから。',
        'Không, ô tô thì bây giờ tôi chưa muốn. Vì phí gửi xe đắt lắm.',
        'ほしくないです'
      ]
    ],
    substitutions: ['新しい パソコンが ほしいです', '広い 部屋が ほしいです', '時間が ほしいです'],
    replyJa: 'いま いちばん 何が ほしいですか。',
    replyVi: 'Bây giờ bạn muốn có cái gì nhất?',
    ideas: [
      [
        '新しい パソコン',
        '新しい パソコンが ほしいです。',
        'あたらしい ぱそこんが ほしいです。',
        'Tôi muốn có máy tính mới.'
      ],
      [
        '時間と お金',
        '時間と お金が ほしいです。',
        'じかんと おかねが ほしいです。',
        'Tôi muốn có thời gian và tiền.'
      ],
      [
        '広い 部屋',
        '広い 部屋が ほしいです。',
        'ひろい へやが ほしいです。',
        'Tôi muốn có căn phòng rộng.'
      ]
    ],
    tipVi: 'Đối tượng muốn sở hữu đi với trợ từ が; phủ định chia như tính từ い: ほしくないです.'
  }),
  'g13-2': buildKaiwaEntry({
    grammarId: 'g13-2',
    lessonId: 13,
    situationVi: 'Rủ đồng nghiệp đi ăn tối sau giờ làm',
    turns: [
      [
        'カリナ',
        'A',
        'おなかが すきましたね。何が 食べたいですか。',
        'おなかが すきましたね。なにが たべたいですか。',
        'Đói bụng rồi nhỉ. Anh muốn ăn gì thế?',
        '食べたいですか'
      ],
      [
        '山田',
        'B',
        'あつい ラーメンが 食べたいです！カリナさんは？',
        'あつい らーめんが たべたいです！かりなさんは？',
        'Tôi muốn ăn ramen nóng! Còn chị Karina?',
        '食べたいです'
      ],
      [
        'カリナ',
        'A',
        'わたしは おすしを 食べたいです。今日は 早く 帰りたいですし。',
        'わたしは おすしを たべたいです。きょうは はやく かえりたいですし。',
        'Tôi muốn ăn sushi. Hôm nay tôi cũng muốn về sớm nữa.',
        '帰りたいです'
      ],
      [
        '山田',
        'B',
        'じゃ、駅の 前の 店へ 行きましょう。とても おいしいですよ。',
        'じゃ、えきの まえの みせへ いきましょう。とても おいしいですよ。',
        'Vậy mình qua quán trước ga đi. Ngon lắm đấy.'
      ]
    ],
    substitutions: ['沖縄へ 行きたいです', '映画を 見たいです', 'コーヒーを 飲みたいです'],
    replyJa: '次の 休みに 何を したいですか。',
    replyVi: 'Ngày nghỉ tới bạn muốn làm gì?',
    ideas: [
      ['沖縄へ 行く', '沖縄へ 行きたいです。', 'おきなわへ いきたいです。', 'Tôi muốn đi Okinawa.'],
      [
        '家で 寝る',
        '家で ゆっくり 寝たいです。',
        'いえで ゆっくり ねたいです。',
        'Tôi muốn ngủ thoải mái ở nhà.'
      ],
      [
        'おいしい 料理を 食べる',
        'おいしい 日本料理を 食べたいです。',
        'おいしい にほんりょうりを たべたいです。',
        'Tôi muốn ăn món Nhật ngon.'
      ]
    ],
    tipVi: 'Bỏ ます của động từ rồi gắn たいです; tân ngữ có thể dùng を hoặc が.'
  }),
  'g13-3': buildKaiwaEntry({
    grammarId: 'g13-3',
    lessonId: 13,
    situationVi: 'Kể lại chuyến đi chơi cuối tuần và rủ đi bảo tàng',
    turns: [
      [
        '田中',
        'A',
        'ミラーさん、週末は どこへ 行きましたか。',
        'みらーさん、しゅうまつは どこへ いきましたか。',
        'Anh Miller, cuối tuần anh đã đi đâu thế?'
      ],
      [
        'ミラー',
        'B',
        '神戸へ インド料理を 食べに 行きました。おいしかったですよ。',
        'こうべへ いんどりょうりを たべに いきました。おいしかったですよ。',
        'Tôi đi Kobe để ăn món Ấn Độ. Ngon lắm đấy.',
        '食べに 行きました'
      ],
      [
        '田中',
        'A',
        'いいですね。わたしは デパートへ 買い物に 行きました。',
        'いいですね。わたしは でぱーとへ かいものに いきました。',
        'Hay quá. Tôi thì đi trung tâm thương mại mua sắm.',
        '買い物に 行きました'
      ],
      [
        'ミラー',
        'B',
        'じゃ、来週 美術館へ 絵を 見に 行きませんか。',
        'じゃ、らいしゅう びじゅつかんへ えを みに いきませんか。',
        'Vậy tuần sau đi bảo tàng mỹ thuật xem tranh cùng tôi không?',
        '見に 行きませんか'
      ]
    ],
    substitutions: [
      'デパートへ 買い物に 行きます',
      '日本へ 勉強に 来ました',
      '公園へ 散歩に 行きます'
    ],
    replyJa: 'あした どこかへ 何か しに 行きますか。',
    replyVi: 'Ngày mai bạn có đi đâu để làm gì không?',
    ideas: [
      [
        '買い物に 行く',
        'デパートへ 買い物に 行きます。',
        'でぱーとへ かいものに いきます。',
        'Tôi đi trung tâm thương mại để mua sắm.'
      ],
      [
        '本を 借りに 行く',
        '図書館へ 本を 借りに 行きます。',
        'としょかんへ ほんを かりに いきます。',
        'Tôi đi thư viện để mượn sách.'
      ],
      [
        '食べに 行く',
        '友達と ラーメンを 食べに 行きます。',
        'ともだちと らーめんを たべに いきます。',
        'Tôi đi ăn ramen với bạn.'
      ]
    ],
    tipVi: 'Mục đích chuyến đi đặt trước に bằng V(bỏ ます) hoặc danh từ hành động (買い物, 勉強).'
  })
};

export const CURATED_GRAMMAR_KAIWA_L13: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L13_A,
  ...CURATED_GRAMMAR_KAIWA_L13_B
};
