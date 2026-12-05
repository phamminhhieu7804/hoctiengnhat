import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L20: readonly GrammarPoint[] = [
  {
    id: 'g20-1',
    pattern: 'Thể Lịch sự (丁寧形) vs Thể Thông thường (普通形)',
    meaningVi: 'Bảng chuyển đổi đầy đủ Động từ, Tính từ và Danh từ',
    explanationVi:
      '• Động từ (chia theo 4 thì từ lịch sự sang ngắn): Vます → Vる (行きます→行く); Vません → Vない (行きません→行かない); Vました → Vた (行きました→行った); Vませんでした → Vなかった (行きませんでした→行かなかった).\n• Tính từ đuôi い (chỉ cần bỏ です ở cuối): Aい (忙しい); Aくない (忙しくない); Aかった (忙しかった); Aくなかった (忙しくなかった).\n• Tính từ đuôi な & Danh từ (bỏ です và đổi theo 4 thì): Hiện tại (+) thay bằng だ (暇だ / 雨だ); Hiện tại (-) thay bằng じゃない (暇じゃない); Quá khứ (+) thay bằng だった (雨だった); Quá khứ (-) thay bằng じゃなかった (雨じゃなかった).',
    examples: [
      {
        ja: '行く / 行かない / 行った / 行かなかった',
        kana: 'いく / いかない / いった / いかなかった',
        vi: 'Thể thông thường 4 thì của động từ 行きます.'
      },
      {
        ja: '忙しい / 忙しくない / 忙しかった / 忙しくなかった',
        kana: 'いそがしい / いそがしくない / いそがしかった / いそがしくなかった',
        vi: 'Thể thông thường của tính từ い (chỉ cần bỏ です).'
      },
      {
        ja: '暇だ / 暇じゃない / 暇だった / 暇じゃなかった',
        kana: 'ひまだ / ひまじゃない / ひまだった / ひまじゃなかった',
        vi: 'Thể thông thường của danh từ và tính từ な.'
      }
    ],
    drill: {
      promptJa: 'Chuyển 「きのうは 雨じゃありませんでした」 sang THỂ THÔNG THƯỜNG:',
      promptVi: 'Quá khứ phủ định của Danh từ ở thể thông thường.',
      options: [
        'きのうは 雨だ。',
        'きのうは 雨だった。',
        'きのうは 雨じゃなかった。',
        'きのうは 雨くなかった。'
      ],
      correctIndex: 2,
      hintVi: 'Danh từ quá khứ phủ định (じゃありませんでした) chuyển thành じゃなかった.'
    }
  },
  {
    id: 'g20-2',
    pattern: 'Phạm vi sử dụng Thể Lịch sự & Thể Thông thường',
    meaningVi: 'Khi nào dùng です・ます và khi nào dùng thể thông thường',
    explanationVi:
      'Thể Lịch sự dùng với người lần đầu gặp, cấp trên, người lớn tuổi hơn hoặc môi trường công sở trang trọng. Thể Thông thường dùng với bạn bè thân thiết, người trong gia đình, người dưới tuổi, hoặc làm mệnh đề đứng trước ngữ pháp khác.',
    examples: [
      {
        ja: 'あした 東京へ 行く。（Nói với bạn thân）',
        kana: 'あした とうきょうへ いく。',
        vi: 'Ngày mai tớ đi Tokyo.'
      },
      {
        ja: 'あした 東京へ 行きます。（Nói với thầy cô / sếp）',
        kana: 'あした とうきょうへ いきます。',
        vi: 'Ngày mai tôi đi Tokyo ạ.'
      },
      {
        ja: 'ぼくは コーヒー、きみは？（Giao tiếp thân mật giữa bạn bè）',
        kana: 'ぼくは こーひー、きみは？',
        vi: 'Tớ uống cà phê, còn cậu?'
      }
    ],
    drill: {
      promptJa: 'Tình huống nào sau đây NÊN dùng Thể Thông thường (普通形)?',
      promptVi: 'Phân biệt văn phong trong giao tiếp Nhật Bản.',
      options: [
        'Nói chuyện với giám đốc trong cuộc họp.',
        'Lần đầu gặp đối tác mới quen.',
        'Trò chuyện hằng ngày với bạn thân hoặc viết nhật ký.',
        'Hỏi đường nhân viên cửa hàng.'
      ],
      correctIndex: 2,
      hintVi:
        'Thể thông thường dùng với bạn thân, người trong gia đình, người nhỏ tuổi hơn hoặc nhật ký.'
    }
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
      },
      {
        ja: 'きのうの 試験、難しかった？ ― ううん、簡単だったよ。',
        kana: 'きのうの しけん、むずかしかった？ ― ううん、かんたんだったよ。',
        vi: 'Bài thi hôm qua khó không? — Không, dễ lắm.'
      },
      {
        ja: '夏休み、国へ 帰るの？ ― うん、帰る。',
        kana: 'なつやすみ、くにへ かえるの？ ― うん、かえる。',
        vi: 'Nghỉ hè cậu có về nước không? — Ừ, có về.'
      }
    ],
    drill: {
      promptJa: 'Hỏi bạn thân: "Ngày mai là ngày nghỉ à?" bằng thể thông thường ĐÚNG:',
      promptVi: 'Nhớ quy tắc bỏ cả か lẫn だ trong câu hỏi danh từ.',
      options: ['あした 休みだ？', 'あした 休みか？', 'あした 休み？', 'あした 休みだか？'],
      correctIndex: 2,
      hintVi: 'Khi hỏi bằng Danh từ hoặc Tính từ な ở thể thông thường phải bỏ だ rồi lên giọng.'
    }
  },
  {
    id: 'g20-4',
    pattern: 'Tỉnh lược trợ từ & Rút gọn Vている → Vてる',
    meaningVi: 'Đặc trưng hội thoại thân mật tự nhiên',
    explanationVi:
      'Khi nói chuyện bằng thể thông thường, các trợ từ は, が, を, へ có thể lược bỏ nếu dễ hiểu (khác với で, に, から, まで, と thường giữ lại). Âm い trong Vている / Vていない thường đọc nuốt thành Vてる / Vてない.',
    examples: [
      {
        ja: 'もう ごはん 食べた？ ― ううん、まだ 食べてない。',
        kana: 'もう ごはん たべた？ ― ううん、まだ たべてない。',
        vi: 'Cậu ăn cơm chưa? — Chưa, tớ vẫn chưa ăn.'
      },
      {
        ja: '今 何 してる？ ― テレビ 見てる。',
        kana: 'いま なに してる？ ― てれび みてる。',
        vi: 'Giờ cậu đang làm gì thế? — Đang xem TV.'
      },
      {
        ja: '佐藤さんの 電話番号 知ってる？ ― うん、知ってるよ。',
        kana: 'さとうさんの でんわばんごう しってる？ ― うん、しってるよ。',
        vi: 'Cậu biết số của chị Sato không? — Ừ, tớ biết đấy.'
      }
    ],
    drill: {
      promptJa: 'Câu nói thân mật rút gọn tương đương với 「今 音楽を 聞いて います」 là:',
      promptVi: 'Nhận biết dạng rút gọn Vてる và tỉnh lược trợ từ を.',
      options: [
        '今 音楽 聞いてる。',
        '今 音楽 聞くてる。',
        '今 音楽 聞かないる。',
        '今 音楽 聞いただ。'
      ],
      correctIndex: 0,
      hintVi: 'Lược bỏ trợ từ を và rút gọn 聞いて います thành 聞いてる.'
    }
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
      },
      {
        ja: '日本は 物価が 高いけど、住みやすいと 思う。',
        kana: 'にほんは ぶっかが たかいけど、すみやすいと おもう。',
        vi: 'Nhật Bản vật giá đắt nhưng tớ thấy dễ sống.'
      },
      {
        ja: 'あした 暇だけど、映画 見に 行かない？',
        kana: 'あした ひまだけど、えいが みに いかない？',
        vi: 'Ngày mai tớ rảnh đấy, đi xem phim không?'
      }
    ],
    drill: {
      promptJa: 'あした 試験が （　）、あまり 勉強して ない。',
      promptVi: 'Ngày mai có bài thi nhưng mà tớ chưa học hành gì mấy.',
      options: ['あるから', 'あるけど', 'あって', 'あるなら'],
      correctIndex: 1,
      hintVi: 'Nối hai ý tương phản trong hội thoại thân mật dùng Thể thông thường + けど.'
    }
  }
];
