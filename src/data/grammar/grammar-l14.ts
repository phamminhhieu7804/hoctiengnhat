import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L14: readonly GrammarPoint[] = [
  {
    id: 'g14-1',
    pattern: 'Phân loại 3 nhóm động từ (Nhóm I, II, III)',
    meaningVi: 'Quy tắc nhận biết nhóm động từ theo thể ます',
    explanationVi:
      'Nhóm I: âm trước ます thuộc cột い (かきます, のみます). Nhóm II: âm trước ます thuộc cột え (たべます, あけます) cùng một số động từ cột い đặc biệt (みます, おきます, かります, います, できます, あびます, おります...). Nhóm III: します (và N+します) cùng với きます.',
    examples: [
      {
        ja: 'Nhóm I: 書きます・飲みます・待ちます・急ぎます',
        kana: 'かきます・のみます・まちます・いそぎます',
        vi: 'Các động từ cột い trước ます (đa số thuộc nhóm I).'
      },
      {
        ja: 'Nhóm II: 食べます・開けます・起きます・見ます・借ります',
        kana: 'たべます・あけます・おきます・みます・かります',
        vi: 'Các động từ cột え và ngoại lệ cột い (nhóm II).'
      },
      {
        ja: 'Nhóm III: 来ます（きます）・します・コピーします',
        kana: 'きます・します・こぴーします',
        vi: 'Chỉ có 2 động từ gốc là 来ます và します.'
      }
    ],
    drill: {
      promptJa: 'Động từ nào sau đây thuộc NHÓM II (bất quy tắc cột い)?',
      promptVi: 'Phân biệt động từ đặc biệt nhóm II với nhóm I.',
      options: ['書きます', '起きます', '飲みます', '行きます'],
      correctIndex: 1,
      hintVi: '起きます (dậy), 見ます, 借ります, います thuộc Nhóm II nên chia thể て là 起きて.'
    }
  },
  {
    id: 'g14-2',
    pattern: 'Quy tắc chia Thể て (Vて) của động từ',
    meaningVi: 'Cách biến đổi từ thể ます sang thể て',
    explanationVi:
      'Nhóm I: い・ち・り → って; み・び・に → んで; き → いて (ngoại lệ 行きます → 行って); ぎ → いで; し → して. Nhóm II: bỏ ます + て. Nhóm III: します → して, きます → きて.',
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
        ja: '食べます → 食べて / 来ます → 来て / します → して / 行きます → 行って',
        kana: 'たべます → たべて / きます → きて / します → して / いきます → いって',
        vi: 'Nhóm II, nhóm III và ngoại lệ đặc biệt 行って.'
      }
    ],
    drill: {
      promptJa: 'Thể て đúng của 「行きます」 và 「呼びます」 lần lượt là:',
      promptVi: 'Nhớ ngoại lệ 行きます và nhóm み・び・に.',
      options: ['いいて / よびて', 'いって / よんで', 'いって / よびんで', 'いきって / よんで'],
      correctIndex: 1,
      hintVi: '行きます là ngoại lệ thành いって; 呼びます (đuôi び) thành よんで.'
    }
  },
  {
    id: 'g14-3',
    pattern: 'Vて ください',
    meaningVi: 'Hãy làm V (Yêu cầu, nhờ vả hoặc khuyên mời)',
    explanationVi:
      'Dùng để nhờ vả, chỉ dẫn hoặc mời một cách lịch sự. Để nhờ vả nhẹ nhàng hơn, thường mở đầu bằng すみませんが hoặc gắn kèm ちょっと.',
    examples: [
      {
        ja: 'ここに 名前を 書いて ください。',
        kana: 'ここに なまえを かいて ください。',
        vi: 'Xin hãy viết tên vào đây.'
      },
      {
        ja: 'すみませんが、あの 窓を 開けて ください。',
        kana: 'すみませんが、あの まどを あけて ください。',
        vi: 'Xin lỗi, làm ơn mở giúp tôi cửa sổ kia.'
      },
      {
        ja: 'どうぞ たくさん 食べて ください。',
        kana: 'どうぞ たくさん たべて ください。',
        vi: 'Xin mời ăn thật nhiều nhé.'
      }
    ],
    drill: {
      promptJa: 'エアコンを （　） ください。（つけます = bật lên）',
      promptVi: 'Xin hãy bật điều hòa lên.',
      options: ['つかって', 'つけて', 'つけって', 'つきって'],
      correctIndex: 1,
      hintVi: 'つけます thuộc Nhóm II (âm け cột え) nên chia là つけて.'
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
        ja: '山下先生は 今 コピーを して います。',
        kana: 'やましたせんせいは いま こぴーを して います。',
        vi: 'Thầy Yamashita hiện đang photo tài liệu.'
      }
    ],
    drill: {
      promptJa: '佐藤さんは 今 会議室で 資料を （　）。',
      promptVi: 'Chị Sato hiện đang đọc tài liệu trong phòng họp.',
      options: ['読んで います', '読みて います', '読んで あります', '読む います'],
      correctIndex: 0,
      hintVi: '読(よ)みます thuộc nhóm I đuôi み → んで + います = 読んで います.'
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
    pattern: 'N が V (Hiện tượng tự nhiên / Trực quan)',
    meaningVi: 'Miêu tả hiện tượng tự nhiên hoặc sự việc đập vào mắt',
    explanationVi:
      'Khi mô tả hiện tượng tự nhiên (雨が降ります, 雪が降ります) hoặc tình huống diễn ra trước mắt người nói, chủ thể thực hiện đi với trợ từ が thay cho は.',
    examples: [
      {
        ja: 'あ、電車が 来ましたよ。',
        kana: 'あ、でんしゃが きましたよ。',
        vi: 'Ồ, tàu điện đến rồi kìa.'
      },
      {
        ja: '今朝 雪が 降りました。',
        kana: 'けさ ゆきが ふりました。',
        vi: 'Sáng nay tuyết đã rơi.'
      },
      {
        ja: 'あそこに 白い バスが 止まって います。',
        kana: 'あそこに しろい ばすが とまって います。',
        vi: 'Ở đằng kia có một chiếc xe buýt trắng đang dừng.'
      }
    ],
    drill: {
      promptJa: 'あ、雨が （　） きましたよ。傘を さしましょう。',
      promptVi: 'Ồ, trời bắt đầu mưa rồi kìa. Mở ô thôi.',
      options: ['は / 降って', 'が / 降って', 'を / 降りて', 'に / 降って'],
      correctIndex: 1,
      hintVi: 'Hiện tượng tự nhiên (mưa/tuyết) dùng trợ từ が; 降ります chia thành 降って.'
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
