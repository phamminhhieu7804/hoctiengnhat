import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L10_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g10-4': makeKaiwa({
    id: 'g10-4',
    lessonId: 10,
    situationVi: 'Chỉ vị trí bưu điện và đồ trên bàn',
    turns: [
      [
        'リン',
        'A',
        'すみません、郵便局は どこに ありますか。',
        'すみません、ゆうびんきょくは どこに ありますか。',
        'Xin lỗi, bưu điện ở đâu ạ?'
      ],
      [
        '佐藤',
        'B',
        '銀行と 本屋の 間に あります。駅の 近くですよ。',
        'ぎんこうと ほんやの あいだに あります。えきの ちかくですよ。',
        'Ở giữa ngân hàng và hiệu sách. Gần nhà ga đấy.',
        '銀行と 本屋の 間'
      ],
      [
        'リン',
        'A',
        'わかりやすいですね。あ、切手も そこに ありますか。',
        'わかりやすいですね。あ、きっても そこに ありますか。',
        'Dễ tìm nhỉ. À, tem cũng có ở đó ạ?'
      ],
      [
        '佐藤',
        'B',
        'はい。あと、家の 隣の コンビニにも あります。',
        'はい。あと、いえの となりの こんびににも あります。',
        'Có. À, cửa hàng tiện lợi bên cạnh nhà cũng có đấy.',
        '家の 隣'
      ]
    ],
    substitutions: ['机の 上', 'いすの 下', '店の 前'],
    promptJa: 'あなたの 家の 隣に 何が ありますか。',
    promptVi: 'Bên cạnh nhà bạn có gì?',
    ideas: [
      ['コンビニ', 'コンビニが あります。', 'こんびにが あります。', 'Có cửa hàng tiện lợi.'],
      ['公園', '小さい 公園が あります。', 'ちいさい こうえんが あります。', 'Có công viên nhỏ.']
    ],
    tipVi:
      'Dùng N1 の + từ chỉ vị trí (上, 下, 前, 後ろ, 中, 外, 隣, 近く, 間). Riêng giữa 2 vật là A と B の 間.'
  }),
  'g10-5': makeKaiwa({
    id: 'g10-5',
    lessonId: 10,
    situationVi: 'Liệt kê vài thứ tiêu biểu trong hộp và trong cặp',
    turns: [
      [
        'マイ',
        'A',
        'その 箱の 中に 何が ありますか。',
        'その はこの なかに なにが ありますか。',
        'Trong cái hộp đó có gì vậy?'
      ],
      [
        '山田',
        'B',
        '手紙や 写真などが あります。古い 思い出です。',
        'てがみや しゃしんなどが あります。ふるい おもいでです。',
        'Có thư, ảnh và vài thứ khác. Kỷ niệm cũ đấy.',
        '手紙や 写真など'
      ],
      [
        'マイ',
        'A',
        'いいですね。かばんの 中には 何が ありますか。',
        'いいですね。かばんの なかには なにが ありますか。',
        'Hay nhỉ. Còn trong cặp có gì?'
      ],
      [
        '山田',
        'B',
        '辞書や ノートなどが あります。ちょっと 重いです。',
        'じしょや のーとなどが あります。ちょっと おもいです。',
        'Có từ điển, vở và nhiều đồ khác. Hơi nặng.',
        '辞書や ノートなど'
      ]
    ],
    substitutions: ['ベッドや テレビ', 'りんごや バナナなど', 'ペンや 消しゴムなど'],
    promptJa: 'あなたの かばんの 中に 何が ありますか。',
    promptVi: 'Trong cặp bạn có những gì? (Liệt kê vài món với や…など)',
    ideas: [
      [
        '財布や 鍵',
        '財布や 鍵などが あります。',
        'さいふや かぎなどが あります。',
        'Có ví, chìa khóa và vài thứ khác.'
      ],
      [
        '本や ノート',
        '本や ノートなどが あります。',
        'ほんや のーとなどが あります。',
        'Có sách, vở và các đồ khác.'
      ]
    ],
    tipVi: 'Khác với と (liệt kê hết), や [など] dùng khi chỉ nêu vài ví dụ tiêu biểu.'
  }),
  'g10-6': makeKaiwa({
    id: 'g10-6',
    lessonId: 10,
    situationVi: 'Hỏi tìm gia vị ở siêu thị và xác nhận món đồ',
    turns: [
      [
        'ナム',
        'A',
        'すみません、ナンプラーは ありませんか。',
        'すみません、なんぷらーは ありませんか。',
        'Xin lỗi, ở đây có nước mắm không ạ?'
      ],
      [
        '店員',
        'B',
        'ナンプラーですか。あそこの コーナーに ありますよ。',
        'なんぷらーですか。あそこの こーなーに ありますよ。',
        'Nước mắm ạ? Có ở gian hàng đằng kia đấy ạ.',
        'ナンプラーですか'
      ],
      [
        'ナム',
        'A',
        'ありがとうございます。チリソースは どこですか。',
        'ありがとうございます。ちりそーすは どこですか。',
        'Cảm ơn ạ. Tương ớt ở đâu ạ?'
      ],
      [
        '店員',
        'B',
        'チリソースですか。一番 上の 棚です。どうぞ。',
        'ちりそーすですか。いちばん うえの たなです。どうぞ。',
        'Tương ớt ạ? Ở kệ trên cùng ạ. Mời anh.',
        'チリソースですか'
      ]
    ],
    substitutions: ['電池ですか', 'しょうゆですか', 'ベトナム料理の 店ですか'],
    promptJa: '「すみません、電池は ありますか」と聞かれました。',
    promptVi: 'Khách hỏi: "Xin lỗi, ở đây có pin không?"',
    ideas: [
      [
        '場所を 案内',
        '電池ですか。2階の 右に あります。',
        'でんちですか。にかいの みぎに あります。',
        'Pin ạ? Ở bên phải tầng 2 ạ.'
      ],
      [
        'レジの 近く',
        '電池ですか。レジの 近くに ありますよ。',
        'でんちですか。れじの ちかくに ありますよ。',
        'Pin ạ? Ở gần quầy thu ngân đấy ạ.'
      ]
    ],
    tipVi: 'Lặp lại từ khóa kèm ですか để xác nhận đúng món đồ rồi chỉ vị trí rõ ràng.'
  })
};
