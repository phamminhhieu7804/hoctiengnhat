import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L24: readonly GrammarPoint[] = [
  {
    id: 'g24-1',
    pattern: 'N1 は [わたしに] N2 を くれます',
    meaningVi: 'N1 tặng/cho tôi (hoặc người nhà tôi) đồ vật N2',
    explanationVi:
      'Động từ くれます chỉ hành động người khác N1 trao tặng N2 cho "tôi" (わたし) hoặc thành viên phía tôi (gia đình, bạn thân phía tôi). Khác với あげます (tôi cho người khác) và もらいます (chủ ngữ là người nhận).',
    examples: [
      {
        ja: '山田さんは わたしに ワインを くれました。',
        kana: 'やまださんは わたしに わいんを くれました。',
        vi: 'Anh Yamada đã tặng cho tôi chai rượu vang.'
      },
      {
        ja: '佐藤さんは わたしの 妹に お菓子を くれました。',
        kana: 'さとうさんは わたしの いもうとに おかしを くれました。',
        vi: 'Chị Sato đã cho em gái tôi bánh kẹo.'
      },
      {
        ja: '誕生日に 友達が 花を くれました。',
        kana: 'たんじょうびに ともだちが はなを くれました。',
        vi: 'Vào ngày sinh nhật bạn tôi đã tặng hoa cho tôi.'
      }
    ],
    drill: {
      promptJa: 'ワット先生は わたしに 英語の 辞書を （　）。',
      promptVi: 'Thầy Watt đã tặng cho tôi một quyển từ điển tiếng Anh.',
      options: ['あげました', 'くれました', 'もらいました', 'さしあげました'],
      correctIndex: 1,
      hintVi:
        'Khi người khác (ワット先生) tặng đồ cho bản thân mình (わたしに), bắt buộc dùng くれます.'
    }
  },
  {
    id: 'g24-2',
    pattern: 'Vて あげます',
    meaningVi: 'Làm giúp ai đó việc gì (Mang sắc thái thiện chí)',
    explanationVi:
      'Người nói (hoặc người thân) làm V giúp N1 (trợ từ に). Lưu ý: tránh dùng trực tiếp Vてあげます với người trên hoặc người mới quen vì dễ gây cảm giác kể công; nên thay bằng Vましょうか hoặc dùng với người thân/người dưới.',
    examples: [
      {
        ja: 'わたしは 木村さんに 本を 貸して あげました。',
        kana: 'わたしは きむらさんに ほんを かして あげました。',
        vi: 'Tôi đã cho chị Kimura mượn sách.'
      },
      {
        ja: '母の 日に わたしは 母の 荷物を 持って あげました。',
        kana: 'ははの ひに わたしは ははの にもつを もって あげました。',
        vi: 'Vào Ngày của Mẹ, tôi đã xách đồ giúp mẹ.'
      },
      {
        ja: '弟に 日本語の 宿題を 教えて あげました。',
        kana: 'おとうとに にほんごの しゅくだいを おしえて あげました。',
        vi: 'Tôi đã chỉ bài tập tiếng Nhật cho em trai.'
      }
    ],
    drill: {
      promptJa: 'Muốn đề nghị giúp đỡ cô/chú hàng xóm lớn tuổi một cách lịch sự, câu NÀO NÊN NÓI?',
      promptVi: 'Tránh gây cảm giác ban ơn với người trên bằng Vてあげます.',
      options: [
        'わたしが 駅まで 送って あげます。',
        '駅まで 送りましょうか。',
        'わたしが 駅まで 送って くれます。',
        '駅まで 送って もらいます。'
      ],
      correctIndex: 1,
      hintVi: 'Với người trên hoặc người mới quen, dùng Vましょうか thay vì Vてあげます.'
    }
  },
  {
    id: 'g24-3',
    pattern: 'Vて もらいます',
    meaningVi: 'Nhận được sự giúp đỡ làm V từ ai đó (Bày tỏ biết ơn)',
    explanationVi:
      'Chủ thể nhận (わたし) nhờ vả hoặc được N1 (đánh dấu bằng に hoặc から) làm V giúp cho mình. Nhấn mạnh lòng biết ơn của người được giúp.',
    examples: [
      {
        ja: 'わたしは 山田さんに 図書館の 電話番号を 教えて もらいました。',
        kana: 'わたしは やまださんに としょかんの でんわばんごうを おしえて もらいました。',
        vi: 'Tôi đã được anh Yamada chỉ cho số điện thoại của thư viện.'
      },
      {
        ja: '引っ越しの とき、サントスさんに 手伝って もらいました。',
        kana: 'ひっこしの とき、さんとすさんに てつだって もらいました。',
        vi: 'Khi chuyển nhà, tôi đã được anh Santos giúp đỡ.'
      },
      {
        ja: '日本人の 友達に 漢字の レポートを 直して もらいました。',
        kana: 'にほんじんの ともだちに かんじの れぽーとを なおして もらいました。',
        vi: 'Tôi đã nhờ bạn người Nhật sửa giúp bài báo cáo chữ Hán.'
      }
    ],
    drill: {
      promptJa: 'わたしは 先生（　） 日本語の 発音を 直して もらいました。',
      promptVi: 'Tôi đã được thầy giáo sửa giúp phát âm tiếng Nhật.',
      options: ['を', 'が', 'に', 'へ'],
      correctIndex: 2,
      hintVi: 'Người làm giúp mình trong cấu trúc ～てもらいます được đánh dấu bằng に (hoặc から).'
    }
  },
  {
    id: 'g24-4',
    pattern: 'Vて くれます',
    meaningVi: 'Ai đó chủ động làm V giúp cho tôi (hoặc gia đình tôi)',
    explanationVi:
      'N1 làm chủ ngữ tự nguyện giúp đỡ わたし (hoặc người nhà của わたし). Luôn dùng trợ từ に trước わたし (hoặc có thể lược bỏ わたしに khi đã rõ).',
    examples: [
      {
        ja: '母は わたしに セーターを 送って くれました。',
        kana: 'ははは わたしに せーたーを おくって くれました。',
        vi: 'Mẹ đã gửi áo len cho tôi.'
      },
      {
        ja: 'ミラーさんが 自転車を 直して くれました。',
        kana: 'みらーさんが じてんしゃを なおして くれました。',
        vi: 'Anh Miller đã sửa xe đạp giúp tôi.'
      },
      {
        ja: '佐藤さんが 空港まで 車で 送って くれました。',
        kana: 'さとうさんが くうこうまで くるまで おくって くれました。',
        vi: 'Chị Sato đã lái xe đưa tiễn tôi ra tận sân bay.'
      }
    ],
    drill: {
      promptJa: 'カリナさんは わたしの 誕生日に 料理を （　）。',
      promptVi: 'Chị Karina đã tự tay nấu món ăn cho tôi vào ngày sinh nhật.',
      options: [
        '作って あげました',
        '作って くれました',
        '作って もらいました',
        '作りました くれました'
      ],
      correctIndex: 1,
      hintVi: 'Chủ ngữ là người khác (カリナさんは) làm giúp cho mình → Vて くれました.'
    }
  },
  {
    id: 'g24-5',
    pattern: 'N1 は N2 が V (Hành động vì người nói)',
    meaningVi: 'Nhấn mạnh chủ ngữ hay đối tượng thực hiện',
    explanationVi:
      'Khi muốn làm rõ ai là người thực hiện hành động hay tặng vật (ví dụ trả lời câu hỏi だれが 〜てくれましたか), dùng trợ từ が đánh dấu người thực hiện.',
    examples: [
      {
        ja: 'だれが この 料理を 作って くれましたか。― カリナさんが 作って くれました。',
        kana: 'だれが この りょうりを つくって くれましたか。― かりなさんが つくって くれました。',
        vi: 'Ai đã nấu món ăn này giúp bạn thế? — Chị Karina đã nấu giúp tôi.'
      },
      {
        ja: 'だれが 駅まで 迎えに 来て くれましたか。― 山田さんが 来て くれました。',
        kana: 'だれが えきまで むかえに きて くれましたか。― やまださんが きて くれました。',
        vi: 'Ai đã ra ga đón bạn thế? — Anh Yamada đã ra đón.'
      },
      {
        ja: 'この 傘は だれが 貸して くれましたか。― ワット先生が 貸して くれました。',
        kana: 'この かさは だれが かして くれましたか。― わっとせんせいが かして くれました。',
        vi: 'Chiếc ô này ai đã cho bạn mượn thế? — Thầy Watt đã cho tôi mượn.'
      }
    ],
    drill: {
      promptJa: '（　） あなたを 京都へ 案内して くれましたか。― 佐藤さんが して くれました。',
      promptVi: 'Ai đã dẫn bạn đi tham quan Kyoto vậy? — Chị Sato đã dẫn tôi đi.',
      options: ['だれは', 'だれが', 'だれに', 'だれを'],
      correctIndex: 1,
      hintVi: 'Nghi vấn từ làm chủ ngữ (だれ, 何, どこ...) luôn đi với trợ từ が, không dùng は.'
    }
  }
];
