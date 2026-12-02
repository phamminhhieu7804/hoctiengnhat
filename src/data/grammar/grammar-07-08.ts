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
        ja: 'はしで 食べます。',
        kana: 'はしで たべます。',
        vi: 'Tôi ăn bằng đũa.'
      },
      {
        ja: '日本語で レポートを 書きます。',
        kana: 'にほんごで れぽーとを かきます。',
        vi: 'Tôi viết báo cáo bằng tiếng Nhật.'
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
  },
  {
    id: 'g7-5',
    pattern: 'もう Vましたか',
    meaningVi: 'Đã làm V chưa? (Rồi / Chưa)',
    explanationVi:
      'もう nghĩa là "đã rồi", luôn đi với Vました trong câu hỏi và câu khẳng định. Khi phủ định trả lời いいえ、まだです (Chưa, vẫn chưa — tuyệt đối không nói Vませんでした).',
    examples: [
      {
        ja: 'もう 荷物を 送りましたか。― はい、もう 送りました。/ いいえ、まだです。',
        kana: 'もう にもつを おくりましたか。― はい、もう おくりました。/ いいえ、まだです。',
        vi: 'Bạn đã gửi hành lý chưa? — Rồi, tôi đã gửi rồi. / Chưa, vẫn chưa.'
      }
    ]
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
      }
    ]
  }
];

export const GRAMMAR_L08: readonly GrammarPoint[] = [
  {
    id: 'g8-1',
    pattern: 'Khái niệm & Phân loại Tính từ (い và な)',
    meaningVi: 'Hai nhóm tính từ trong tiếng Nhật',
    explanationVi:
      'Tính từ đuôi い kết thúc bằng い (tính chất tự nhiên). Tính từ đuôi な giữ nguyên gốc khi thêm です (bỏ な). Chú ý các ngoại lệ kết thúc bằng chữ い nhưng là tính từ な: きれい, ゆうめい, きらい.',
    examples: [
      {
        ja: '桜は きれいです。（Tính từ な ngoại lệ）',
        kana: 'さくらは きれいです。',
        vi: 'Hoa anh đào đẹp.'
      }
    ]
  },
  {
    id: 'g8-2',
    pattern: 'N は A-な です / A-い です (Khẳng định & Phủ định)',
    meaningVi: 'Chia câu vị ngữ tính từ ở thì hiện tại',
    explanationVi:
      'Phủ định tính từ な giống danh từ: bỏ な + じゃ(では) ありません. Phủ định tính từ い: bỏ い cuối + くないです. Riêng いい (tốt) đổi thành よくないです.',
    examples: [
      {
        ja: 'あそこは 静かじゃ ありません。',
        kana: 'あそこは しずかじゃ ありません。',
        vi: 'Đằng kia không yên tĩnh.'
      },
      {
        ja: 'この 本は おもしろくないです。',
        kana: 'この ほんは おもしろくないです。',
        vi: 'Quyển sách này không thú vị.'
      }
    ]
  },
  {
    id: 'g8-3',
    pattern: 'A-な + な + N / A-い + N',
    meaningVi: 'Tính từ bổ nghĩa cho Danh từ',
    explanationVi:
      'Khi đặt tính từ đứng trước để bổ nghĩa cho danh từ N: tính từ đuôi な phải giữ lại な (しんせつな 人), tính từ đuôi い giữ nguyên い (たかい 山).',
    examples: [
      {
        ja: 'ワットさんは 親切な 先生です。',
        kana: 'わっとさんは しんせつな せんせいです。',
        vi: 'Thầy Watt là một giáo viên thân thiện.'
      },
      {
        ja: '富士山は 高い 山です。',
        kana: 'ふじさんは たかい やまです。',
        vi: 'Núi Phú Sĩ là ngọn núi cao.'
      }
    ]
  },
  {
    id: 'g8-4',
    pattern: '〜が、〜 (Liên từ nối tương phản)',
    meaningVi: '... nhưng ...',
    explanationVi:
      'Liên từ が đặt cuối vế 1 để nối hai câu mang ý nghĩa đối lập hoặc đánh giá hai mặt của cùng một sự vật/con người.',
    examples: [
      {
        ja: '日本の 食べ物は おいしいですが、高いです。',
        kana: 'にほんの たべものは おいしいですが、たかいです。',
        vi: 'Đồ ăn Nhật Bản ngon nhưng đắt.'
      }
    ]
  },
  {
    id: 'g8-5',
    pattern: 'とても / あまり',
    meaningVi: 'Rất (Khẳng định) / Không ... lắm (Phủ định)',
    explanationVi:
      'Phó từ chỉ mức độ đặt trước tính từ: とても luôn đi với thể khẳng định (rất); あまり bắt buộc đi với thể phủ định (không ... lắm).',
    examples: [
      {
        ja: '北京は とても 寒いです。',
        kana: 'ぺきんは とても さむいです。',
        vi: 'Bắc Kinh rất lạnh.'
      },
      {
        ja: '東京は あまり 静かじゃ ありません。',
        kana: 'とうきょうは あまり しずかじゃ ありません。',
        vi: 'Tokyo không yên tĩnh lắm.'
      }
    ]
  },
  {
    id: 'g8-6',
    pattern: 'N は どうですか',
    meaningVi: 'N thế nào?',
    explanationVi:
      'Dùng để hỏi cảm tưởng, ý kiến hoặc đánh giá của người nghe về một sự vật, địa điểm hay tình trạng (công việc, cuộc sống, món ăn...).',
    examples: [
      {
        ja: '日本の 生活は どうですか。― 楽しいです。',
        kana: 'にほんの せいかつは どうですか。― たのしいです。',
        vi: 'Cuộc sống ở Nhật thế nào? — Vui lắm ạ.'
      }
    ]
  },
  {
    id: 'g8-7',
    pattern: 'N1 は どんな N2 ですか',
    meaningVi: 'N1 là N2 như thế nào?',
    explanationVi:
      'Nghi vấn từ どんな đứng trước danh từ N2 nhằm yêu cầu người trả lời dùng tính từ mô tả rõ tính chất của N1.',
    examples: [
      {
        ja: '奈良は どんな 町ですか。― 古い 町です。',
        kana: 'ならは どんな まちですか。― ふるい まちです。',
        vi: 'Nara là thành phố như thế nào? — Là một thành phố cổ kính.'
      }
    ]
  },
  {
    id: 'g8-8',
    pattern: 'そうですね (Ngập ngừng suy nghĩ)',
    meaningVi: 'Để xem nào / Ừm...',
    explanationVi:
      'Ngoài nghĩa đồng tình (Bài 5), khi xuất hiện ở đầu câu trả lời với giọng hơi kéo dài, そうですね thể hiện người nói đang suy nghĩ câu trả lời.',
    examples: [
      {
        ja: '日本の 食べ物は どうですか。― そうですね、おいしいですよ。',
        kana: 'にほんの たべものは どうですか。― そうですね、おいしいですよ。',
        vi: 'Đồ ăn Nhật thế nào? — Để xem nào, ngon lắm đấy.'
      }
    ]
  }
];
