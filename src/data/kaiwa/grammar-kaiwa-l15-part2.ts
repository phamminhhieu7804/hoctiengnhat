import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';

export const CURATED_GRAMMAR_KAIWA_L15_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g15-4': buildKaiwaEntry({
    grammarId: 'g15-4',
    lessonId: 15,
    situationVi: 'Vào quán cà phê nghỉ chân và hỏi đường về',
    turns: [
      [
        '田中',
        'A',
        'ちょっと 疲れましたね。喫茶店に 入って 休みましょう。',
        'ちょっと つかれましたね。きっさてんに はいって やすみましょう。',
        'Hơi mệt rồi nhỉ. Mình vào quán cà phê nghỉ chút đi.',
        '喫茶店に 入って'
      ],
      [
        'カリナ',
        'B',
        'いいですね。あの 窓の 近くの いすに 座っても いいですか。',
        'いいですね。あの まどの ちかくの いすに すわっても いいですか。',
        'Được đấy. Tôi ngồi vào chiếc ghế gần cửa sổ kia được không?',
        'いすに 座っても'
      ],
      [
        '田中',
        'A',
        'どうぞ。あ、カリナさんの ご家族は 東京に 住んで いますか。',
        'どうぞ。あ、かりなさんの ごかぞくは とうきょうに すんで いますか。',
        'Mời chị. À, gia đình chị Karina có sống ở Tokyo không?',
        '東京に 住んで'
      ],
      [
        'カリナ',
        'B',
        'いいえ、インドネシアの 静かな 町に 住んで います。',
        'いいえ、いんどねしあの しずかな まちに すんで います。',
        'Không, gia đình tôi sống ở một thị trấn yên tĩnh ở Indonesia.'
      ]
    ],
    substitutions: ['部屋に 入ります', 'バスに 乗ります', '静かな 町に 住んで います'],
    replyJa: 'ご両親は 今 どこに 住んで いますか。',
    replyVi: 'Bố mẹ bạn hiện đang sống ở đâu?',
    ideas: [
      [
        'ハノイに 住む',
        'ハノイに 住んで います。',
        'はのいに すんで います。',
        'Đang sống ở Hà Nội.'
      ],
      [
        '静かな 町に 住む',
        '海が 近い 静かな 町に 住んで います。',
        'うみが ちかい しずかな まちに すんで います。',
        'Đang sống ở thị trấn yên tĩnh gần biển.'
      ]
    ],
    tipVi:
      'Động từ 入ります, 乗ります, 座ります, 住みます dùng に để chỉ nơi chủ ngữ tồn tại sau động tác.'
  }),
  'g15-5': buildKaiwaEntry({
    grammarId: 'g15-5',
    lessonId: 15,
    situationVi: 'Nhắc chỗ đỗ xe và chỗ để hành lý tại tòa nhà',
    turns: [
      [
        '受付',
        'A',
        'すみません、ビルの 前に 車を 止めては いけません。',
        'すみません、びるの まえに くるまを とめては いけません。',
        'Xin lỗi, anh không được đỗ xe ở trước tòa nhà ạ.',
        'ビルの 前に 車を 止めて'
      ],
      [
        '松本',
        'B',
        '失礼しました。どこに 止めますか。',
        'しつれいしました。どこに とめますか。',
        'Tôi xin lỗi. Tôi đỗ ở đâu được ạ?'
      ],
      [
        '受付',
        'A',
        '地下の 駐車場に 止めて ください。荷物も 机の 横に 置いて いいですよ。',
        'ちかの ちゅうしゃじょうに とめて ください。にもつも つくえの よこに おいて いいですよ。',
        'Xin anh đỗ ở bãi xe tầng hầm. Hành lý cũng để cạnh bàn được ạ.',
        '机の 横に 置いて'
      ],
      [
        '松本',
        'B',
        'ありがとうございます。すぐ 止めて きます。',
        'ありがとうございます。すぐ とめて きます。',
        'Cảm ơn chị. Tôi ra đỗ ngay rồi quay lại.'
      ]
    ],
    substitutions: [
      '机の 上に 荷物を 置きます',
      '箱の 中に 手紙を 入れます',
      'ノートに 名前を 書きます'
    ],
    replyJa: 'この 荷物は どこに 置きますか。',
    replyVi: 'Hành lý này tôi để ở đâu ạ?',
    ideas: [
      [
        '机の 上に 置く',
        '机の 上に 置いて ください。',
        'つくえの うえに おいて ください。',
        'Xin để lên trên bàn.'
      ],
      [
        '箱に 入れる',
        'この 箱に 入れて ください。',
        'この はこに いれて ください。',
        'Xin cho vào trong hộp này.'
      ]
    ],
    tipVi:
      'Với 置きます, 止めます, 入れます, 書きます, trợ từ に chỉ nơi tân ngữ N2 nằm lại sau hành động.'
  })
};
