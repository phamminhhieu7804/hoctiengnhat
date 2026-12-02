import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L19: readonly GrammarPoint[] = [
  {
    id: 'g19-1',
    pattern: 'Quy tắc chia Thể た (Vた) của động từ',
    meaningVi: 'Biến đổi giống hệt Thể て (đổi て→た, で→だ)',
    explanationVi:
      'Áp dụng cùng quy tắc biến âm với thể て nhưng thay て thành た và で thành だ. Nhóm I: い・ち・り → った; み・び・に → んだ; き → いた (行きます → 行った); ぎ → いだ; し → した. Nhóm II: bỏ ます + た. Nhóm III: した, きた.',
    examples: [
      {
        ja: '書きます → 書いた / 飲みます → 飲んだ / 見ます → 見た / 来ます → 来た',
        kana: 'かきます → かいた / のみます → のんだ / みます → みた / きます → きた',
        vi: 'Nắm vững thể た giúp học nhanh Thể thông thường và Thể điều kiện.'
      }
    ]
  },
  {
    id: 'g19-2',
    pattern: 'Vた こと が あります',
    meaningVi: 'Đã từng làm V (Kinh nghiệm trong quá khứ)',
    explanationVi:
      'Nói về một trải nghiệm từng xảy ra ít nhất một lần trong đời (khác với Vました chỉ diễn tả sự việc ở một thời điểm cụ thể như きのう). Phủ định là 〜ことが ありません (hoặc 一度も〜ことが ありません: chưa từng lần nào).',
    examples: [
      {
        ja: 'わたしは 馬に 乗った ことが あります。',
        kana: 'わたしは うまに のった ことが あります。',
        vi: 'Tôi đã từng cưỡi ngựa.'
      },
      {
        ja: '相撲を 見た ことが ありますか。― いいえ、一度も ありません。',
        kana: 'すもうを みた ことが ありますか。― いいえ、いちども ありません。',
        vi: 'Bạn đã từng xem Sumo chưa? — Chưa, chưa từng lần nào.'
      }
    ]
  },
  {
    id: 'g19-3',
    pattern: 'V1たり、V2たり します',
    meaningVi: 'Làm những việc như V1, V2 (Liệt kê hành động tiêu biểu)',
    explanationVi:
      'Liệt kê vài hành động tiêu biểu trong số nhiều việc làm mà không gò bó thứ tự thời gian (khác với V1て V2 làm theo trình tự). Động từ chia ở thể た cộng thêm り, động từ します cuối câu quyết định thời và thể của cả câu.',
    examples: [
      {
        ja: '日曜日は テニスを したり、映画を 見たり します。',
        kana: 'にちようびは てにすを したり、えいがを みたり します。',
        vi: 'Chủ Nhật tôi làm các việc như chơi quần vợt, xem phim.'
      }
    ]
  },
  {
    id: 'g19-4',
    pattern: 'Aい(く) / Aな・N(に) + なります',
    meaningVi: 'Trở nên / Trở thành... (Biến đổi trạng thái)',
    explanationVi:
      'Diễn tả sự biến đổi trạng thái theo thời gian: Tính từ い bỏ い + く なります (đặc biệt いい → よくなります); Tính từ な bỏ な + に なります; Danh từ + に なります.',
    examples: [
      {
        ja: '寒く なりましたね。/ 部屋が きれいに なりました。',
        kana: 'さむく なりましたね。/ へやが きれいに なりました。',
        vi: 'Trời trở lạnh rồi nhỉ. / Căn phòng đã trở nên sạch đẹp.'
      },
      {
        ja: '息子は 医者に なりました。',
        kana: 'むすこは いしゃに なりました。',
        vi: 'Con trai tôi đã trở thành bác sĩ.'
      }
    ]
  }
];

