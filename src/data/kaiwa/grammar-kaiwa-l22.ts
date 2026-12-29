import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwa } from './kaiwa-entry-helper';

export const CURATED_GRAMMAR_KAIWA_L22: Readonly<Record<string, GrammarKaiwaData>> = {
  'g22-1': buildKaiwa(
    'g22-1',
    22,
    'Xem ảnh du lịch và giới thiệu người trong phòng',
    [
      [
        '木村',
        'A',
        'わあ、きれいな 写真ですね。どこで 撮りましたか。',
        'わあ、きれいな しゃしん ですね。どこで とりましたか。',
        'Ồ, bức ảnh đẹp quá. Anh chụp ở đâu vậy?'
      ],
      [
        'ミラー',
        'B',
        'これは 先月 わたしが 京都で 撮った 写真です。',
        'これは せんげつ わたしが きょうとで とった しゃしんです。',
        'Đây là ảnh tôi chụp ở Kyoto tháng trước.',
        'わたしが 京都で 撮った 写真'
      ],
      [
        '木村',
        'A',
        '素敵ですね。あそこに 写って いる 人は どなたですか。',
        'すてきですね。あそこに うつって いる ひとは どなたですか。',
        'Đẹp thật. Người xuất hiện trong ảnh ở đằng kia là ai vậy?',
        '写って いる 人'
      ],
      [
        'ミラー',
        'B',
        '大学の とき 一緒に 勉強した 友達です。',
        'だいがくの とき いっしょに べんきょうした ともだちです。',
        'Là người bạn đã học cùng tôi hồi đại học.',
        '勉強した 友達'
      ]
    ],
    ['ミラーさんが 作った 料理', '本を 読んで いる 人', '駅から 近い 部屋'],
    {
      ja: 'どんな 部屋を 探して いますか。',
      vi: 'Bạn đang tìm căn phòng như thế nào?',
      ideas: [
        [
          '駅から 近い 部屋',
          '駅から 近くて、静かな 部屋が いいです。',
          'えきから ちかくて、しずかな へやが いいです。',
          'Tôi thích phòng gần ga và yên tĩnh.'
        ],
        [
          '家賃が 安い 部屋',
          '家賃が あまり 高くない 部屋を 探して います。',
          'やちんが あまり たかくない へやを さがして います。',
          'Tôi đang tìm phòng tiền thuê không đắt lắm.'
        ],
        [
          '明るい 部屋',
          '南向きで 明るい 部屋が 好きです。',
          'みなみむきで あかるい へやが すきです。',
          'Tôi thích phòng hướng nam và sáng sủa.'
        ]
      ],
      tipVi: 'Mệnh đề bổ nghĩa đứng trước danh từ ở thể thông thường. Chủ ngữ bên trong mệnh đề phụ dùng が.'
    }
  ),
  'g22-2': buildKaiwa(
    'g22-2',
    22,
    'Rủ đồng nghiệp đi ăn nhưng bị kẹt lịch hẹn',
    [
      [
        '山田',
        'A',
        '佐藤さん、きょう 仕事が 終わってから 食事に 行きませんか。',
        'さとうさん、きょう しごとが おわってから しょくじに いきませんか。',
        'Chị Sato, hôm nay tan làm đi ăn tối nhé?'
      ],
      [
        '佐藤',
        'B',
        'すみません。きょうは 友達と 映画を 見る 約束が あります。',
        'すみません。きょうは ともだちと えいがを みる やくそくが あります。',
        'Xin lỗi anh. Hôm nay tôi có hẹn đi xem phim với bạn.',
        '見る 約束が あります'
      ],
      [
        '山田',
        'A',
        'そうですか。あしたの 昼は どうですか。',
        'そうですか。あしたの ひるは どうですか。',
        'Vậy à. Trưa mai thì sao?'
      ],
      [
        '佐藤',
        'B',
        'あしたは 市役所へ 行く 用事が ありますから、金曜日なら 大丈夫です。',
        'あしたは しやくしょへ いく ようじが ありますから、きんようびなら だいじょうぶです。',
        'Mai tôi có việc phải lên ủy ban thành phố nên thứ Sáu thì được.',
        '行く 用事が あります'
      ]
    ],
    ['朝ごはんを 食べる 時間', '友達と 会う 約束', '銀行へ 行く 用事'],
    {
      ja: 'あしたは 暇ですか。何か 予定が ありますか。',
      vi: 'Ngày mai bạn có rảnh không? Có kế hoạch gì chưa?',
      ideas: [
        [
          '映画を見る 約束',
          '友達と 映画を 見る 約束が あります。',
          'ともだちと えいがを みる やくそくが あります。',
          'Tôi có hẹn xem phim với bạn.'
        ],
        [
          '市役所へ 行く 用事',
          '午前中に 市役所へ 行く 用事が あります。',
          'ごぜんちゅうに しやくしょへ いく ようじが あります。',
          'Buổi sáng tôi có việc phải lên ủy ban.'
        ],
        [
          'テレビを 見る 時間',
          '忙しくて、テレビを 見る 時間も ありません。',
          'いそがしくて、てれびを みる じかんも ありません。',
          'Bận quá nên đến thời gian xem tivi cũng không có.'
        ]
      ],
      tipVi: 'Dùng Vる (thể từ điển) đặt trước 時間, 約束 hoặc 用事 để nói rõ hành động.'
    }
  ),
  'g22-3': buildKaiwa(
    'g22-3',
    22,
    'Đi xem phòng thuê cùng nhân viên bất động sản',
    [
      [
        '店員',
        'A',
        'こちらの 部屋は いかがですか。南向きで 明るいですよ。',
        'こちらの へやは いかがですか。みなみむきで あかるいですよ。',
        'Anh thấy căn phòng này thế nào? Hướng nam nên sáng sủa lắm.'
      ],
      [
        'ミラー',
        'B',
        'きれいですね。家賃は すこし 高いですが、駅に 近いですね。',
        'きれいですね。やちんは すこし たかいですが、えきに ちかいですね。',
        'Đẹp nhỉ. Tiền thuê hơi cao nhưng gần ga.'
      ],
      [
        '店員',
        'A',
        'ええ。念のため、次の 部屋も 見ましょうか。',
        'ええ。ねんのため、つぎの へやも みましょうか。',
        'Vâng. Để chắc chắn hơn, chúng ta xem thêm căn tiếp theo nhé?',
        '見ましょうか'
      ],
      [
        'ミラー',
        'B',
        'そうですね。見せて ください。',
        'そうですね。みせて ください。',
        'Vâng, cho tôi xem thêm căn đó nhé.'
      ]
    ],
    ['そろそろ 行きましょうか', 'コーヒーを 飲みましょうか', 'この 部屋に しましょうか'],
    {
      ja: 'だいぶ 歩きましたね。次の 駅で どう しますか。',
      vi: 'Mình đi bộ cũng khá lâu rồi. Đến ga tới làm gì nhỉ?',
      ideas: [
        [
          'ちょっと 休みましょうか',
          '喫茶店で ちょっと 休みましょうか。',
          'きっさてんで ちょっと やすみましょうか。',
          'Mình vào quán nghỉ một chút nhé?'
        ],
        [
          '昼ごはんを 食べましょうか',
          'そろそろ 昼ごはんを 食べましょうか。',
          'そろそろ ひるごはんを たべましょうか。',
          'Mình đi ăn trưa thôi nhỉ?'
        ],
        [
          'バスに 乗りましょうか',
          '疲れましたから、バスに 乗りましょうか。',
          'つかれましたから、ばすに のりましょうか。',
          'Mệt rồi nên mình đi xe buýt nhé?'
        ]
      ],
      tipVi: 'Vましょうか dùng khi rủ nhẹ nhàng và hỏi ý kiến người nghe cùng quyết định.'
    }
  )
};
