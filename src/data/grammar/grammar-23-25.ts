import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L23: readonly GrammarPoint[] = [
  {
    id: 'g23-1',
    pattern: 'Vる / Vない / Aい / Aな+な / N+の + とき、〜',
    meaningVi: 'Khi / Lúc... thì...',
    explanationVi:
      'Đứng trước danh từ とき, động từ dùng Vる/Vない (hoặc Vた), tính từ い giữ nguyên, tính từ な thêm な, danh từ thêm の. Thời (quá khứ/hiện tại) của vế chính đặt ở động từ/tính từ cuối câu.',
    examples: [
      {
        ja: '図書館で 本を 借りる とき、カードが 要ります。',
        kana: 'としょかんで ほんを かりる とき、かーどが いります。',
        vi: 'Khi mượn sách ở thư viện, cần phải có thẻ.'
      },
      {
        ja: '暇な とき、うちへ 遊びに 来て ください。',
        kana: 'ひまな とき、うちへ あそびに きて ください。',
        vi: 'Khi nào rảnh, hãy đến nhà tôi chơi nhé.'
      }
    ]
  },
  {
    id: 'g23-2',
    pattern: 'Phân biệt Vる とき và Vた とき',
    meaningVi: 'Trước/Trong khi xảy ra V vs Sau khi đã xong V',
    explanationVi:
      'Vる とき diễn tả thời điểm trước khi thực hiện hành động V (chưa hoàn tất V). Vた とき diễn tả thời điểm sau khi hành động V đã hoàn thành xong.',
    examples: [
      {
        ja: '国へ 帰る とき、かばんを 買いました。（Mua ở Nhật trước khi về）',
        kana: 'くにへ かえる とき、かばんを かいました。',
        vi: 'Lúc (chuẩn bị) về nước, tôi đã mua chiếc cặp.'
      },
      {
        ja: '国へ 帰った とき、かばんを 買いました。（Về tới nước rồi mới mua）',
        kana: 'くにへ かえった とき、かばんを かいました。',
        vi: 'Sau khi về đến nước, tôi đã mua chiếc cặp.'
      }
    ]
  },
  {
    id: 'g23-3',
    pattern: 'Vる と、〜 (Điều kiện tất yếu / Chỉ đường)',
    meaningVi: 'Hễ làm V thì tất yếu xảy ra kết quả... / Rẽ là thấy...',
    explanationVi:
      'Diễn tả quy luật tự nhiên, cơ chế vận hành máy móc hoặc chỉ đường luôn đúng. Tuyệt đối KHÔNG dùng câu ý chí, mệnh lệnh, nhờ vả hoặc mong muốn (〜たい, 〜てください, 〜ましょう) ở vế sau と.',
    examples: [
      {
        ja: 'この ボタンを 押すと、おつりが 出ます。',
        kana: 'この ぼたんを おすと、おつりが でます。',
        vi: 'Hễ ấn nút này thì tiền thừa sẽ chạy ra.'
      },
      {
        ja: '右へ 曲がると、駅が あります。',
        kana: 'みぎへ まがると、えきが あります。',
        vi: 'Cứ rẽ phải là sẽ thấy nhà ga.'
      }
    ]
  },
  {
    id: 'g23-4',
    pattern: 'N が A (Cảm nhận giác quan)',
    meaningVi: 'Âm thanh / Giọng nói / Ánh sáng / Mùi vị như thế nào',
    explanationVi:
      'Khi dùng 音 (âm thanh), 声 (giọng nói), におい (mùi), 味 (vị) làm chủ thể cảm nhận bởi các giác quan, đi với trợ từ が trước tính từ.',
    examples: [
      {
        ja: 'この 機械は 音が 大きいですね。',
        kana: 'この きかいは おとが おおきいですね。',
        vi: 'Cái máy này tiếng ồn to quá nhỉ.'
      }
    ]
  },
  {
    id: 'g23-5',
    pattern: 'N (địa điểm) を V chuyển động',
    meaningVi: 'Đi dọc qua / Băng qua / Đi dạo qua N',
    explanationVi:
      'Các tự động từ di chuyển dọc theo một không gian hoặc đi xuyên qua (歩きます đi bộ, 渡ります băng qua, 曲がります rẽ, 散歩します đi dạo) dùng trợ từ を để đánh dấu nơi chốn đi qua.',
    examples: [
      {
        ja: '橋を 渡って、まっすぐ 行きます。',
        kana: 'はしを わたって、まっすぐ いきます。',
        vi: 'Băng qua cầu rồi đi thẳng.'
      }
    ]
  }
];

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
      }
    ]
  },
  {
    id: 'g24-2',
    pattern: 'Vて あげます',
    meaningVi: 'Làm giúp ai đó việc gì (Mang sắc thái thiện chí)',
    explanationVi:
      'Người nói (hoặc người thân) làm V giúp N1 (trợ từ に). Lưu ý: tránh dùng trực tiếp Vてあげます với người trên hoặc người mới quen vì dễ gây cảm giác kể công; nên thay bằng Vましょうか hoặc chỉ dùng với người thân/người dưới.',
    examples: [
      {
        ja: 'わたしは 木村さんに 本を 貸して あげました。',
        kana: 'わたしは きむらさんに ほんを かして あげました。',
        vi: 'Tôi đã cho chị Kimura mượn sách.'
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
  }
];

export const GRAMMAR_L25: readonly GrammarPoint[] = [
  {
    id: 'g25-1',
    pattern: 'Thể thông thường quá khứ + ら、〜 (Điều kiện たら: Nếu)',
    meaningVi: 'Nếu... thì... (Giả định một điều kiện)',
    explanationVi:
      'Cách chia: Động từ Vた+ら, Vなかった+ら; Tính từ い Aかった+ら / Aくなかった+ら; Tính từ な・Danh từ + だった+ら / じゃなかった+ら. Khác với と, vế sau たら có thể dùng câu ý chí, nhờ vả, mời mọc thoải mái.',
    examples: [
      {
        ja: 'お金が あったら、旅行します。',
        kana: 'おかねが あったら、りょこうします。',
        vi: 'Nếu có tiền, tôi sẽ đi du lịch.'
      },
      {
        ja: 'あした 雨が 降ったら、出かけません。',
        kana: 'あした あめが ふったら、でかけません。',
        vi: 'Nếu ngày mai trời mưa, tôi sẽ không ra ngoài.'
      }
    ]
  },
  {
    id: 'g25-2',
    pattern: 'Vたら、〜 (Thời điểm tương lai: Khi / Sau khi xong)',
    meaningVi: 'Sau khi V xong xuôi trong tương lai thì làm vế sau',
    explanationVi:
      'Diễn tả một việc chắc chắn sẽ xảy ra trong tương lai (tới ga, đủ 60 tuổi, kết thúc công việc...), sau khi điều kiện đó hoàn tất thì hành động vế sau sẽ diễn ra.',
    examples: [
      {
        ja: '駅に 着いたら、電話を かけて ください。',
        kana: 'えきに ついたら、でんわを かけて ください。',
        vi: 'Khi nào đến nhà ga, hãy gọi điện thoại cho tôi nhé.'
      }
    ]
  },
  {
    id: 'g25-3',
    pattern: 'Vて / Vなくて / Aくて / Aな・Nで + も、〜',
    meaningVi: 'Cho dù... thì vẫn... (Nhượng bộ trái ngược)',
    explanationVi:
      'Đặt も sau thể て để diễn tả sự việc xảy ra trái với kỳ vọng thông thường: Vて+も, Vなく+ても (Vない→なくて+も), Aい(くても), Aな・N(でも).',
    examples: [
      {
        ja: '雨が 降っても、出かけます。',
        kana: 'あめが ふっても、でかけます。',
        vi: 'Cho dù trời mưa, tôi vẫn ra ngoài.'
      },
      {
        ja: '日曜日でも、働かなければ なりません。',
        kana: 'にちようびでも、はたらかなければ なりません。',
        vi: 'Cho dù là Chủ Nhật, tôi vẫn phải làm việc.'
      }
    ]
  },
  {
    id: 'g25-4',
    pattern: 'もし (〜たら) & いくら (〜ても)',
    meaningVi: 'Phó từ nhấn mạnh giả định "Nếu như" và nhượng bộ "Dù bao nhiêu"',
    explanationVi:
      'もし đặt đầu câu giả định để báo trước tình huống たら. いくら đặt đầu câu nhượng bộ 〜ても để nhấn mạnh mức độ cao nhất ("dù thế nào đi nữa").',
    examples: [
      {
        ja: 'もし 1億円 あったら、家が ほしいです。',
        kana: 'もし いちおくえん あったら、いえが ほしいです。',
        vi: 'Nếu như có 100 triệu yên, tôi muốn mua một ngôi nhà.'
      },
      {
        ja: 'いくら 考えても、わかりません。',
        kana: 'いくら かんがえても、わかりません。',
        vi: 'Dù có suy nghĩ bao nhiêu đi nữa tôi cũng không hiểu.'
      }
    ]
  },
  {
    id: 'g25-5',
    pattern: 'Chủ ngữ của mệnh đề phụ dùng trợ từ が',
    meaningVi: 'Phân biệt は (chủ ngữ chính) và が (chủ ngữ mệnh đề phụ)',
    explanationVi:
      'Trong các câu ghép dùng とき, と, たら, ても, まえに hoặc mệnh đề bổ nghĩa danh từ, nếu chủ ngữ của vế phụ khác hoặc nằm trong điều kiện so với toàn câu thì dùng trợ từ が thay vì は.',
    examples: [
      {
        ja: '時間が あったら、映画を 見に 行きませんか。',
        kana: 'じかんが あったら、えいがを みに いきませんか。',
        vi: 'Nếu có thời gian, chúng ta cùng đi xem phim nhé?'
      }
    ]
  }
];
