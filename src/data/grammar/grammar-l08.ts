import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L08: readonly GrammarPoint[] = [
  {
    id: 'g8-1',
    pattern: 'Khái niệm & Phân loại Tính từ (い và な)',
    meaningVi: 'Hai nhóm tính từ trong tiếng Nhật',
    explanationVi:
      '• Tính từ đuôi い: Luôn kết thúc bằng い khi bổ nghĩa (VD: 高い, 忙しい).\n• Tính từ đuôi な: Giữ nguyên gốc bỏ な khi đi với です (VD: 親切な → 親切です).\n• Bẫy ngoại lệ: Các từ きれい (đẹp), ゆうめい (nổi tiếng), きらい (ghét) kết thúc bằng âm い nhưng thuộc nhóm TÍNH TỪ ĐUÔI な (phủ định phải là きれいじゃありません).',
    examples: [
      {
        ja: '桜は きれいです。（Tính từ な ngoại lệ）',
        kana: 'さくらは きれいです。',
        vi: 'Hoa anh đào đẹp.'
      },
      {
        ja: 'ワット先生は 親切です。（Tính từ な）',
        kana: 'わっとせんせいは しんせつです。',
        vi: 'Thầy Watt rất thân thiện.'
      },
      {
        ja: '富士山は 高いです。（Tính từ い）',
        kana: 'ふじさんは たかいです。',
        vi: 'Núi Phú Sĩ cao.'
      }
    ],
    drill: {
      promptJa: 'Từ nào sau đây là TÍNH TỪ ĐUÔI な (ngoại lệ có chữ い cuối)?',
      promptVi: 'Phân loại chính xác tính từ trước khi chia phủ định.',
      options: ['高い（たかい）', '寒い（さむい）', 'きれい', '新しい（あたらしい）'],
      correctIndex: 2,
      hintVi: 'きれい, ゆうめい, きらい dù kết thúc bằng chữ い vẫn thuộc nhóm tính từ な.'
    }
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
      },
      {
        ja: 'きょうは 天気が よくないです。（いい → よくない）',
        kana: 'きょうは てんきが よくないです。',
        vi: 'Hôm nay thời tiết không tốt.'
      }
    ],
    drill: {
      promptJa: 'Phủ định đúng của 「その かばんは いいです」 là:',
      promptVi: 'Lưu ý bất quy tắc của tính từ いい.',
      options: ['いくないです', 'いじゃありません', 'よくないです', 'よいじゃないです'],
      correctIndex: 2,
      hintVi: 'いい biến đổi từ gốc よい thành よくないです ở thể phủ định.'
    }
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
      },
      {
        ja: '京都は きれいな 町です。',
        kana: 'きょうとは きれいな まちです。',
        vi: 'Kyoto là một thành phố đẹp.'
      }
    ],
    drill: {
      promptJa: 'サントスさんは （　） 人です。',
      promptVi: 'Anh Santos là một người nổi tiếng.',
      options: ['ゆうめい', 'ゆうめいな', 'ゆうめいの', 'ゆうめいい'],
      correctIndex: 1,
      hintVi: 'ゆうめい là tính từ đuôi な nên khi bổ nghĩa cho danh từ 人 phải giữ な.'
    }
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
      },
      {
        ja: 'この 部屋は 狭いですが、きれいです。',
        kana: 'この へやは せまいですが、きれいです。',
        vi: 'Căn phòng này hẹp nhưng sạch đẹp.'
      },
      {
        ja: '仕事は 忙しいですが、おもしろいです。',
        kana: 'しごとは いそがしいですが、おもしろいです。',
        vi: 'Công việc bận rộn nhưng thú vị.'
      }
    ],
    drill: {
      promptJa: '日本の 地下鉄は 便利（　）、少し 複雑です。',
      promptVi: 'Tàu điện ngầm Nhật tiện lợi nhưng hơi phức tạp.',
      options: ['で', 'ですが', 'から', 'を'],
      correctIndex: 1,
      hintVi: 'Nối hai tính chất trái chiều (tiện lợi vs phức tạp) dùng 〜ですが.'
    }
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
      },
      {
        ja: 'その 映画は あまり おもしろくないです。',
        kana: 'その えいがは あまり おもしろくないです。',
        vi: 'Bộ phim đó không thú vị lắm.'
      }
    ],
    drill: {
      promptJa: 'この カメラは あまり （　）。',
      promptVi: 'Chiếc máy ảnh này không đắt lắm.',
      options: ['高いです', '高くないです', '高かったです', '高い'],
      correctIndex: 1,
      hintVi: 'Phó từ あまり luôn bắt buộc đi kèm dạng phủ định (くないです / じゃありません).'
    }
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
      },
      {
        ja: '大学の 寮は どうですか。― ちょっと 古いですが、便利です。',
        kana: 'だいがくの りょうは どうですか。― ちょっと ふるいですが、べんりです。',
        vi: 'Ký túc xá đại học thế nào? — Hơi cũ nhưng tiện lợi.'
      },
      {
        ja: '日本語の 勉強は どうですか。― 難しいですが、おもしろいです。',
        kana: 'にほんごの べんきょうは どうですか。― むずかしいですが、おもしろいです。',
        vi: 'Việc học tiếng Nhật thế nào? — Khó nhưng thú vị.'
      }
    ],
    drill: {
      promptJa: '新しい 仕事は （　）ですか。― とても 忙しいです。',
      promptVi: 'Công việc mới thế nào? — Rất bận rộn.',
      options: ['どんな', 'どう', 'どちら', 'どれ'],
      correctIndex: 1,
      hintVi:
        'Hỏi cảm nhận chung (đứng trước ですか) dùng どう; đứng trước danh từ mới dùng どんな.'
    }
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
      },
      {
        ja: 'ミラーさんは どんな 人ですか。― ハンサムで 親切な 人です。',
        kana: 'みらーさんは どんな ひとですか。― はんさむで しんせつな ひとです。',
        vi: 'Anh Miller là người như thế nào? — Là người đẹp trai và thân thiện.'
      },
      {
        ja: '富士山は どんな 山ですか。― 高い 山です。',
        kana: 'ふじさんは どんな やまですか。― たかい やまです。',
        vi: 'Núi Phú Sĩ là ngọn núi thế nào? — Là ngọn núi cao.'
      }
    ],
    drill: {
      promptJa: 'ハノイは （　） 町ですか。― にぎやかな 町です。',
      promptVi: 'Hà Nội là thành phố như thế nào? — Là thành phố náo nhiệt.',
      options: ['どう', 'どんな', 'なに', 'どこ'],
      correctIndex: 1,
      hintVi: 'Trước danh từ 町 bắt buộc dùng どんな để hỏi tính chất.'
    }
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
      },
      {
        ja: '日本の 生活は 慣れましたか。― そうですね、だいぶ 慣れました。',
        kana: 'にほんの せいかつは なれましたか。― そうですね、だいぶ なれました。',
        vi: 'Bạn đã quen cuộc sống ở Nhật chưa? — Ừm, tôi cũng quen nhiều rồi.'
      },
      {
        ja: '仕事は どうですか。― そうですね…、忙しいですが、楽しいです。',
        kana: 'しごとは どうですか。― そうですね…、いそがしいですが、たのしいです。',
        vi: 'Công việc thế nào? — Để xem nào..., hơi bận nhưng vui.'
      }
    ],
    drill: {
      promptJa: 'Câu nào thể hiện người nói đang suy nghĩ trước khi trả lời?',
      promptVi: 'Phân biệt sắc thái tiếp nhận thông tin vs suy nghĩ/đồng tình.',
      options: ['そうですか。', 'そうですね…、', 'ちがいます。', 'けっこうです。'],
      correctIndex: 1,
      hintVi: 'そうですね… dùng khi ngập ngừng suy nghĩ hoặc đồng cảm; そうですか khi mới biết tin.'
    }
  }
];
