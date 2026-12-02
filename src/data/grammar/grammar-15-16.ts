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
      }
    ]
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
      }
    ]
  },
  {
    id: 'g15-3',
    pattern: 'Vて います (Trạng thái & Nghề nghiệp/Thói quen)',
    meaningVi: 'Trạng thái kéo dài sau biến đổi & Thói quen lặp lại',
    explanationVi:
      'Diễn tả trạng thái kết quả vẫn còn duy trì (結婚しています, 住んでいます, 持っています, 知っています) hoặc nghề nghiệp, thói quen lặp lại lâu dài. Lưu ý đặc biệt: phủ định của 知っています là 知りません (không dùng 知っていません).',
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
      }
    ]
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
      }
    ]
  },
  {
    id: 'g15-5',
    pattern: 'N1 (địa điểm) に N2 を V',
    meaningVi: 'Đặt / Viết / Đỗ đối tượng N2 tại N1',
    explanationVi:
      'Với nhóm ngoại động từ như 置きます (đặt), 止めます (đỗ xe), 書きます (viết lên), 入れます (cho vào), trợ từ に chỉ vị trí mà tân ngữ N2 sẽ nằm lại sau khi hành động xong (khác với で là nơi toàn bộ hành động diễn ra).',
    examples: [
      {
        ja: 'あそこに 車を 止めては いけません。',
        kana: 'あそこに くるまを とめては いけません。',
        vi: 'Không được đỗ xe ô tô ở đằng kia.'
      }
    ]
  }
];

export const GRAMMAR_L16: readonly GrammarPoint[] = [
  {
    id: 'g16-1',
    pattern: 'V1て、V2て、V3',
    meaningVi: 'Làm V1 rồi V2 rồi V3 (Liệt kê hành động theo trình tự)',
    explanationVi:
      'Dùng thể て để nối hai hay nhiều động từ diễn ra liên tiếp theo trình tự thời gian. Thời (quá khứ/hiện tại) của cả câu được quyết định bởi động từ cuối cùng.',
    examples: [
      {
        ja: '朝起きて、ジョギングをして、シャワーを 浴びます。',
        kana: 'あさおきて、じょぎんぐをして、しゃわーを あびます。',
        vi: 'Sáng tôi thức dậy, chạy bộ rồi đi tắm vòi hoa sen.'
      }
    ]
  },
  {
    id: 'g16-2',
    pattern: 'Aい(くて) / Aな・N(で) + Vế sau',
    meaningVi: 'Nối các tính từ hoặc danh từ cùng mạch ý',
    explanationVi:
      'Nối nhiều tính từ hoặc danh từ trong một câu: Tính từ い bỏ い + くて; Tính từ な bỏ な + で; Danh từ + で. Vế được nối thường mang sắc thái cùng chiều (cùng khen hoặc cùng chê); nếu tương phản thì dùng が.',
    examples: [
      {
        ja: '奈良は 静かで、きれいな 町です。',
        kana: 'ならは しずかで、きれいな まちです。',
        vi: 'Nara là một thành phố yên tĩnh và đẹp.'
      },
      {
        ja: 'ミラーさんは 若くて、元気です。',
        kana: 'みらーさんは わかくて、げんきです。',
        vi: 'Anh Miller trẻ trung và khỏe khoắn.'
      }
    ]
  },
  {
    id: 'g16-3',
    pattern: 'V1てから、V2',
    meaningVi: 'Sau khi làm V1 xong thì làm V2',
    explanationVi:
      'Nhấn mạnh hành động V1 kết thúc trọn vẹn mới bắt đầu V2. Chỉ dùng nối tối đa 2 hành động (không nối liên tiếp 3 động từ như Vて, Vて). Thời câu phụ thuộc vào V2.',
    examples: [
      {
        ja: '仕事が 終わってから、飲みに行きます。',
        kana: 'しごとが おわってから、のみにいきます。',
        vi: 'Sau khi xong việc, tôi sẽ đi uống.'
      }
    ]
  },
  {
    id: 'g16-4',
    pattern: 'N1 は N2 が A',
    meaningVi: 'N1 có bộ phận/đặc điểm N2 mang tính chất A',
    explanationVi:
      'Dùng miêu tả đặc trưng cụ thể N2 (tóc, mắt, món ăn, khí hậu...) thuộc về chủ đề lớn N1 (con người, thành phố, động vật...).',
    examples: [
      {
        ja: 'マリアさんは 髪が 長いです。',
        kana: 'まりあさんは かみが ながいです。',
        vi: 'Chị Maria có mái tóc dài.'
      },
      {
        ja: '大阪は 食べ物が おいしいです。',
        kana: 'おおさかは たべものが おいしいです。',
        vi: 'Osaka có đồ ăn ngon.'
      }
    ]
  },
  {
    id: 'g16-5',
    pattern: 'N (điểm xuất phát) を V (出ます / 降ります)',
    meaningVi: 'Ra khỏi / Xuống khỏi N',
    explanationVi:
      'Với các động từ di chuyển rời khỏi một không gian hay phương tiện như 出ます (ra khỏi), 降ります (xuống xe/tàu), điểm xuất phát rời đi gắn trợ từ を.',
    examples: [
      {
        ja: '7時に うちを 出ます。',
        kana: 'しちじに うちを でます。',
        vi: 'Tôi ra khỏi nhà lúc 7 giờ.'
      },
      {
        ja: '京都駅で 新幹線を 降りました。',
        kana: 'きょうとえきで しんかんせんを おりました。',
        vi: 'Tôi đã xuống tàu Shinkansen tại ga Kyoto.'
      }
    ]
  },
  {
    id: 'g16-6',
    pattern: 'どうやって & どれ / どの N',
    meaningVi: 'Làm bằng cách nào / Chọn cái nào từ 3 đối tượng trở lên',
    explanationVi:
      'どうやって hỏi cách thức, phương pháp thực hiện một việc (rút tiền, đi đến đâu). どれ / どの N dùng hỏi lựa chọn từ ba đối tượng trở lên (phân biệt với どちら chỉ hỏi 2 lựa chọn).',
    examples: [
      {
        ja: '大学まで どうやって 行きますか。― バスに 乗って、駅で 降ります。',
        kana: 'だいがくまで どうやって いきますか。― ばすに のって、えきで おります。',
        vi: 'Đến trường đại học đi bằng cách nào? — Lên xe buýt rồi xuống ở nhà ga.'
      }
    ]
  }
];
