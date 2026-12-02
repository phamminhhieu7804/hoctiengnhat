import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L21: readonly GrammarPoint[] = [
  {
    id: 'g21-1',
    pattern: '[Thể thông thường] と 思います',
    meaningVi: 'Tôi nghĩ rằng... (Phỏng đoán hoặc nêu ý kiến)',
    explanationVi:
      'Đặt mệnh đề ở thể thông thường trước と 思います để nêu suy đoán (あした雨が降ると思います) hoặc quan điểm cá nhân (ミラーさんは来ないと思います — đặt phủ định ở vế trước, không dùng 思いません cho ý kiến).',
    examples: [
      {
        ja: 'あした 雨が 降ると 思います。',
        kana: 'あした あめが ふると おもいます。',
        vi: 'Tôi nghĩ ngày mai trời sẽ mưa.'
      },
      {
        ja: '日本は 物価が 高いと 思いますか。― はい、そう 思います。',
        kana: 'にほんは ぶっか が たかいと おもいますか。― はい、そう おもいます。',
        vi: 'Bạn có nghĩ Nhật Bản vật giá đắt đỏ không? — Vâng, tôi nghĩ vậy.'
      }
    ]
  },
  {
    id: 'g21-2',
    pattern: '“Câu” / [Thể thông thường] と 言います',
    meaningVi: 'Nói rằng... (Trích dẫn trực tiếp & gián tiếp)',
    explanationVi:
      'Trích dẫn trực tiếp giữ nguyên câu gốc trong ngoặc kép 「〜」 + と 言いました. Trích dẫn gián tiếp chuyển mệnh đề nội dung về thể thông thường + と 言いました.',
    examples: [
      {
        ja: '寝る 前に「おやすみなさい」と 言います。',
        kana: 'ねる まえに「おやすみなさい」と いいます。',
        vi: 'Trước khi đi ngủ thì nói "Chúc ngủ ngon".'
      },
      {
        ja: 'ミラーさんは 来週 東京へ 出張すると 言いました。',
        kana: 'みらーさんは らいしゅう とうきょうへ しゅっちょうすると いいました。',
        vi: 'Anh Miller nói rằng tuần sau anh ấy sẽ đi công tác Tokyo.'
      }
    ]
  },
  {
    id: 'g21-3',
    pattern: '[Thể thông thường (N/Aな bỏ だ)] でしょう？',
    meaningVi: '... phải không nhỉ? (Xác nhận sự đồng tình)',
    explanationVi:
      'Dùng khi người nói khá chắc chắn về điều mình nói (70–80%) và lên giọng cuối câu でしょう để xác nhận sự đồng ý của người nghe. Lưu ý Danh từ và Tính từ な phải bỏ だ trước でしょう.',
    examples: [
      {
        ja: 'あした パーティーに 行くでしょう？ ― ええ、行きます。',
        kana: 'あした ぱーてぃーに いくでしょう？ ― ええ、いきます。',
        vi: 'Ngày mai cậu sẽ đi bữa tiệc đúng không? — Ừ, tôi có đi.'
      },
      {
        ja: '北海道は 寒かったでしょう？ ― ええ、とても 寒かったです。',
        kana: 'ほっかいどうは さむかったでしょう？ ― ええ、とても さむかったです。',
        vi: 'Ở Hokkaido chắc lạnh lắm nhỉ? — Vâng, rất lạnh.'
      }
    ]
  },
  {
    id: 'g21-4',
    pattern: 'N1 (địa điểm) で N2 (sự kiện) が あります',
    meaningVi: 'Sự kiện N2 được tổ chức / diễn ra tại N1',
    explanationVi:
      'Khi chủ ngữ N2 là danh từ chỉ sự kiện (tiệc, lễ hội, hòa nhạc, động đất, hỏa hoạn...), あります mang nghĩa "diễn ra/tổ chức", và địa điểm diễn ra đi kèm trợ từ で thay vì に.',
    examples: [
      {
        ja: '東京で 日本と ブラジルの サッカーの 試合が あります。',
        kana: 'とうきょうで にほんと ぶらじるの さっかーの しあいが あります。',
        vi: 'Tại Tokyo có diễn ra trận đấu bóng đá giữa Nhật Bản và Brazil.'
      }
    ]
  },
  {
    id: 'g21-5',
    pattern: 'N (tình huống / dịp) で',
    meaningVi: 'Trong dịp / Với tình huống N',
    explanationVi:
      'Trợ từ で biểu thị bối cảnh hoặc sự việc xảy ra (tai nạn, bận công việc) khiến người nói làm gì hoặc vắng mặt.',
    examples: [
      {
        ja: 'きのうは 急な 仕事で パーティーに 行けませんでした。',
        kana: 'きのうは きゅうな しごとで ぱーてぃーに いけませんでした。',
        vi: 'Hôm qua vì công việc đột xuất nên tôi đã không thể đến bữa tiệc.'
      }
    ]
  },
  {
    id: 'g21-6',
    pattern: 'N でも V',
    meaningVi: 'Làm thử V một thứ gì đó như N (Gợi ý nhẹ nhàng)',
    explanationVi:
      'Trợ từ でも (thay thế cho を) đưa ra một ví dụ nhẹ nhàng để gợi ý hoặc mời mọc (uống chút trà, đi đâu đó đổi gió) mà không áp đặt.',
    examples: [
      {
        ja: 'ちょっと ビールでも 飲みませんか。',
        kana: 'ちょっと びーるでも のみませんか。',
        vi: 'Chúng ta uống chút bia hay gì đó nhé?'
      }
    ]
  },
  {
    id: 'g21-7',
    pattern: 'Vないと……',
    meaningVi: 'Phải làm V thôi (Rút gọn của Vなければ なりません)',
    explanationVi:
      'Cách nói thân mật rút gọn phần sau của Vないと いけません / Vなければ なりません trong giao tiếp hàng ngày khi tự nhủ hoặc báo sắp phải rời đi.',
    examples: [
      {
        ja: 'もう 帰らないと……。',
        kana: 'もう かえらないと……。',
        vi: 'Tôi phải về bây giờ đây...'
      }
    ]
  }
];

