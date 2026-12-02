import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L06: readonly GrammarPoint[] = [
  {
    id: 'g6-1',
    pattern: 'N を V (Ngoại động từ)',
    meaningVi: 'Làm hành động V tác động lên đối tượng N',
    explanationVi:
      'Trợ từ を (đọc là o) đánh dấu tân ngữ trực tiếp chịu tác động của ngoại động từ đứng sau.',
    examples: [
      {
        ja: '朝 パンと 卵を 食べます。',
        kana: 'あさ ぱんと たまごを たべます。',
        vi: 'Buổi sáng tôi ăn bánh mì và trứng.'
      },
      {
        ja: '毎朝 コーヒーを 飲みます。',
        kana: 'まいあさ こーひーを のみます。',
        vi: 'Mỗi sáng tôi uống cà phê.'
      },
      {
        ja: 'きょう 手紙を 書きます。',
        kana: 'きょう てがみを かきます。',
        vi: 'Hôm nay tôi viết thư.'
      }
    ],
    drill: {
      promptJa: 'きのう 駅で 日本語の 新聞（　）買いました。',
      promptVi: 'Hôm qua tôi đã mua báo tiếng Nhật ở nhà ga.',
      options: ['に', 'で', 'を', 'へ'],
      correctIndex: 2,
      hintVi: 'Tân ngữ trực tiếp chịu tác động của động từ 買います dùng trợ từ を.'
    }
  },
  {
    id: 'g6-2',
    pattern: 'N を します',
    meaningVi: 'Chơi / Tổ chức / Làm N',
    explanationVi:
      'Động từ します kết hợp với nhiều danh từ để tạo nghĩa hành động: chơi thể thao (テニスをします), tổ chức họp/tiệc (パーティーをします), làm bài tập.',
    examples: [
      {
        ja: '日曜日 テニスを します。',
        kana: 'にちようび てにすを します。',
        vi: 'Chủ Nhật tôi chơi quần vợt.'
      },
      {
        ja: 'きのう 友達と サッカーを しました。',
        kana: 'きのう ともだちと さっかーを しました。',
        vi: 'Hôm qua tôi đã chơi bóng đá với bạn.'
      },
      {
        ja: '晩 宿題を します。',
        kana: 'ばん しゅくだいを します。',
        vi: 'Buổi tối tôi làm bài tập về nhà.'
      }
    ],
    drill: {
      promptJa: 'あした 会議室で （　）をします。',
      promptVi: 'Ngày mai chúng tôi tổ chức tiệc ở phòng họp.',
      options: ['ビール', 'パーティー', 'ごはん', 'えいが'],
      correctIndex: 1,
      hintVi: 'Động từ します đi với hoạt động/sự kiện như パーティー, テニス, しゅくだい.'
    }
  },
  {
    id: 'g6-3',
    pattern: '何(なに)を しますか',
    meaningVi: 'Làm cái gì?',
    explanationVi:
      'Dùng 何を しますか để hỏi người nghe sẽ làm hoặc đã làm hoạt động gì vào một thời điểm nào đó.',
    examples: [
      {
        ja: 'きのう 何を しましたか。― サッカーを しました。',
        kana: 'きのう なにを しましたか。― さっかーを しました。',
        vi: 'Hôm qua bạn đã làm gì? — Tôi đã chơi bóng đá.'
      },
      {
        ja: 'あした 何を しますか。― 本を 読みます。',
        kana: 'あした なにを しますか。― ほんを よみます。',
        vi: 'Ngày mai bạn làm gì? — Tôi đọc sách.'
      },
      {
        ja: '土曜日 どこへ 行きますか。そして 何を しますか。',
        kana: 'どようび どこへ いきますか。そして なにを しますか。',
        vi: 'Thứ Bảy bạn đi đâu? Và bạn sẽ làm gì?'
      }
    ],
    drill: {
      promptJa: '日曜日 （　）を しましたか。― 映画を 見ました。',
      promptVi: 'Chủ Nhật bạn đã làm gì thế? — Tôi đã xem phim.',
      options: ['どこ', 'だれ', '何（なに）', 'いつ'],
      correctIndex: 2,
      hintVi: 'Hỏi hoạt động đã/sẽ làm dùng 何を しますか.'
    }
  },
  {
    id: 'g6-4',
    pattern: 'Phân biệt cách đọc なん và なに',
    meaningVi: 'Quy tắc đọc chữ Hán 何',
    explanationVi:
      'Đọc là なん khi đứng trước từ bắt đầu bằng hàng た・だ・な (なんですか, なんの本) hoặc đi kèm lượng từ (なんじ, なんにん). Đọc là なに trong các trường hợp còn lại như なにを, なにが.',
    examples: [
      {
        ja: 'それは 何（なん）ですか。― 辞書です。',
        kana: 'それは なんですか。― じしょです。',
        vi: 'Đó là cái gì? — Là từ điển.'
      },
      {
        ja: '毎朝 何（なに）を 食べますか。― パンを 食べます。',
        kana: 'まいあさ なにを たべますか。― ぱんを たべます。',
        vi: 'Mỗi sáng bạn ăn gì? — Tôi ăn bánh mì.'
      },
      {
        ja: 'それは 何（なん）の テープですか。― 日本語の テープです。',
        kana: 'それは なんの てーぷですか。― にほんごの てーぷです。',
        vi: 'Đó là băng gì vậy? — Là băng tiếng Nhật.'
      }
    ],
    drill: {
      promptJa: 'Cách đọc đúng của 「何を 買いますか」 là:',
      promptVi: 'Chọn đúng なに hay なん trước trợ từ を.',
      options: ['なんを かいますか', 'なにを かいますか', 'なんが かいますか', 'どを かいますか'],
      correctIndex: 1,
      hintVi: 'Trước trợ từ を và が đọc là なに (なにを); trước です・の・số đếm đọc là なん.'
    }
  },
  {
    id: 'g6-5',
    pattern: '[Địa điểm] で V',
    meaningVi: 'Thực hiện hành động V tại [Địa điểm]',
    explanationVi:
      'Trợ từ で đánh dấu nơi chốn diễn ra một hành động cụ thể (khác với へ chỉ hướng di chuyển và に chỉ nơi tồn tại ở Bài 10).',
    examples: [
      {
        ja: '駅で 新聞を 買います。',
        kana: 'えきで しんぶんを かいます。',
        vi: 'Tôi mua báo ở nhà ga.'
      },
      {
        ja: '図書館で 日本語を 勉強します。',
        kana: 'としょかんで にほんごを べんきょうします。',
        vi: 'Tôi học tiếng Nhật ở thư viện.'
      },
      {
        ja: '庭で 写真を 撮りました。',
        kana: 'にわで しゃしんを とりました。',
        vi: 'Tôi đã chụp ảnh ở ngoài vườn.'
      }
    ],
    drill: {
      promptJa: 'レストラン（　）昼ごはんを 食べました。',
      promptVi: 'Tôi đã ăn cơm trưa tại nhà hàng.',
      options: ['へ', 'で', 'を', 'と'],
      correctIndex: 1,
      hintVi: 'Địa điểm diễn ra hành động ăn/uống/mua/học dùng trợ từ で.'
    }
  },
  {
    id: 'g6-6',
    pattern: 'Vませんか',
    meaningVi: 'Cùng làm V không? (Lời mời lịch sự)',
    explanationVi:
      'Mẫu câu mời rủ lịch sự, tôn trọng ý kiến và lựa chọn của người nghe xem họ có muốn cùng tham gia hay không.',
    examples: [
      {
        ja: 'いっしょに 京都へ 行きませんか。― ええ、いいですね。',
        kana: 'いっしょに きょうとへ いきませんか。― ええ、いいですね。',
        vi: 'Cùng đi Kyoto với tôi không? — Ừ, hay đấy.'
      },
      {
        ja: '土曜日 映画を 見ませんか。― いいですね。見ましょう。',
        kana: 'どようび えいがを みませんか。― いいですね。みましょう。',
        vi: 'Thứ Bảy cùng đi xem phim nhé? — Hay đấy. Cùng đi xem nhé.'
      },
      {
        ja: 'お昼 コーヒーを 飲みませんか。',
        kana: 'おひる こーひーを のみませんか。',
        vi: 'Buổi trưa đi uống cà phê không?'
      }
    ],
    drill: {
      promptJa: 'あした いっしょに お花見を （　）。― ええ、いいですね。',
      promptVi: 'Ngày mai cùng đi ngắm hoa anh đào nhé? — Ừ, hay đấy.',
      options: ['しました', 'しませんか', 'しませんでした', 'ます'],
      correctIndex: 1,
      hintVi: 'Đưa ra lời mời lịch sự hỏi ý đối phương dùng đuôi 〜ませんか.'
    }
  },
  {
    id: 'g6-7',
    pattern: 'Vましょう',
    meaningVi: 'Cùng làm V nhé! (Đề nghị hoặc hưởng ứng)',
    explanationVi:
      'Dùng khi tích cực rủ người nghe cùng hành động ngay, hoặc dùng để đáp lại lời mời Vませんか một cách nhiệt tình.',
    examples: [
      {
        ja: 'ちょっと 休みましょう。',
        kana: 'ちょっと やすみましょう。',
        vi: 'Chúng ta nghỉ một chút nhé.'
      },
      {
        ja: '12時ですね。昼ごはんを 食べましょう。',
        kana: 'じゅうにじですね。ひるごはんを たべましょう。',
        vi: '12 giờ rồi nhỉ. Chúng ta đi ăn trưa thôi.'
      },
      {
        ja: 'いっしょに 帰りませんか。― ええ、帰りましょう。',
        kana: 'いっしょに かえりませんか。― ええ、かえりましょう。',
        vi: 'Cùng về không? — Ừ, cùng về nhé.'
      }
    ],
    drill: {
      promptJa: 'あした 9時に 駅で 会い（　）。',
      promptVi: 'Ngày mai chúng ta gặp nhau ở ga lúc 9 giờ nhé!',
      options: ['ません', 'ましょう', 'ました', 'ませんか'],
      correctIndex: 1,
      hintVi: 'Chốt hẹn hoặc hưởng ứng cùng làm ngay dùng 〜ましょう.'
    }
  },
  {
    id: 'g6-8',
    pattern: '〜か (Xác nhận thông tin mới)',
    meaningVi: 'Vậy à / Thế cơ à (Hạ giọng)',
    explanationVi:
      'Khi nghe người khác nói điều gì mới, nhắc lại từ khóa kèm か với ngữ điệu hạ giọng hoặc cảm thán nhẹ để xác nhận thông tin đó.',
    examples: [
      {
        ja: 'きのう 京都へ 行きました。― 京都ですか。いいですね。',
        kana: 'きのう きょうとへ いきました。― きょうとですか。いいですね。',
        vi: 'Hôm qua tôi đã đi Kyoto. — Kyoto à. Thích quá nhỉ.'
      },
      {
        ja: '日曜日は 花見を しました。― お花見ですか。どこで しましたか。',
        kana: 'にちようびは はなみを しました。― おはなみですか。どこで しましたか。',
        vi: 'Chủ Nhật tôi đã ngắm hoa anh đào. — Ngắm hoa à? Bạn ngắm ở đâu thế?'
      },
      {
        ja: '毎朝 ロビーで 新聞を 読みます。― ロビーですか。静かですね。',
        kana: 'まいあさ ろびーで しんぶんを よみます。― ろびーですか。しずかですね。',
        vi: 'Mỗi sáng tôi đọc báo ở sảnh. — Ở sảnh à. Yên tĩnh nhỉ.'
      }
    ],
    drill: {
      promptJa: 'きのう 友達と テニスを しました。― （　）。いいですね。',
      promptVi: 'Hôm qua tôi chơi tennis với bạn. — Tennis à. Thích nhỉ.',
      options: ['テニスですか', 'テニスですよ', 'テニスですね', 'テニスを'],
      correctIndex: 0,
      hintVi: 'Nhắc lại từ khóa mới nghe + ですか (hạ giọng) để xác nhận thông tin.'
    }
  }
];
