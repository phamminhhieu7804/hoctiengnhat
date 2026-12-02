import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L15: readonly GrammarPoint[] = [
  {
    id: 'g15-1',
    pattern: 'Vて も いいですか',
    meaningVi: 'Làm V có được không? (Xin phép)',
    explanationVi:
      'Dùng để xin phép thực hiện hành động. Nếu đồng ý: はい、いいですよ / どうぞ. Nếu từ chối nhẹ nhàng: すみません、ちょっと… hoặc Vては いけません.',
    examples: [
      {
        ja: '写真を 撮っても いいですか。― ええ、いいですよ。',
        kana: 'しゃしんを とっても いいですか。― ええ、いいですよ。',
        vi: 'Tôi chụp ảnh có được không? — Vâng, được chứ ạ.'
      },
      {
        ja: 'ここで たばこを 吸っても いいですか。― すみません、ちょっと……。',
        kana: 'ここで たばこを すっても いいですか。― すみません、ちょっと……。',
        vi: 'Tôi hút thuốc ở đây có được không? — Xin lỗi, hơi bất tiện một chút...'
      },
      {
        ja: 'この カタログを もらっても いいですか。― ええ、どうぞ。',
        kana: 'この かたろぐを もらっても いいですか。― ええ、どうぞ。',
        vi: 'Tôi xin quyển danh mục sản phẩm này được không? — Vâng, xin mời anh.'
      }
    ],
    drill: {
      promptJa: 'ペンを （　） いいですか。― はい、どうぞ。',
      promptVi: 'Tôi mượn cây bút có được không? — Vâng, xin mời.',
      options: ['借りても', '借っても', '借りでも', '借りては'],
      correctIndex: 0,
      hintVi: '借ります thuộc Nhóm II nên thể て là 借りて -> xin phép là 借りても いいですか.'
    }
  },
  {
    id: 'g15-2',
    pattern: 'Vて は いけません',
    meaningVi: 'Không được phép làm V (Cấm đoán)',
    explanationVi:
      'Biểu thị sự cấm đoán theo quy tắc hoặc lời khuyên răn nghiêm túc. Khi trả lời câu xin phép Vても いいですか bằng mẫu này, tránh dùng đối với người trên.',
    examples: [
      {
        ja: 'ここで 写真を 撮っては いけません。',
        kana: 'ここで しゃしんを とっては いけません。',
        vi: 'Không được chụp ảnh ở đây.'
      },
      {
        ja: '美術館の 中で 電話を かけては いけません。',
        kana: 'びじゅつかんの なかで でんわを かけては いけません。',
        vi: 'Không được gọi điện thoại trong bảo tàng mỹ thuật.'
      },
      {
        ja: 'あそこに 車を 止めては いけません。',
        kana: 'あそこに くるまを とめては いけません。',
        vi: 'Không được đỗ xe ô tô ở đằng kia.'
      }
    ],
    drill: {
      promptJa: '図書館で 大きい 声で （　）。',
      promptVi: 'Không được nói chuyện to tiếng trong thư viện.',
      options: ['話しても いいです', '話しては いけません', '話して ください', '話して います'],
      correctIndex: 1,
      hintVi: 'Biểu thị nội quy cấm đoán luôn dùng mẫu Vては いけません.'
    }
  },
  {
    id: 'g15-3',
    pattern: 'Vて います (Trạng thái & Nghề nghiệp/Thói quen)',
    meaningVi: 'Trạng thái kéo dài sau biến đổi & Thói quen lặp lại',
    explanationVi:
      'Diễn tả trạng thái kết quả vẫn còn duy trì (結婚しています, 住んでいます, 持っています, 知っています) hoặc nghề nghiệp, thói quen lâu dài. Đặc biệt: phủ định của 知っています là 知りません.',
    examples: [
      {
        ja: 'わたしは 大阪に 住んで います。',
        kana: 'わたしは おおさかに すんで います。',
        vi: 'Tôi đang sống ở Osaka.'
      },
      {
        ja: '木村さんの 電話番号を 知って いますか。― いいえ、知りません。',
        kana: 'きむらさんの でんわばんごうを しって いますか。― いいえ、しりません。',
        vi: 'Bạn có biết số điện thoại của chị Kimura không? — Không, tôi không biết.'
      },
      {
        ja: '姉は 銀行で 働いて います。もう 結婚して います。',
        kana: 'あねは ぎんこうで はたらいて います。もう けっこんして います。',
        vi: 'Chị gái tôi làm việc ở ngân hàng. Chị ấy đã kết hôn rồi.'
      }
    ],
    drill: {
      promptJa: '市役所の 電話番号を 知って いますか。― いいえ、（　）。',
      promptVi: 'Bạn có biết số điện thoại của Ủy ban thành phố không? — Không, tôi không biết.',
      options: ['知って いません', '知りません', '知らなくて います', '知って ありません'],
      correctIndex: 1,
      hintVi: 'Bẫy kinh điển Bài 15: Phủ định của 知っています bắt buộc phải dùng 知りません.'
    }
  },
  {
    id: 'g15-4',
    pattern: 'N (địa điểm) に V (Chủ ngữ có mặt sau hành động)',
    meaningVi: 'Đi vào / Lên / Ngồi vào N',
    explanationVi:
      'Với các động từ như 入ります (vào), 乗ります (lên xe), 座ります (ngồi), 住みます (sống), trợ từ に đánh dấu địa điểm đích nơi chủ thể tồn tại sau khi hoàn tất động tác.',
    examples: [
      {
        ja: 'この いすに 座っても いいですか。',
        kana: 'この いすに すわっても いいですか。',
        vi: 'Tôi ngồi vào chiếc ghế này được không?'
      },
      {
        ja: '家族は ニューヨークに 住んで います。',
        kana: 'かぞくは にゅーよーくに すんで います。',
        vi: 'Gia đình tôi sống tại New York.'
      },
      {
        ja: '部屋に 入って、ゆっくり 休んで ください。',
        kana: 'へやに はいって、ゆっくり やすんで ください。',
        vi: 'Xin mời vào phòng và nghỉ ngơi thoải mái.'
      }
    ],
    drill: {
      promptJa: '両親は 静かな 町（　） 住んで います。',
      promptVi: 'Bố mẹ tôi đang sống ở một thị trấn yên tĩnh.',
      options: ['で', 'を', 'に', 'から'],
      correctIndex: 2,
      hintVi: 'Động từ 住みます (sinh sống cố định tại đâu) dùng trợ từ に.'
    }
  },
  {
    id: 'g15-5',
    pattern: 'N1 (địa điểm) に N2 を V',
    meaningVi: 'Đặt / Viết / Đỗ đối tượng N2 tại N1',
    explanationVi:
      'Với nhóm ngoại động từ như 置きます (đặt), 止めます (đỗ xe), 書きます (viết lên), 入れます (cho vào), trợ từ に chỉ vị trí mà tân ngữ N2 sẽ nằm lại sau khi hành động xong.',
    examples: [
      {
        ja: 'あそこに 車を 止めては いけません。',
        kana: 'あそこに くるまを とめては いけません。',
        vi: 'Không được đỗ xe ô tô ở đằng kia.'
      },
      {
        ja: '机の 上に 荷物を 置いて ください。',
        kana: 'つくえの うえに にもつを おいて ください。',
        vi: 'Xin hãy đặt hành lý lên trên bàn.'
      },
      {
        ja: 'ノートの 上に 名前を 書いて ください。',
        kana: 'のーとの うえに なまえを かいて ください。',
        vi: 'Xin hãy viết tên lên trên mặt vở.'
      }
    ],
    drill: {
      promptJa: 'この 箱（　） 古い 手紙を 入れて ください。',
      promptVi: 'Hãy cho những bức thư cũ vào trong chiếc hộp này.',
      options: ['を', 'で', 'に', 'へ'],
      correctIndex: 2,
      hintVi: 'Nơi đối tượng được đặt/bỏ vào nằm lại (入れます・置きます・止めます) dùng trợ từ に.'
    }
  }
];
