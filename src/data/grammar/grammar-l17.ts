import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L17: readonly GrammarPoint[] = [
  {
    id: 'g17-1',
    pattern: 'Cách chia Thể ない (Vない) của 3 nhóm động từ',
    meaningVi: 'Biến đổi từ thể ます sang thể phủ định ngắn Vない',
    explanationVi:
      '• Nhóm I (đổi chữ đứng trước ます từ cột い sang cột あ cùng hàng rồi cộng ない): Ví dụ: かきます (cột き) → かかない (cột か); まちます (ち) → またない (た); のみます (み) → のまない (ま).\n• 2 Ngoại lệ Nhóm I bắt buộc nhớ: Đuôi い trước ます KHÔNG đổi thành あ mà phải đổi sang わ + ない (VD: 買います → かわない, 吸います → すわない); Động từ あります đổi ngắn thành ない (không phải あらない).\n• Nhóm II: Chỉ cần bỏ ます rồi gắn ない (VD: 食べます → たべない; ngoại lệ cột い: 起きます → おきない, 見ます → みない).\n• Nhóm III: します → しない (VD: 勉強します → べんきょうしない); きます(来ます) → こない (đọc là こない, không phải きない).',
    examples: [
      {
        ja: '書きます → 書かない / 買います → 買わない / 待ちます → 待たない',
        kana: 'かきます → かかない / かいます → かわない / まちます → またない',
        vi: 'Nhóm I đổi sang hàng あ + ない (riêng い → わない).'
      },
      {
        ja: '食べます → 食べない / 起きます → 起きない / 見ます → 見ない',
        kana: 'たべます → たべない / おきます → おきない / みます → みない',
        vi: 'Nhóm II bỏ ます + ない.'
      },
      {
        ja: '来ます → 来ない（こない）/ します → しない / あります → ない',
        kana: 'きます → こない / します → しない / あります → ない',
        vi: 'Nhóm III và ngoại lệ đặc biệt あります → ない.'
      }
    ],
    drill: {
      promptJa: 'Thể ない đúng của 「吸います」「来ます」「あります」 lần lượt là:',
      promptVi: 'Kiểm tra 3 trường hợp dễ sai nhất của Thể ない.',
      options: [
        'すあない / きない / あらない',
        'すわない / こない / ない',
        'すわない / きない / ない',
        'すわらない / こない / あらない'
      ],
      correctIndex: 1,
      hintVi: '吸います → 吸わない (い→わ), 来ます → こない, あります → ない.'
    }
  },
  {
    id: 'g17-2',
    pattern: 'Vないで ください',
    meaningVi: 'Xin đừng làm V',
    explanationVi:
      'Yêu cầu hoặc khuyên bảo người nghe không thực hiện một hành động nào đó một cách lịch sự.',
    examples: [
      {
        ja: 'ここで 写真を 撮らないで ください。',
        kana: 'ここで しゃしんを とらないで ください。',
        vi: 'Xin đừng chụp ảnh ở đây.'
      },
      {
        ja: 'わたしの ことは 心配しないで ください。',
        kana: 'わたしの ことは しんぱいしないで ください。',
        vi: 'Xin đừng lo lắng cho tôi.'
      },
      {
        ja: 'きょうは お風呂に 入らないで ください。',
        kana: 'きょうは おふろに はいらないで ください。',
        vi: 'Hôm nay anh đừng tắm bồn nhé (lời dặn của bác sĩ).'
      }
    ],
    drill: {
      promptJa: '危ないですから、機械に （　）。（さわります = chạm vào）',
      promptVi: 'Vì nguy hiểm nên xin đừng chạm vào máy.',
      options: [
        'さわらないで ください',
        'さわって ください',
        'さわりないで ください',
        'さわらなくて ください'
      ],
      correctIndex: 0,
      hintVi: 'さわります (Nhóm I) → さわらない + で ください.'
    }
  },
  {
    id: 'g17-3',
    pattern: 'Vなければ なりません',
    meaningVi: 'Phải làm V (Nghĩa vụ, bắt buộc)',
    explanationVi:
      'Lấy Vない bỏ い cộng với ければ なりません, diễn tả việc bắt buộc phải làm bất chấp ý muốn chủ quan (nội quy, trách nhiệm, tình huống). Quá khứ dùng 〜なければ なりませんでした.',
    examples: [
      {
        ja: '毎日 薬を 飲まなければ なりません。',
        kana: 'まいにち くすりを のまなければ なりません。',
        vi: 'Mỗi ngày tôi phải uống thuốc.'
      },
      {
        ja: 'きょうは 早く 帰らなければ なりません。',
        kana: 'きょうは はやく かえらなければ なりません。',
        vi: 'Hôm nay tôi phải về sớm.'
      },
      {
        ja: 'きのうは 残業しなければ なりませんでした。',
        kana: 'きのうは ざんぎょうしなければ なりませんでした。',
        vi: 'Hôm qua tôi đã phải làm thêm giờ.'
      }
    ],
    drill: {
      promptJa: 'あした テストが ありますから、今晩 （　）。',
      promptVi: 'Vì mai có bài kiểm tra nên tối nay phải học bài.',
      options: [
        '勉強しないと なりません',
        '勉強しなければ なりません',
        '勉強しない なりません',
        '勉強しなくて なりません'
      ],
      correctIndex: 1,
      hintVi: 'Thể ない của 勉強します là 勉強しない → bỏ い + ければなりません.'
    }
  },
  {
    id: 'g17-4',
    pattern: 'Vなくても いいです',
    meaningVi: 'Không cần phải làm V cũng được',
    explanationVi:
      'Lấy Vない bỏ い cộng với くても いいです, diễn tả sự không bắt buộc. Đây là cách trả lời phủ định tự nhiên cho câu hỏi Vなければ なりませんか.',
    examples: [
      {
        ja: 'あした 来なくても いいです。',
        kana: 'あした こなくても いいです。',
        vi: 'Ngày mai bạn không cần đến cũng được.'
      },
      {
        ja: '靴を 脱がなければ なりませんか。― いいえ、脱がなくても いいです。',
        kana: 'くつを ぬがなければ なりませんか。― いいえ、ぬがなくても いいです。',
        vi: 'Có phải cởi giày không ạ? — Không, không cần cởi cũng được.'
      },
      {
        ja: '名前は 書かなくても いいですよ。',
        kana: 'なまえは かかなくても いいですよ。',
        vi: 'Không cần viết tên vào cũng được đâu.'
      }
    ],
    drill: {
      promptJa: '保険証を 出さなければ なりませんか。― いいえ、きょうは （　）。',
      promptVi:
        'Tôi có phải xuất trình thẻ bảo hiểm không? — Không, hôm nay không cần nộp cũng được.',
      options: [
        '出さなくても いいです',
        '出さないで ください',
        '出しては いけません',
        '出さなければ なりません'
      ],
      correctIndex: 0,
      hintVi: 'Trả lời không bắt buộc cho câu hỏi Vなければ なりませんか dùng Vなくても いいです.'
    }
  },
  {
    id: 'g17-5',
    pattern: 'Chủ đề hóa tân ngữ (N は 〜)',
    meaningVi: 'Đưa tân ngữ lên đầu câu làm chủ đề',
    explanationVi:
      'Thay trợ từ を bằng は để nhấn mạnh hoặc đưa đối tượng lên làm chủ đề câu (thường đứng trước trong câu yêu cầu hoặc khuyên bảo như 荷物は ここに 置いて ください).',
    examples: [
      {
        ja: '保険証は 受付で 見せて ください。',
        kana: 'ほけんしょうは うけつけで みせて ください。',
        vi: 'Thẻ bảo hiểm thì xin hãy xuất trình ở quầy tiếp tân.'
      },
      {
        ja: '靴は あそこで 脱いで ください。',
        kana: 'くつは あそこで ぬいで ください。',
        vi: 'Giày thì xin hãy cởi ở đằng kia.'
      },
      {
        ja: '重い 荷物は ここに 置いても いいですよ。',
        kana: 'おもい にもつは ここに おいても いいですよ。',
        vi: 'Hành lý nặng thì bạn để ở đây cũng được nhé.'
      }
    ],
    drill: {
      promptJa: 'Đưa tân ngữ thành chủ đề nhấn mạnh: 「ここに ごみを 捨てないで ください」 →',
      promptVi: 'Chọn câu viết lại đúng bằng cách đưa ごみ lên làm chủ đề.',
      options: [
        'ごみをは ここに 捨てないで ください。',
        'ごみは ここに 捨てないで ください。',
        'ごみが ここに 捨てないで ください。',
        'ごみに ここに 捨てないで ください。'
      ],
      correctIndex: 1,
      hintVi: 'は thay thế hoàn toàn trợ từ を (không viết đồng thời をは).'
    }
  },
  {
    id: 'g17-6',
    pattern: 'N (thời điểm) までに V',
    meaningVi: 'Làm V chậm nhất là trước thời hạn N',
    explanationVi:
      'Chỉ hạn chót phải hoàn tất hành động trước thời điểm N (khác với まで chỉ một hành động duy trì liên tục tới mốc N).',
    examples: [
      {
        ja: 'レポートは 金曜日までに 出さなければ なりません。',
        kana: 'れぽーとは きんようびまでに ださなければ なりません。',
        vi: 'Báo cáo phải nộp chậm nhất là trước thứ Sáu.'
      },
      {
        ja: '5時までに 会社へ 帰らなければ なりません。',
        kana: 'ごじまでに かいしゃへ かえらなければ なりません。',
        vi: 'Tôi phải quay về công ty trước 5 giờ.'
      },
      {
        ja: '本は 来週の 水曜日までに 返して ください。',
        kana: 'ほんは らいしゅうの すいようびまでに かえして ください。',
        vi: 'Sách thì vui lòng trả chậm nhất trước thứ Tư tuần sau.'
      }
    ],
    drill: {
      promptJa: '図書館の 本は 2週間以内（10日）（　） 返さなければ なりません。',
      promptVi: 'Sách thư viện phải trả chậm nhất trước ngày mùng 10.',
      options: ['まで', 'までに', 'から', 'ごろ'],
      correctIndex: 1,
      hintVi: 'Mốc hạn chót để hoàn tất một việc ngắn (nộp, trả, về) dùng までに.'
    }
  }
];
