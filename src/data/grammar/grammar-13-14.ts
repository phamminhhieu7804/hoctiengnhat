import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L13: readonly GrammarPoint[] = [
  {
    id: 'g13-1',
    pattern: 'N が 欲しいです (ほしいです)',
    meaningVi: 'Muốn có N (Đồ vật / Người)',
    explanationVi:
      'Diễn tả mong muốn sở hữu của bản thân người nói (hoặc hỏi người nghe). 欲しい là tính từ đuôi い nên chia phủ định là ほしくないです, quá khứ là ほしかったです. Đối tượng mong muốn đi kèm trợ từ が.',
    examples: [
      {
        ja: 'わたしは 新しい 車が ほしいです。',
        kana: 'わたしは あたらしい くるまが ほしいです。',
        vi: 'Tôi muốn có một chiếc xe hơi mới.'
      },
      {
        ja: '子どもが ほしいですか。― いいえ、今は ほしくないです。',
        kana: 'こどもが ほしいですか。― いいえ、いまは ほしくないです。',
        vi: 'Bạn có muốn có con không? — Không, bây giờ tôi chưa muốn.'
      }
    ]
  },
  {
    id: 'g13-2',
    pattern: 'V (bỏ ます) + たいです',
    meaningVi: 'Muốn làm hành động V',
    explanationVi:
      'Động từ bỏ ます cộng thêm たいです diễn tả mong muốn thực hiện hành động của người nói (chia như tính từ đuôi い: 〜たくないです / 〜たかったです). Tân ngữ có thể dùng が hoặc を; các trợ từ khác (へ, に, で) giữ nguyên. Không dùng để từ chối lời mời trực tiếp.',
    examples: [
      {
        ja: 'わたしは 沖縄へ 行きたいです。',
        kana: 'わたしは おきなわへ いきたいです。',
        vi: 'Tôi muốn đi Okinawa.'
      },
      {
        ja: 'すしを(が) 食べたいです。',
        kana: 'すしを(が) たべたいです。',
        vi: 'Tôi muốn ăn sushi.'
      }
    ]
  },
  {
    id: 'g13-3',
    pattern: '[Địa điểm] へ [V bỏ ます / N] に 行きます / 来ます / 帰ります',
    meaningVi: 'Đi / Đến / Về [Địa điểm] để làm gì',
    explanationVi:
      'Trợ từ に đứng sau động từ thể ます (bỏ ます) hoặc danh từ hành động (買い物, 見物, 食事) để chỉ mục đích của hành động di chuyển (行きます, 来ます, 帰ります).',
    examples: [
      {
        ja: '神戸へ インド料理を 食べに 行きます。',
        kana: 'こうべへ いんどりょうりを たべに いきます。',
        vi: 'Tôi đi Kobe để ăn món Ấn Độ.'
      },
      {
        ja: 'デパートへ 買い物に 行きました。',
        kana: 'でぱーとへ かいものに いきました。',
        vi: 'Tôi đã đi trung tâm thương mại để mua sắm.'
      }
    ]
  },
  {
    id: 'g13-4',
    pattern: 'どこか / 何か',
    meaningVi: 'Đâu đó / Cái gì đó (Phiếm chỉ)',
    explanationVi:
      'Kết hợp nghi vấn từ với か tạo thành từ phiếm chỉ: どこか (nơi nào đó), 何か (cái gì đó). Lưu ý các trợ từ へ và を thường được lược bỏ sau どこか và 何か.',
    examples: [
      {
        ja: '冬休みは どこか 行きましたか。― ええ、北海道へ 行きました。',
        kana: 'ふゆやすみは どこか いきましたか。― ええ、ほっかいどうへ いきました。',
        vi: 'Kỳ nghỉ đông bạn có đi đâu đó không? — Có, tôi đã đi Hokkaido.'
      },
      {
        ja: 'のどが 渇きましたから、何か 飲みたいです。',
        kana: 'のどが かわきましたから、なにか のみたいです。',
        vi: 'Vì khát nước nên tôi muốn uống cái gì đó.'
      }
    ]
  },
  {
    id: 'g13-5',
    pattern: 'ご〜 (Tiền tố kính trọng)',
    meaningVi: 'Thêm ご trước danh từ Hán-Nhật',
    explanationVi:
      'Bên cạnh お (thường đi với từ thuần Nhật), tiền tố ご gắn trước một số từ gốc Hán (ví dụ: ご注文, ご家族, ご主人) để biểu thị sự trang trọng với người nghe.',
    examples: [
      {
        ja: 'ご注文は どちらに なさいますか。',
        kana: 'ごちゅうもんは どちらに なさいますか。',
        vi: 'Quý khách muốn gọi món nào ạ?'
      }
    ]
  }
];

export const GRAMMAR_L14: readonly GrammarPoint[] = [
  {
    id: 'g14-1',
    pattern: 'Phân loại 3 nhóm động từ (Nhóm I, II, III)',
    meaningVi: 'Quy tắc nhận biết nhóm động từ theo thể ます',
    explanationVi:
      'Nhóm I: âm trước ます thuộc cột い (かきます, のみます). Nhóm II: âm trước ます thuộc cột え (たべます, あけます) cùng một số động từ cột い đặc biệt (みます, おきます, かります, います, できます, あびます, おります...). Nhóm III: します (và N+します) cùng với きます.',
    examples: [
      {
        ja: 'Nhóm I: 書きます / Nhóm II: 起きます・食べます / Nhóm III: 来ます・勉強します',
        kana: 'かきます / おきます・たべます / きます・べんきょうします',
        vi: 'Phân loại chuẩn trước khi chia sang thể て, ない, た.'
      }
    ]
  },
  {
    id: 'g14-2',
    pattern: 'Quy tắc chia Thể て (Vて) của động từ',
    meaningVi: 'Cách biến đổi từ thể ます sang thể て',
    explanationVi:
      'Nhóm I: い・ち・り → って; み・び・に → んで; き → いて (ngoại lệ 行きます → 行って); ぎ → いで; し → して. Nhóm II: bỏ ます + て. Nhóm III: します → して, きます → きて.',
    examples: [
      {
        ja: '書きます → 書いて / 飲みます → 飲んで / 待ちます → 待って / 食べます → 食べて',
        kana: 'かきます → かいて / のみます → のんで / まちます → まって / たべます → たべて',
        vi: 'Quy tắc biến âm thể て là nền tảng cho N5 và N4.'
      }
    ]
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
        ja: 'どうぞ たくさん 食べて ください。',
        kana: 'どうぞ たくさん たべて ください。',
        vi: 'Xin mời ăn thật nhiều nhé.'
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
  }
];