export const GRAMMAR_L20: readonly GrammarPoint[] = [
  {
    id: 'g20-1',
    pattern: 'Thể Lịch sự (丁寧形) vs Thể Thông thường (普通形)',
    meaningVi: 'Bảng chuyển đổi đầy đủ Động từ, Tính từ và Danh từ',
    explanationVi:
      'Thể thông thường của Động từ: Vます→Vる, Vません→Vない, Vました→Vた, Vませんでした→Vなかった. Tính từ い: bỏ です (Aい / Aくない / Aかった / Aくなかった). Tính từ な & Danh từ: bỏ です thay bằng だ ở hiện tại khẳng định (Aな・N だ / じゃない / だった / じゃなかった).',
    examples: [
      {
        ja: '行く / 行かない / 行った / 行かなかった ・ 忙しい / 忙しくない ・ 暇だ / 暇だった',
        kana: 'いく / いかない / いった / いかなかった ・ いそがしい / いそがしくない ・ ひまだ / ひまだった',
        vi: 'Nắm trọn 4 dạng khẳng định/phủ định hiện tại & quá khứ ở thể thông thường.'
      }
    ]
  },
  {
    id: 'g20-2',
    pattern: 'Phạm vi sử dụng Thể Lịch sự & Thể Thông thường',
    meaningVi: 'Khi nào dùng です・ます và khi nào dùng thể thông thường',
    explanationVi:
      'Thể Lịch sự dùng với người lần đầu gặp, cấp trên, người lớn tuổi hơn hoặc môi trường công sở trang trọng. Thể Thông thường dùng với bạn bè thân thiết, người trong gia đình, người dưới tuổi, hoặc làm mệnh đề đứng trước các cấu trúc ngữ pháp trung cấp.',
    examples: [
      {
        ja: 'あした 東京へ 行く。（Với bạn bè） / あした 東京へ 行きます。（Với cấp trên）',
        kana: 'あした とうきょうへ いく。 / あした とうきょうへ いきます。',
        vi: 'Ngày mai tôi đi Tokyo (thân mật vs lịch sự).'
      }
    ]
  },
  {
    id: 'g20-3',
    pattern: 'Câu hỏi & Trả lời ở Thể Thông thường (Lược bỏ か và だ)',
    meaningVi: 'Cách đặt câu hỏi thân mật trong hội thoại',
    explanationVi:
      'Trong câu hỏi thể thông thường, bỏ trợ từ か và lên giọng ở cuối câu. Riêng với Danh từ và Tính từ な ở thì hiện tại khẳng định phải BỎ cả だ trước khi lên giọng (暇？ thay vì 暇だ？). Trả lời dùng うん (có) / ううん (không).',
    examples: [
      {
        ja: 'あした 暇？ ― ううん、暇じゃない。',
        kana: 'あした ひま？ ― ううん、ひまじゃない。',
        vi: 'Ngày mai cậu rảnh không? — Không, không rảnh đâu.'
      }
    ]
  },
  {
    id: 'g20-4',
    pattern: 'Tỉnh lược trợ từ & Rút gọn Vている → Vてる',
    meaningVi: 'Đặc trưng hội thoại thân mật tự nhiên',
    explanationVi:
      'Khi nói chuyện bằng thể thông thường, các trợ từ は, が, を, へ có thể lược bỏ nếu dễ hiểu (khác với で, に, から, まで, と thường giữ lại). Âm い trong Vている / Vていない thường đọc nuốt thành Vてる / Vてない.',
    examples: [
      {
        ja: 'ごはん 食べた？ / 今 何 してる？ ― テレビ 見てる。',
        kana: 'ごはん たべた？ / いま なに してる？ ― てれび みてる。',
        vi: 'Ăn cơm chưa? / Đang làm gì thế? — Đang xem TV.'
      }
    ]
  },
  {
    id: 'g20-5',
    pattern: '〜けど',
    meaningVi: '... nhưng mà... (Nối câu & mở đầu trong hội thoại)',
    explanationVi:
      'Thường dùng trong hội thoại thay cho 〜が ở Bài 8 và Bài 14 để nối hai vế tương phản hoặc dẫn nhập nhẹ nhàng trước khi nhờ/hỏi chuyện gì.',
    examples: [
      {
        ja: 'この カレー、辛いけど おいしいね。',
        kana: 'この かれー、からいけど おいしいね。',
        vi: 'Món cà ri này cay nhưng ngon nhỉ.'
      }
    ]
  }
];
