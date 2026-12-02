import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L05: readonly GrammarPoint[] = [
  {
    id: 'g5-1',
    pattern: '[Địa điểm] へ 行きます / 来ます / 帰ります',
    meaningVi: 'Đi / Đến / Về [Địa điểm]',
    explanationVi:
      'Khi dùng động từ chỉ phương hướng di chuyển (行きます, 来ます, 帰ります), trợ từ へ (đọc là e) đặt sau danh từ chỉ địa điểm đích đến.',
    examples: [
      {
        ja: '京都へ 行きます。',
        kana: 'きょうとへ いきます。',
        vi: 'Tôi đi Kyoto.'
      },
      {
        ja: 'うちへ 帰ります。',
        kana: 'うちへ かえります。',
        vi: 'Tôi về nhà.'
      }
    ]
  },
  {
    id: 'g5-2',
    pattern: 'どこ[へ]も 行きません / 行きませんでした',
    meaningVi: 'Không đi đâu cả (Phủ định hoàn toàn)',
    explanationVi:
      'Khi kết hợp nghi vấn từ (どこ, だれ, なに) với trợ từ も và động từ ở thể phủ định sẽ mang nghĩa phủ định hoàn toàn. Chú ý へ có thể lược bỏ trước も.',
    examples: [
      {
        ja: 'きのう どこへも 行きませんでした。',
        kana: 'きのう どこへも いきませんでした。',
        vi: 'Hôm qua tôi đã không đi đâu cả.'
      },
      {
        ja: '何も 食べません。',
        kana: 'なにも たべません。',
        vi: 'Tôi không ăn gì cả.'
      }
    ]
  },
  {
    id: 'g5-3',
    pattern: '[Phương tiện] で 行きます / 来ます / 帰ります',
    meaningVi: 'Đi lại bằng phương tiện gì',
    explanationVi:
      'Trợ từ で đứng sau danh từ chỉ phương tiện giao thông (tàu điện, xe buýt, taxi...). Riêng đi bộ dùng 歩いて (あるいて) và tuyệt đối KHÔNG gắn trợ từ で.',
    examples: [
      {
        ja: '電車で 行きます。',
        kana: 'でんしゃで いきます。',
        vi: 'Tôi đi bằng tàu điện.'
      },
      {
        ja: '駅から 歩いて 帰りました。',
        kana: 'えきから あるいて かえりました。',
        vi: 'Tôi đã đi bộ từ nhà ga về nhà.'
      }
    ]
  },
  {
    id: 'g5-4',
    pattern: '[Người / Động vật] と V',
    meaningVi: 'Làm V cùng với ai',
    explanationVi:
      'Trợ từ と đánh dấu người cùng thực hiện hành động. Trường hợp làm một mình dùng phó từ 一人で (ひとりで) và không dùng trợ từ と.',
    examples: [
      {
        ja: '家族と 日本へ 来ました。',
        kana: 'かぞくと にほんへ きました。',
        vi: 'Tôi đã đến Nhật cùng với gia đình.'
      },
      {
        ja: '一人で 東京へ 行きます。',
        kana: 'ひとりで とうきょうへ いきます。',
        vi: 'Tôi đi Tokyo một mình.'
      }
    ]
  },
  {
    id: 'g5-5',
    pattern: 'いつ',
    meaningVi: 'Khi nào (Hỏi thời gian)',
    explanationVi:
      'Nghi vấn từ いつ dùng để hỏi thời gian chung chung (ngày, tháng, năm, mốc thời gian). Sau いつ KHÔNG bao giờ thêm trợ từ に.',
    examples: [
      {
        ja: 'いつ 日本へ 来ましたか。― 3月25日に 来ました。',
        kana: 'いつ にほんへ きましたか。― さんがつにじゅうごにちに きました。',
        vi: 'Bạn đến Nhật khi nào? — Tôi đến vào ngày 25 tháng 3.'
      }
    ]
  },
  {
    id: 'g5-6',
    pattern: '〜よ',
    meaningVi: 'Đấy / Đâu nhé (Nhấn mạnh thông tin mới)',
    explanationVi:
      'Trợ từ 〜よ ở cuối câu dùng khi người nói muốn thông báo cho người nghe biết một điều họ chưa biết hoặc nhấn mạnh sự khẳng định của bản thân.',
    examples: [
      {
        ja: 'この 電車は 甲子園へ 行きますか。― いいえ、行きません。次の 普通ですよ。',
        kana: 'この でんしゃは こうしえんへ いきますか。― いいえ、いきません。つぎの ふつうですよ。',
        vi: 'Tàu này đi Koshien phải không? — Không, không đi. Tàu thường chuyến sau cơ đấy.'
      }
    ]
  },
  {
    id: 'g5-7',
    pattern: 'そうですね',
    meaningVi: 'Đúng vậy nhỉ (Tán thành với người nói)',
    explanationVi:
      'Dùng trong hội thoại để bày tỏ sự đồng tình, hưởng ứng với nhận xét hoặc cảm xúc của đối phương (khác với そうですか tiếp nhận thông tin mới).',
    examples: [
      {
        ja: 'あしたは 日曜日ですね。― そうですね。',
        kana: 'あしたは にちようびですね。― そうですね。',
        vi: 'Ngày mai là Chủ Nhật rồi nhỉ. — Đúng vậy nhỉ.'
      }
    ]
  }
];

export const GRAMMAR_L06: readonly GrammarPoint[] = [
  {
    id: 'g6-1',
    pattern: 'N を V (Ngoại động từ)',
    meaningVi: 'Làm hành động V tác động lên đối tượng N',
    explanationVi:
      'Trợ từ を (đọc là o) đánh dấu tân ngữ trực tiếp chịu tác động của ngoại động từ đứng sau.',
    examples: [
      {
        ja: 'ジュースを 飲みます。',
        kana: 'じゅーすを のみます。',
        vi: 'Tôi uống nước trái cây.'
      }
    ]
  },
  {
    id: 'g6-2',
    pattern: 'N を します',
    meaningVi: 'Chơi / Tổ chức / Làm N',
    explanationVi:
      'Động từ します kết hợp với nhiều danh từ để tạo nghĩa hành động: chơi thể thao (テニスをします), tổ chức họp/tiệc (パーティーをします), làm việc/bài tập.',
    examples: [
      {
        ja: '日曜日 テニスを します。',
        kana: 'にちようび てにすを します。',
        vi: 'Chủ Nhật tôi chơi quần vợt.'
      }
    ]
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
      }
    ]
  },
  {
    id: 'g6-4',
    pattern: 'Phân biệt cách đọc なん và なに',
    meaningVi: 'Quy tắc đọc chữ Hán 何',
    explanationVi:
      'Đọc là なん khi đứng trước từ bắt đầu bằng hàng た・だ・な (なんですか, なんの本) hoặc đi kèm lượng từ (なんじ, なんにん). Đọc là なに trong các trường hợp còn lại như なにを, なにが.',
    examples: [
      {
        ja: 'それは 何(なん)ですか。/ 何(なに)を 買いますか。',
        kana: 'それは なんですか。/ なにを かいますか。',
        vi: 'Đó là cái gì? / Bạn mua cái gì?'
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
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
      }
    ]
  }
];
