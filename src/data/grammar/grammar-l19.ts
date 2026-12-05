import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L19: readonly GrammarPoint[] = [
  {
    id: 'g19-1',
    pattern: 'Quy tắc chia Thể た (Vた) của động từ',
    meaningVi: 'Biến đổi giống hệt Thể て (đổi て→た, で→だ)',
    explanationVi:
      '• Quy tắc vàng: Chia giống hệt Thể て (Bài 14), chỉ cần đổi chữ cuối て → た và で → だ.\n• Nhóm I (nhìn chữ trước ます để đổi): い・ち・り → った (待って→まった, 登って→のぼった); み・び・に → んだ (飲んで→のんだ, 遊んで→あそんだ); き → いた (書いて→かいた | NGOẠI LỆ: 行きます → いった); ぎ → いだ (急いで→いそいだ); し → した (話して→はなした).\n• Nhóm II: Bỏ ます rồi cộng た (VD: 食べます → たべた; ngoại lệ cột い: 見ます → みた, 起きます → おきた).\n• Nhóm III: します → した (VD: 練習します → れんしゅうした); きます(来ます) → きた.',
    examples: [
      {
        ja: '書きます → 書いた / 急ぎます → 急いだ / 話します → 話した',
        kana: 'かきます → かいた / いそぎます → いそいだ / はなします → はなした',
        vi: 'Thể た chia song song hệt quy tắc của thể て.'
      },
      {
        ja: '飲みます → 飲んだ / 遊びます → 遊んだ / 待ちます → 待った',
        kana: 'のみます → のんだ / あそびます → あそんだ / まちます → まった',
        vi: 'Đuôi み・び・に đổi thành んだ; い・ち・り đổi thành った.'
      },
      {
        ja: '登ります → 登った / 泊まります → 泊まった / 来ます → 来た',
        kana: 'のぼります → のぼった / とまります → とまった / きます → きた',
        vi: 'Ngoại lệ 行きます → 行った; Nhóm III là した・きた.'
      }
    ],
    drill: {
      promptJa: 'Thể た đúng của 「泳ぎます」「洗います」「練習します」 lần lượt là:',
      promptVi: 'Áp dụng quy tắc đổi thể て sang thể た.',
      options: [
        'およいだ / あらった / れんしゅうした',
        'およいた / あらいた / れんしゅうした',
        'およんだ / あらった / れんしゅうした',
        'およいだ / あらんだ / れんしゅうしった'
      ],
      correctIndex: 0,
      hintVi: 'ぎ → いだ (泳いだ), い → った (洗った), します → した.'
    }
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
      },
      {
        ja: '北海道で スキーを した ことが あります。',
        kana: 'ほっかいどうで すきーを した ことが あります。',
        vi: 'Tôi đã từng trượt tuyết ở Hokkaido.'
      }
    ],
    drill: {
      promptJa: 'あなたは 富士山に （　） ことが ありますか。― いいえ、一度も ありません。',
      promptVi: 'Bạn đã từng leo núi Phú Sĩ chưa? — Chưa, chưa từng lần nào.',
      options: ['登る', '登って', '登った', '登りました'],
      correctIndex: 2,
      hintVi:
        'Nói về kinh nghiệm "đã từng..." bắt buộc chia động từ ở Thể た trước ことが あります.'
    }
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
      },
      {
        ja: '冬休みは 友達に 会ったり、買い物したり しました。',
        kana: 'ふゆやすみは ともだちに あったり、かいものしたり しました。',
        vi: 'Kỳ nghỉ đông tôi đã làm những việc như gặp bạn bè, đi mua sắm.'
      },
      {
        ja: '休みの 日は 本を 読んだり、部屋の 掃除を したり したいです。',
        kana: 'やすみの ひは ほんを よんだり、へやの そうじを したり したいです。',
        vi: 'Ngày nghỉ tôi muốn đọc sách, dọn dẹp phòng.'
      }
    ],
    drill: {
      promptJa: 'きのうの 晩は テレビを 見たり、音楽を （　）。',
      promptVi: 'Tối qua tôi xem tivi rồi nghe nhạc...',
      options: ['聞いたり します', '聞いたり しました', '聞いて しました', '聞いたり です'],
      correctIndex: 1,
      hintVi: 'V1たり V2たり kết thúc bằng します và thời quá khứ (きのう) chia ở しました.'
    }
  },
  {
    id: 'g19-4',
    pattern: 'Aい(く) / Aな・N(に) + なります',
    meaningVi: 'Trở nên / Trở thành... (Biến đổi trạng thái)',
    explanationVi:
      'Diễn tả sự biến đổi trạng thái theo thời gian: Tính từ い bỏ い + く なります (đặc biệt いい → よくなります); Tính từ な bỏ な + に なります; Danh từ + に なります.',
    examples: [
      {
        ja: '寒く なりましたね。/ 体の 調子が よくなりました。',
        kana: 'さむく なりましたね。/ からだの ちょうしが よくなりました。',
        vi: 'Trời trở lạnh rồi nhỉ. / Tình trạng sức khỏe đã tốt lên rồi.'
      },
      {
        ja: '部屋が きれいに なりました。',
        kana: 'へやが きれいに なりました。',
        vi: 'Căn phòng đã trở nên sạch đẹp.'
      },
      {
        ja: '息子は 医者に なりました。/ もうすぐ 25歳に なります。',
        kana: 'むすこは いしゃに なりました。/ もうすぐ にじゅうごさいに なります。',
        vi: 'Con trai tôi đã trở thành bác sĩ. / Sắp tới sẽ tròn 25 tuổi.'
      }
    ],
    drill: {
      promptJa: 'たくさん 練習しましたから、日本語が （　）。',
      promptVi: 'Vì đã luyện tập nhiều nên tiếng Nhật đã trở nên giỏi lên.',
      options: ['上手に なりました', '上手くな りました', '上手に しました', '上手 でした'],
      correctIndex: 0,
      hintVi: '上手 là tính từ đuôi な nên đổi thành 上手に + なります.'
    }
  }
];
