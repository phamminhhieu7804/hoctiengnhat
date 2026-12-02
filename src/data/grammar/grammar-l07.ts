import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L07: readonly GrammarPoint[] = [
  {
    id: 'g7-1',
    pattern: 'N (công cụ / phương tiện / ngôn ngữ) で V',
    meaningVi: 'Làm V bằng công cụ / phương tiện / ngôn ngữ N',
    explanationVi:
      'Ngoài chỉ nơi diễn ra hành động và phương tiện đi lại, trợ từ で còn đánh dấu công cụ, đồ vật hoặc ngôn ngữ được sử dụng để thực hiện động tác.',
    examples: [
      {
        ja: 'はしで ごはんを 食べます。',
        kana: 'はしで ごはんを たべます。',
        vi: 'Tôi ăn cơm bằng đũa.'
      },
      {
        ja: '日本語で レポートを 書きます。',
        kana: 'にほんごで れぽーとを かきます。',
        vi: 'Tôi viết báo cáo bằng tiếng Nhật.'
      },
      {
        ja: 'パソコンで 映画を 見ました。',
        kana: 'ぱそこんで えいがを みました。',
        vi: 'Tôi đã xem phim bằng máy tính cá nhân.'
      }
    ],
    drill: {
      promptJa: 'ナイフと フォーク（　）ステーキを 食べます。',
      promptVi: 'Tôi ăn bít tết bằng dao và nĩa.',
      options: ['を', 'に', 'で', 'へ'],
      correctIndex: 2,
      hintVi: 'Công cụ dùng để thực hiện hành động luôn gắn trợ từ で.'
    }
  },
  {
    id: 'g7-2',
    pattern: '“Từ/Câu” は 〜語 で 何ですか',
    meaningVi: '“Từ/Câu” trong tiếng ... nói là gì?',
    explanationVi:
      'Mẫu câu hỏi cách diễn đạt một từ hoặc một câu sang ngôn ngữ khác (tiếng Nhật, tiếng Anh, tiếng Việt...).',
    examples: [
      {
        ja: '「ありがとう」は 英語で 何ですか。― “Thank you”です。',
        kana: '「ありがとう」は えいごで なんですか。― “Thank you”です。',
        vi: '"Arigatou" trong tiếng Anh là gì? — Là "Thank you".'
      },
      {
        ja: '「さようなら」は ベトナム語で 何ですか。',
        kana: '「さようなら」は べとなむごで なんですか。',
        vi: '"Sayounara" trong tiếng Việt nói thế nào?'
      },
      {
        ja: '「Cảm ơn」は 日本語で 何ですか。― 「ありがとう」です。',
        kana: '「Cảm ơn」は にほんごで なんですか。― 「ありがとう」です。',
        vi: '"Cảm ơn" trong tiếng Nhật là gì? — Là "Arigatou".'
      }
    ],
    drill: {
      promptJa: '「すみません」は 英語（　）何ですか。',
      promptVi: '"Sumimasen" trong tiếng Anh là gì?',
      options: ['の', 'を', 'で', 'に'],
      correctIndex: 2,
      hintVi: 'Ngôn ngữ dùng để diễn đạt từ/câu đi với trợ từ で.'
    }
  },
  {
    id: 'g7-3',
    pattern: 'N1 (người) に N2 を あげます / 貸します / 教えます',
    meaningVi: 'Tặng / Cho mượn / Dạy N2 cho N1',
    explanationVi:
      'Nhóm động từ cho/tác động hướng ra ngoài. Trợ từ に chỉ đối tượng tiếp nhận N1 (người được nhận, người mượn, người học). Lưu ý không dùng cho わたし.',
    examples: [
      {
        ja: 'わたしは 木村さんに 花を あげました。',
        kana: 'わたしは きむらさんに はなを あげました。',
        vi: 'Tôi đã tặng hoa cho chị Kimura.'
      },
      {
        ja: 'イーさんに 本を 貸しました。',
        kana: 'いーさんに ほんを かしました。',
        vi: 'Tôi đã cho chị Lee mượn sách.'
      },
      {
        ja: '山田さんに 日本語を 教えます。',
        kana: 'やまださんに にほんごを おしえます。',
        vi: 'Tôi dạy tiếng Nhật cho anh Yamada.'
      }
    ],
    drill: {
      promptJa: 'わたしは 友達（　）CDを 貸しました。',
      promptVi: 'Tôi đã cho bạn mượn đĩa CD.',
      options: ['で', 'を', 'に', 'から'],
      correctIndex: 2,
      hintVi: 'Với động từ 貸します (cho mượn), người nhận đi với trợ từ に (không dùng から).'
    }
  },
  {
    id: 'g7-4',
    pattern: 'N1 (người/tổ chức) に(から) N2 を もらいます / 借ります / 習います',
    meaningVi: 'Nhận / Mượn / Học N2 từ N1',
    explanationVi:
      'Nhóm động từ tiếp nhận hướng vào mình. Trợ từ に hoặc から chỉ người cung cấp N1. Nếu N1 là tổ chức (công ty, trường học, ngân hàng) thì dùng から thay cho に.',
    examples: [
      {
        ja: 'わたしは カリナさんに チョコレートを もらいました。',
        kana: 'わたしは かりなさんに ちょこれーとを もらいました。',
        vi: 'Tôi đã nhận sô-cô-la từ chị Karina.'
      },
      {
        ja: '銀行から お金を 借りました。',
        kana: 'ぎんこうから おかねを かりました。',
        vi: 'Tôi đã vay tiền từ ngân hàng.'
      },
      {
        ja: 'ワンさんに 中国語を 習います。',
        kana: 'わんさんに ちゅうごくごを ならいます。',
        vi: 'Tôi học tiếng Trung từ anh Wang.'
      }
    ],
    drill: {
      promptJa: 'わたしは さくら大学（　）奨学金を もらいました。',
      promptVi: 'Tôi đã nhận học bổng từ trường Đại học Sakura.',
      options: ['へ', 'から', 'を', 'で'],
      correctIndex: 1,
      hintVi: 'Khi nơi cấp/cho là tổ chức hoặc cơ quan (trường học, ngân hàng, công ty), dùng から.'
    }
  },
  {
    id: 'g7-5',
    pattern: 'もう Vましたか',
    meaningVi: 'Đã làm V chưa? (Rồi / Chưa)',
    explanationVi:
      'もう nghĩa là "đã rồi", luôn đi với Vました trong câu hỏi và câu khẳng định. Khi phủ định trả lời いいえ、まだです (Chưa, vẫn chưa — tuyệt đối không nói Vませんでした).',
    examples: [
      {
        ja: 'もう 荷物を 送りましたか。― はい、もう 送りました。',
        kana: 'もう にもつを おくりましたか。― はい、もう おくりました。',
        vi: 'Bạn đã gửi hành lý chưa? — Rồi, tôi đã gửi rồi.'
      },
      {
        ja: 'もう 昼ごはんを 食べましたか。― いいえ、まだです。',
        kana: 'もう ひるごはんを たべましたか。― いいえ、まだです。',
        vi: 'Bạn đã ăn cơm trưa chưa? — Chưa, vẫn chưa ạ.'
      },
      {
        ja: 'もう レポートを 書きましたか。― いいえ、まだです。これから 書きます。',
        kana: 'もう れぽーとを かきましたか。― いいえ、まだです。これから かきます。',
        vi: 'Bạn đã viết báo cáo chưa? — Vẫn chưa. Bây giờ tôi mới viết.'
      }
    ],
    drill: {
      promptJa: 'もう 切符を 買いましたか。― いいえ、（　）。',
      promptVi: 'Bạn đã mua vé chưa? — Chưa, tôi vẫn chưa mua.',
      options: ['もう 買いません', 'まだです', '買いませんでした', 'まだ 買いました'],
      correctIndex: 1,
      hintVi: 'Trả lời phủ định cho câu hỏi もう〜ましたか luôn dùng いいえ、まだです.'
    }
  },
  {
    id: 'g7-6',
    pattern: 'Tỉnh lược trợ từ trong hội thoại',
    meaningVi: 'Lược bỏ trợ từ khi ngữ cảnh đã rõ',
    explanationVi:
      'Trong giao tiếp tự nhiên, một số trợ từ như を, へ có thể được lược bỏ hoặc câu trả lời rút ngắn tối đa nếu cả hai người đều hiểu rõ đối tượng được nói đến.',
    examples: [
      {
        ja: 'これ、お土産です。どうぞ。',
        kana: 'これ、おみやげです。どうぞ。',
        vi: 'Cái này là quà ạ. Xin mời anh/chị.'
      },
      {
        ja: 'コーヒー、もう 一杯 いかがですか。― いいえ、けっこうです。',
        kana: 'こーひー、もう いっぱい いかがですか。― いいえ、けっこうです。',
        vi: 'Anh dùng thêm một tách cà phê nữa nhé? — Không, tôi đủ rồi ạ.'
      },
      {
        ja: 'あした 東京（へ） 行く？― うん、行くよ。',
        kana: 'あした とうきょう（へ） いく？― うん、いくよ。',
        vi: 'Mai đi Tokyo không? — Ừ, đi chứ.'
      }
    ],
    drill: {
      promptJa: 'Khi chủ nhà mời 「もう 一杯 いかがですか」, câu từ chối lịch sự là:',
      promptVi: 'Chọn câu giao tiếp chuẩn trong Bài 7.',
      options: ['いいえ、あげません。', 'いいえ、けっこうです。', 'まだです。', 'さようなら。'],
      correctIndex: 1,
      hintVi: 'いいえ、けっこうです dùng để từ chối khéo lời mời đồ ăn/thức uống.'
    }
  }
];
