import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L09: readonly GrammarPoint[] = [
  {
    id: 'g9-1',
    pattern: 'N が あります / わかります',
    meaningVi: 'Có N / Hiểu N',
    explanationVi:
      'Các động từ chỉ trạng thái sở hữu (あります) và năng lực nhận thức (わかります) sử dụng trợ từ が để đánh dấu đối tượng thay vì trợ từ を.',
    examples: [
      {
        ja: 'わたしは 日本語が わかります。',
        kana: 'わたしは にほんごが わかります。',
        vi: 'Tôi hiểu tiếng Nhật.'
      },
      {
        ja: 'きょう 用事が あります。',
        kana: 'きょう ようじが あります。',
        vi: 'Hôm nay tôi có việc bận.'
      }
    ]
  },
  {
    id: 'g9-2',
    pattern: 'N が 好きです / 嫌いです / 上手です / 下手です',
    meaningVi: 'Thích / Ghét / Giỏi / Kém N',
    explanationVi:
      'Những tính từ diễn tả sở thích (好き・嫌い) và năng lực (上手・下手) đều đi với trợ từ が ở đối tượng được đánh giá.',
    examples: [
      {
        ja: 'わたしは イタリア料理が 好きです。',
        kana: 'わたしは いたりありょうりが すきです。',
        vi: 'Tôi thích món ăn Ý.'
      },
      {
        ja: 'カリナさんは 絵が 上手です。',
        kana: 'かりなさんは えが じょうずです。',
        vi: 'Chị Karina vẽ tranh giỏi.'
      }
    ]
  },
  {
    id: 'g9-3',
    pattern: 'どんな N (Hỏi tên cụ thể trong nhóm)',
    meaningVi: 'N loại nào / cụ thể là N nào',
    explanationVi:
      'Ngoài hỏi tính chất bằng tính từ (Bài 8), どんな N còn dùng khi muốn người nghe nêu ra tên cụ thể của một sự vật thuộc phạm trù rộng (ví dụ: thích môn thể thao nào, thích loại nhạc nào).',
    examples: [
      {
        ja: 'どんな スポーツが 好きですか。― サッカーが 好きです。',
        kana: 'どんな すぽーつが すきですか。― さっかーが すきです。',
        vi: 'Bạn thích môn thể thao nào? — Tôi thích bóng đá.'
      }
    ]
  },
  {
    id: 'g9-4',
    pattern: 'Phó từ chỉ mức độ & số lượng',
    meaningVi: 'よく / だいたい / たくさん / 少し / あまり / 全然',
    explanationVi:
      'Nhóm chỉ mức độ hiểu/làm: よく (rõ/nhiều), だいたい (đại khái), 少し (một ít), あまり (+ phủ định: không mấy), 全然 (+ phủ định: hoàn toàn không). Nhóm chỉ số lượng: たくさん (nhiều), 少し (ít), あまり / 全然 (+ phủ định).',
    examples: [
      {
        ja: '漢字が あまり わかりません。',
        kana: 'かんじが あまり わかりません。',
        vi: 'Tôi không hiểu chữ Hán lắm.'
      },
      {
        ja: 'お金が 全然 ありません。',
        kana: 'おかねが ぜんぜん ありません。',
        vi: 'Tôi hoàn toàn không có tiền.'
      }
    ]
  },
  {
    id: 'g9-5',
    pattern: 'Mệnh đề 1 から、Mệnh đề 2',
    meaningVi: 'Vì Mệnh đề 1 nên Mệnh đề 2',
    explanationVi:
      'Trợ từ nối から đặt cuối mệnh đề 1 để giải thích nguyên nhân dẫn đến kết quả hoặc hành động ở mệnh đề 2. Nếu chỉ trả lời riêng lý do thì kết thúc bằng 〜から です.',
    examples: [
      {
        ja: '時間が ありませんから、新聞を 読みません。',
        kana: 'じかんが ありませんから、しんぶんを よみません。',
        vi: 'Vì không có thời gian nên tôi không đọc báo.'
      }
    ]
  },
  {
    id: 'g9-6',
    pattern: 'どうして 〜か',
    meaningVi: 'Tại sao lại ...? (Hỏi lý do)',
    explanationVi:
      'Nghi vấn từ どうして dùng ở đầu câu để hỏi nguyên nhân. Câu trả lời luôn kết thúc bằng から (hoặc から です).',
    examples: [
      {
        ja: 'どうして きのう 早く 帰りましたか。― 用事が ありましたから。',
        kana: 'どうして きのう はやく かえりましたか。― ようじが ありましたから。',
        vi: 'Tại sao hôm qua bạn về sớm? — Vì tôi có việc bận.'
      }
    ]
  }
];

