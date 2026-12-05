import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L14: readonly GrammarPoint[] = [
  {
    id: 'g14-1',
    pattern: 'Phân loại 3 nhóm động từ + Mẹo nhận diện Nhóm II & Nhóm III',
    meaningVi: 'Quy tắc chuẩn + Ngoại lệ cột い (Nhóm II) + Mẹo đếm Hiragana / Katakana (Nhóm III)',
    explanationVi:
      '• Nhóm I: Âm trước ます thuộc cột い (nhớ 1–2 chữ Hiragana trước します như かします, けします, はなします cũng là Nhóm I).\n• Nhóm II: Âm trước ます thuộc cột え (あけます, しめます, たべます...) + BẢNG NGOẠI LỆ CỘT い trước ます bắt buộc thuộc: おきます (き), みます (み), います (い), かります (り), できます (き), あびます (び), 降[お]ります (り - xuống xe), 着[き]ます (き - mặc), たります (り).\n• Nhóm III: きます, します và Danh từ + します.\n• MẸO NHANH không chữ Hán: Trước します có ≥ 3 chữ Hiragana (べんきょうします, さんぽします, うんてんします) là Nhóm III (trừ động từ ghép như おもいだします); dùng Katakana + (を)します (コピーします, テニスをします) luôn là Nhóm III!',
    examples: [
      {
        ja: 'Nhóm I: 書きます・飲みます・貸します(か: 1 chữ) / 話します(はな: 2 chữ)',
        kana: 'かきます・のみます・かします・はなします',
        vi: 'Âm cột い trước ます và từ có 1–2 Hiragana trước します.'
      },
      {
        ja: 'Nhóm II đặc biệt cột い: 起きます・見ます・います・借ります・できます・浴びます・降ります[おり]・着ます',
        kana: 'おきます・みます・います・かります・できます・あびます・おります・きます',
        vi: 'Tuy có âm cột い trước ます nhưng đều chia Nhóm II (chỉ bỏ ます thêm て).'
      },
      {
        ja: 'Nhóm III mẹo nhanh: べんきょうします(5 chữ) / さんぽします(3 chữ) / コピー(を)します',
        kana: 'べんきょうします・さんぽします・こぴーします',
        vi: 'Từ ≥3 Hiragana trước します hoặc Katakana + (を)します đều là Nhóm III.'
      }
    ],
    drill: {
      promptJa: 'Động từ nào sau đây thuộc NHÓM II (ngoại lệ cột い trước ます)?',
      promptVi: 'Phân biệt ngoại lệ Nhóm II với động từ Nhóm I dễ nhầm.',
      options: [
        '入ります（はいります）',
        '起きます（おきます）',
        '帰ります（かえります）',
        '貸します（かします）'
      ],
      correctIndex: 1,
      hintVi:
        '起きます (dậy), 見ます, います, 借ります, できます, 浴びます thuộc bảng ngoại lệ Nhóm II.'
    }
  },
  {
    id: 'g14-2',
    pattern: 'Quy tắc chia Thể て (Vて) của động từ',
    meaningVi: 'Cách biến đổi từ thể ます sang thể て',
    explanationVi:
      '• Quy tắc chung: Bỏ đuôi ます rồi nhìn vào chữ Hiragana đứng ngay trước ます để biến đổi theo 3 nhóm.\n• Nhóm I (bỏ luôn chữ đứng trước ます rồi đổi sang đuôi tương ứng): い・ち・り → thay bằng って (VD: 買います→かって, 待ちます→まって, 取ります→とって); み・び・に → thay bằng んで (VD: 飲みます→のんで, 呼びます→よんで); き → thay bằng いて (VD: 書きます→かいて | NGOẠI LỆ DUY NHẤT: 行きます → いって); ぎ → thay bằng いで (VD: 急ぎます→いそいで); し → giữ し và gắn て thành して (VD: 話します→はなして, 消します→けして)\n• Nhóm II (cột え và 9 ngoại lệ cột い): Không cần đổi âm, chỉ bỏ ます rồi cộng trực tiếp với て (VD: 食べます → たべて; ngoại lệ cột い: 起きます → おきて, 見ます → みて, 借ります → かりて).\n• Nhóm III (Bất quy tắc & Danh từ + します): bỏ ます cộng て → します → して (VD: 勉強します→べんきょうして, コピーします→コピーして); きます(来ます) → きて.',
    examples: [
      {
        ja: '書きます → 書いて / 急ぎます → 急いで / 話します → 話して',
        kana: 'かきます → かいて / いそぎます → いそいで / はなします → はなして',
        vi: 'Đuôi き → いて, ぎ → いで, し → して.'
      },
      {
        ja: '待ちます → 待って / 帰ります → 帰って / 飲みます → 飲んで',
        kana: 'まちます → まって / かえります → かえって / のみます → のんで',
        vi: 'Đuôi い・ち・り → って; み・び・に → んで.'
      },
      {
        ja: '食べます → 食べて / 起きます → 起きて / コピーします → コピーして / 行きます → 行って',
        kana: 'たべます → たべて / おきます → おきて / こぴーして / いって',
        vi: 'Nhóm II, Nhóm III Katakana và ngoại lệ đặc biệt 行って.'
      }
    ],
    drill: {
      promptJa: 'Thể て đúng của 「行きます」「呼びます」「起きます」 lần lượt là:',
      promptVi: 'Kiểm tra cả 3 bẫy: ngoại lệ 行きます, nhóm みび và Nhóm II cột い.',
      options: [
        'いいて / よびて / おきって',
        'いって / よんで / おきて',
        'いって / よびんで / おきいて',
        'いきって / よんで / おきて'
      ],
      correctIndex: 1,
      hintVi: '行きます → いって; 呼びます (び) → よんで; 起きます (Nhóm II ngoại lệ) → おきて.'
    }
  },
  {
    id: 'g14-3',
    pattern: 'Vて ください & Quy tắc "Đứng đâu / Ngồi đâu dùng に"',
    meaningVi: 'Hãy làm V (Lưu ý trợ từ に với động từ chỉ vị trí tiếp xúc)',
    explanationVi:
      'Vて ください dùng để nhờ vả, chỉ dẫn hoặc mời lịch sự. Chú ý quy tắc trợ từ quan trọng: Đứng đâu, ngồi đâu, vào đâu, đỗ xe ở đâu ĐỀU DÙNG TRỢ TỪ に (いすに 座ります, ドアの前に 立ちます, 喫茶店に 入ります, 花屋の前に 止めます) — khác với で (nơi làm việc/ăn uống) và を (rời khỏi 喫茶店を出ます).',
    examples: [
      {
        ja: 'すみませんが、ここに 名前を 書いて ください。',
        kana: 'すみませんが、ここに なまえを かいて ください。',
        vi: 'Xin lỗi, vui lòng viết tên vào đây ạ.'
      },
      {
        ja: 'どうぞ この いすに 座って ください。（Ngồi đâu dùng に）',
        kana: 'どうぞ この いすに すわって ください。',
        vi: 'Xin mời anh/chị ngồi vào chiếc ghế này.'
      },
      {
        ja: 'ドアの 前に 立たないで、中に 入って ください。（Đứng đâu / vào đâu dùng に）',
        kana: 'どあの まえに たたないで、なかに はいって ください。',
        vi: 'Xin đừng đứng trước cửa mà hãy bước vào bên trong.'
      }
    ],
    drill: {
      promptJa: '疲れましたね。どうぞ あの いす（　） 座って ください。',
      promptVi: 'Anh mệt rồi nhỉ. Xin mời ngồi vào chiếc ghế đằng kia.',
      options: ['で', 'を', 'に', 'へ'],
      correctIndex: 2,
      hintVi:
        'Động từ định vị điểm đứng/ngồi/vào/đỗ (座ります, 立ちます, 入ります, 止めます) luôn dùng に.'
    }
  },
  {
    id: 'g14-4',
    pattern: 'Vて います (Hành động đang diễn ra)',
    meaningVi: 'Đang thực hiện hành động V',
    explanationVi:
      'Diễn tả hành động đang xảy ra ngay tại thời điểm nói (tương đương thì hiện tại tiếp diễn).',
    examples: [
      {
        ja: 'ミラーさんは 今 電話を かけて います。',
        kana: 'みらーさんは いま でんわを かけて います。',
        vi: 'Anh Miller hiện đang gọi điện thoại.'
      },
      {
        ja: '今 雨が 降って いますか。― はい、降って います。',
        kana: 'いま あめが ふって いますか。― はい、ふって います。',
        vi: 'Bây giờ trời đang mưa phải không? — Vâng, đang mưa.'
      },
      {
        ja: '山下先生は 今 資料を コピーして います。',
        kana: 'やましたせんせいは いま しりょうを こぴーして います。',
        vi: 'Thầy Yamashita hiện đang photo tài liệu.'
      }
    ],
    drill: {
      promptJa: '佐藤さんは 今 会議室で 資料を （　）。',
      promptVi: 'Chị Sato hiện đang đọc tài liệu trong phòng họp.',
      options: ['読んで います', '読みて います', '読んで あります', '読む います'],
      correctIndex: 0,
      hintVi: '読みます thuộc Nhóm I đuôi み → んで + います = 読んで います.'
    }
  },
  {
    id: 'g14-5',
    pattern: 'V (bỏ ます) + ましょうか',
    meaningVi: 'Để tôi làm V giúp bạn nhé?',
    explanationVi:
      'Dùng khi người nói chủ động đề nghị làm giúp người nghe một việc gì đó (mang vác, gọi taxi, mở cửa sổ...).',
    examples: [
      {
        ja: '荷物を 持ちましょうか。― すみません、お願いします。',
        kana: 'にもつを もちましょうか。― すみません、おねがいします。',
        vi: 'Để tôi xách hành lý giúp anh nhé? — Xin lỗi, nhờ anh ạ.'
      },
      {
        ja: '傘を 貸しましょうか。― ええ、ありがとうございます。',
        kana: 'かさを かしましょうか。― ええ、ありがとうございます。',
        vi: 'Để tôi cho bạn mượn ô nhé? — Ừ, cảm ơn bạn.'
      },
      {
        ja: '駅まで 迎えに 行きましょうか。',
        kana: 'えきまで むかえに いきましょうか。',
        vi: 'Để tôi ra ga đón anh nhé?'
      }
    ],
    drill: {
      promptJa: 'Thấy bạn đang xách nhiều đồ nặng, bạn nói lịch sự thế nào?',
      promptVi: 'Đề nghị giúp đỡ bằng mẫu Vましょうか.',
      options: ['手伝いましょうか。', '手伝ってください。', '手伝いませんか。', '手伝いましたか。'],
      correctIndex: 0,
      hintVi: 'Chủ động ngỏ ý làm giúp ai việc gì dùng V(bỏ ます) + ましょうか.'
    }
  },
  {
    id: 'g14-6',
    pattern: 'N が V (Hiện tượng tự nhiên & Tự động từ trực quan)',
    meaningVi: 'Các động từ theo hướng tự nhiên (mưa rơi, tuyết rơi, hoa nở...) đi với が',
    explanationVi:
      'Mọi hiện tượng tự nhiên xảy ra khách quan hoặc sự việc đập vào mắt không do người nói chủ động tác động ĐỀU dùng trợ từ が: 雨が 降ります (mưa rơi), 雪が 降ります (tuyết rơi), 風が 吹きます (gió thổi), 桜が 咲きます (hoa nở), 電車が 来ます (tàu đến). Đặc biệt phân biệt: 雨が 降ります[ふります] (Nhóm I, dùng が) vs 電車を 降ります[おります] (Nhóm II, dùng を).',
    examples: [
      {
        ja: '今 外で 雨が 降って います。',
        kana: 'いま そとで あめが ふって います。',
        vi: 'Bây giờ bên ngoài trời đang mưa.'
      },
      {
        ja: '冬になると、北海道で 雪が 降ります。',
        kana: 'ふゆになると、ほっかいどうで ゆきが ふります。',
        vi: 'Cứ vào mùa đông thì tuyết rơi ở Hokkaido.'
      },
      {
        ja: 'あ、バスが 来ましたよ。急ぎましょう。',
        kana: 'あ、ばすが きましたよ。いそぎましょう。',
        vi: 'Ồ, xe buýt đến rồi kìa. Nhanh lên nào.'
      }
    ],
    drill: {
      promptJa: '今朝 寒いから、たくさん 雪（　） 降って います。',
      promptVi: 'Sáng nay trời lạnh nên tuyết đang rơi rất nhiều.',
      options: ['を', 'が', 'に', 'で'],
      correctIndex: 1,
      hintVi:
        'Các động từ theo hướng tự nhiên (mưa/tuyết rơi, gió thổi, hoa nở) luôn đi với trợ từ が.'
    }
  },
  {
    id: 'g14-7',
    pattern: 'すみませんが、〜',
    meaningVi: 'Xin lỗi nhưng... (Mở đầu lời nhờ vả)',
    explanationVi:
      'Cụm giao tiếp mở đầu lịch sự trước khi đưa ra câu hỏi hoặc yêu cầu Vて ください để giảm cảm giác ra lệnh.',
    examples: [
      {
        ja: 'すみませんが、塩を 取って ください。',
        kana: 'すみませんが、しおを とって ください。',
        vi: 'Xin lỗi, làm ơn lấy giúp tôi lọ muối.'
      },
      {
        ja: 'すみませんが、もう一度 ゆっくり 言って ください。',
        kana: 'すみませんが、もういちど ゆっくり いって ください。',
        vi: 'Xin lỗi, vui lòng nói chậm lại một lần nữa ạ.'
      },
      {
        ja: 'すみませんが、駅への 道を 教えて ください。',
        kana: 'すみませんが、えきへの みちを おしえて ください。',
        vi: 'Xin lỗi, làm ơn chỉ giúp tôi đường ra nhà ga ạ.'
      }
    ],
    drill: {
      promptJa: '（　）、電話番号を もう 一度 書いて ください。',
      promptVi: 'Xin lỗi nhưng làm ơn viết lại số điện thoại thêm một lần nữa.',
      options: ['いただきますが', 'すみませんが', '失礼ですが', 'ありがとうが'],
      correctIndex: 1,
      hintVi: 'Mở đầu lời nhờ vả lịch sự trong Bài 14 dùng すみませんが.'
    }
  }
];