export const GRAMMAR_L22: readonly GrammarPoint[] = [
  {
    id: 'g22-1',
    pattern: 'Mệnh đề bổ nghĩa cho Danh từ ([Thể thông thường] + N)',
    meaningVi: 'Danh từ N được miêu tả chi tiết bởi một mệnh đề đứng trước',
    explanationVi:
      'Mọi thành phần bổ nghĩa đều đứng TRƯỚC danh từ N và chia ở Thể thông thường (Động từ, Tính từ い giữ nguyên; Tính từ な giữ な; Danh từ thêm の). Nếu trong mệnh đề bổ nghĩa có chủ ngữ riêng thì bắt buộc đổi trợ từ của chủ ngữ phụ đó từ は sang が.',
    examples: [
      {
        ja: 'これは ミラーさんが 作った 料理です。',
        kana: 'これは みらーさんが つくった りょうりです。',
        vi: 'Đây là món ăn mà anh Miller đã nấu.'
      },
      {
        ja: 'あそこで 本を 読んで いる 人は 山田さんです。',
        kana: 'あそこで ほんを よんで いる ひとは やまださんです。',
        vi: 'Người đang đọc sách ở đằng kia là anh Yamada.'
      }
    ]
  },
  {
    id: 'g22-2',
    pattern: 'Vる 時間 / 約束 / 用事 が あります',
    meaningVi: 'Có thời gian / có hẹn / có việc để làm V',
    explanationVi:
      'Mở rộng trực tiếp của mệnh đề bổ nghĩa danh từ: dùng Vる (hoặc Vない) đặt trước 時間 (thời gian), 約束 (cuộc hẹn), 用事 (việc bận) để nói rõ kế hoạch hay thời gian rảnh.',
    examples: [
      {
        ja: 'わたしは 朝ご飯を 食べる 時間が ありません。',
        kana: 'わたしは あさごはんを たべる じかんが ありません。',
        vi: 'Tôi không có thời gian để ăn sáng.'
      },
      {
        ja: 'きょう 友達と 映画を 見る 約束が あります。',
        kana: 'きょう ともだちと えいがを みる やくそくが あります。',
        vi: 'Hôm nay tôi có hẹn đi xem phim với bạn.'
      }
    ]
  },
  {
    id: 'g22-3',
    pattern: 'V (bỏ ます) + ましょうか (Rủ cùng nhau / Nhắc lại Bài 14)',
    meaningVi: 'Chúng ta cùng làm V nhé? / Để tôi làm nhé?',
    explanationVi:
      'Ngoài nghĩa đề nghị giúp đỡ ở Bài 14, Vましょうか còn dùng khi rủ lịch sự một người cùng làm gì ngay lúc đó (tương tự Vましょう nhưng mềm mỏng, hỏi ý kiến đối phương hơn).',
    examples: [
      {
        ja: 'そろそろ 行きましょうか。',
        kana: 'そろそろ いきましょうか。',
        vi: 'Chúng ta đi thôi nhỉ?'
      }
    ]
  }
];
