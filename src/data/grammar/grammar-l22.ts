import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L22: readonly GrammarPoint[] = [
  {
    id: 'g22-1',
    pattern: 'Mệnh đề bổ nghĩa cho Danh từ ([Thể thông thường] + N)',
    meaningVi: 'Danh từ N được miêu tả chi tiết bởi một mệnh đề đứng trước',
    explanationVi:
      'Mọi thành phần bổ nghĩa đều đứng TRƯỚC danh từ N và chia ở Thể thông thường (Động từ, Tính từ い giữ nguyên; Tính từ な giữ な; Danh từ thêm の). Nếu trong mệnh đề bổ nghĩa có chủ ngữ riêng thì bắt buộc đổi từ は sang が.',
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
      },
      {
        ja: '家賃が 高すぎなくて、駅から 近い 部屋が いいです。',
        kana: 'やちんが たかすぎなくて、えきから ちかい へやが いいです。',
        vi: 'Tôi thích căn phòng có tiền thuê không quá đắt và gần nhà ga.'
      }
    ],
    drill: {
      promptJa: 'これは （　） 撮った 写真です。',
      promptVi: 'Đây là bức ảnh mà tôi đã chụp ở Kyoto.',
      options: ['わたしは 京都で', 'わたしが 京都で', 'わたしの 京都で', 'わたしを 京都で'],
      correctIndex: 1,
      hintVi: 'Chủ ngữ bên trong mệnh đề bổ nghĩa danh từ bắt buộc dùng trợ từ が (わたしが).'
    }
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
      },
      {
        ja: 'これから 市役所へ 行く 用事が あります。',
        kana: 'これから しやくしょへ いく ようじが あります。',
        vi: 'Bây giờ tôi có việc phải đi lên ủy ban thành phố.'
      }
    ],
    drill: {
      promptJa: 'あした 社長と 昼ごはんを （　） 約束が あります。',
      promptVi: 'Ngày mai tôi có hẹn ăn trưa với giám đốc.',
      options: ['食べて', '食べる', '食べます', '食べた'],
      correctIndex: 1,
      hintVi: 'Trước 時間 / 約束 / 用事 phải dùng động từ thể từ điển Vる.'
    }
  },
  {
    id: 'g22-3',
    pattern: 'V (bỏ ます) + ましょうか (Rủ cùng nhau / Nhắc lại Bài 14)',
    meaningVi: 'Chúng ta cùng làm V nhé? / Để tôi làm nhé?',
    explanationVi:
      'Ngoài nghĩa đề nghị giúp đỡ ở Bài 14, Vましょうか còn dùng khi rủ lịch sự một người cùng làm gì ngay lúc đó (tương tự Vましょう nhưng mềm mỏng, hỏi ý kiến đối phương hơn).',
    examples: [
      {
        ja: 'そろそろ 行きましょうか。― ええ、行きましょう。',
        kana: 'そろそろ いきましょうか。― ええ、いきましょう。',
        vi: 'Chúng ta đi thôi nhỉ? — Vâng, đi thôi.'
      },
      {
        ja: 'ちょっと コーヒーを 飲んで、休みましょうか。',
        kana: 'ちょっと こーひーを のんで、やすみましょうか。',
        vi: 'Chúng ta uống chút cà phê rồi nghỉ giải lao chút nhỉ?'
      },
      {
        ja: 'この 部屋に しましょうか。（Chọn quyết định căn phòng này nhé?）',
        kana: 'この へやに しましょうか。',
        vi: 'Chúng ta quyết định chọn căn phòng này nhé?'
      }
    ],
    drill: {
      promptJa:
        'Sau khi xem nhà xong, nhân viên bất động sản hỏi: "Bây giờ chúng ta xem tiếp căn tiếp theo nhé?"',
      promptVi: 'Chọn câu rủ mềm mỏng lịch sự.',
      options: [
        '次の 部屋も 見ましょうか。',
        '次の 部屋も 見て いますか。',
        '次の 部屋も 見なければ なりませんか。',
        '次の 部屋も 見ても いいですか。'
      ],
      correctIndex: 0,
      hintVi: 'Đưa ra đề nghị nhẹ nhàng cùng nhau làm gì ngay lúc đó dùng Vましょうか.'
    }
  }
];