export const GRAMMAR_L10: readonly GrammarPoint[] = [
  {
    id: 'g10-1',
    pattern: 'N が あります / います',
    meaningVi: 'Có (tồn tại) đồ vật / người & động vật',
    explanationVi:
      'あります dùng cho đồ vật, thực vật và những vật không tự di chuyển. います dùng cho người và động vật (sinh vật tự di chuyển).',
    examples: [
      {
        ja: 'あそこに コンビニが あります。',
        kana: 'あそこに こんびにが あります。',
        vi: 'Đằng kia có một cửa hàng tiện lợi.'
      },
      {
        ja: 'ロビーに 佐藤さんが います。',
        kana: 'ろびーに さとうさんが います。',
        vi: 'Ở sảnh có chị Sato.'
      }
    ]
  },
  {
    id: 'g10-2',
    pattern: '[Địa điểm] に N が あります / います',
    meaningVi: 'Ở [Địa điểm] có N',
    explanationVi:
      'Mẫu câu giới thiệu sự tồn tại của một đối tượng N tại nơi chốn cụ thể. Trợ từ に đánh dấu nơi tồn tại; câu hỏi cho N dùng 何 (đồ vật) hoặc だれ (người).',
    examples: [
      {
        ja: 'わたしの 部屋に 机が あります。',
        kana: 'わたしの へやに つくえが あります。',
        vi: 'Trong phòng tôi có một cái bàn.'
      },
      {
        ja: '公園に だれも いません。',
        kana: 'こうえんに だれも いません。',
        vi: 'Ở công viên không có ai cả.'
      }
    ]
  },
  {
    id: 'g10-3',
    pattern: 'N は [Địa điểm] に あります / います',
    meaningVi: 'N đang ở tại [Địa điểm]',
    explanationVi:
      'Đặt N lên làm chủ đề bằng trợ từ は khi muốn thông báo hoặc hỏi vị trí hiện tại của một đối tượng N đã biết trước.',
    examples: [
      {
        ja: 'ミラーさんは 事務所に います。',
        kana: 'みらーさんは じむしょに います。',
        vi: 'Anh Miller đang ở văn phòng.'
      },
      {
        ja: '東京ディズニーランドは 千葉県に あります。',
        kana: 'とうきょうでぃずにーらんどは ちばけんに あります。',
        vi: 'Tokyo Disneyland ở tỉnh Chiba.'
      }
    ]
  },
  {
    id: 'g10-4',
    pattern: 'N1 の N2 (11 danh từ chỉ vị trí)',
    meaningVi: 'Ở phía trên/dưới/trước/sau/trong/ngoài... của N1',
    explanationVi:
      'N2 là một trong 11 danh từ chỉ vị trí: うえ (trên), した (dưới), まえ (trước), うしろ (sau), みぎ (phải), ひだり (trái), なか (trong), そと (ngoài), となり (bên cạnh), ちかく (gần), あいだ (giữa).',
    examples: [
      {
        ja: '机の 上に 写真が あります。',
        kana: 'つくえの うえに しゃしんが あります。',
        vi: 'Ở trên bàn có tấm ảnh.'
      },
      {
        ja: '郵便局は 銀行と 本屋の 間に あります。',
        kana: 'ゆうびんきょくは ぎんこうと ほんやの あいだに あります。',
        vi: 'Bưu điện nằm ở giữa ngân hàng và hiệu sách.'
      }
    ]
  },
  {
    id: 'g10-5',
    pattern: 'N1 や N2 [など]',
    meaningVi: 'N1, N2 và những thứ tương tự (Liệt kê không hết)',
    explanationVi:
      'Khác với と liệt kê toàn bộ, trợ từ や dùng để nêu ra một vài ví dụ tiêu biểu trong nhiều thứ. Có thể thêm など ở cuối danh từ liệt kê để nhấn mạnh "vân vân".',
    examples: [
      {
        ja: '箱の 中に 手紙や 写真などが あります。',
        kana: 'はこの なかに てがみや しゃしんなどが あります。',
        vi: 'Trong hộp có thư, ảnh và nhiều thứ khác.'
      }
    ]
  },
  {
    id: 'g10-6',
    pattern: '〜ですか (Xác nhận lại đối tượng)',
    meaningVi: 'Xác nhận khi tìm đồ hoặc hỏi đường',
    explanationVi:
      'Dùng cuối cụm danh từ khi muốn hỏi xác nhận lại đúng món đồ hay tên thương hiệu/vật phẩm mà đối phương đang nhắc đến.',
    examples: [
      {
        ja: 'すみません、ナンプラーは ありませんか。― ナンプラーですか。あそこに ありますよ。',
        kana: 'すみません、なんぷらーは ありませんか。― なんぷらーですか。あそこに ありますよ。',
        vi: 'Xin lỗi, ở đây có nước mắm không? — Nước mắm ạ? Ở đằng kia đấy.'
      }
    ]
  }
];
