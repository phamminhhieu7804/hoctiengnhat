import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L25: readonly GrammarPoint[] = [
  {
    id: 'g25-1',
    pattern: 'Thể thông thường quá khứ + ら、〜 (Điều kiện たら: Nếu)',
    meaningVi: 'Nếu... thì... (Giả định một điều kiện)',
    explanationVi:
      '• Quy tắc dễ nhớ: Lấy THỂ THÔNG THƯỜNG QUÁ KHỨ rồi gắn trực tiếp thêm ら vào cuối.\n• Động từ: Vた + ら (着きます → 着いた + ら = 着いたら); Phủ định: Vなかった + ら (降らなかったら).\n• Tính từ đuôi い: Bỏ い cộng かったら (安い → 安かったら); Phủ định: Bỏ い cộng くなかったら.\n• Tính từ な & Danh từ: Bỏ な (nếu là Aな) rồi cộng だったら (暇だったら); Phủ định: cộng じゃなかったら.\n• Khác biệt quan trọng với と (Bài 23): Vế sau của たら có thể dùng thoải mái câu mong muốn (〜たい), nhờ vả (〜てください) hoặc rủ rê (〜ましょう).',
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
      },
      {
        ja: 'あした 暇だったら、テニスを しませんか。',
        kana: 'あした ひまだったら、てにすを しませんか。',
        vi: 'Nếu ngày mai rảnh, chúng ta chơi tennis nhé?'
      }
    ],
    drill: {
      promptJa: 'Điều kiện 「Nếu giá rẻ hơn nữa, tôi sẽ mua」 chia đúng là:',
      promptVi: 'Chia tính từ đuôi い (安い) sang thể điều kiện たら.',
      options: ['安いだら', '安かったら', '安いら', '安くたら'],
      correctIndex: 1,
      hintVi: 'Thể thông thường quá khứ của 安い là 安かった → gắn ら thành 安かったら.'
    }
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
      },
      {
        ja: '仕事が 終わったら、すぐ うちに 帰ります。',
        kana: 'しごとが おわったら、すぐ うちに かえります。',
        vi: 'Sau khi xong việc, tôi sẽ về nhà ngay.'
      },
      {
        ja: '12時に なったら、昼ごはんを 食べましょう。',
        kana: 'じゅうにじに なったら、ひるごはんを たべましょう。',
        vi: 'Khi nào đến 12 giờ thì chúng ta cùng ăn trưa nhé.'
      }
    ],
    drill: {
      promptJa: '日本へ （　）、ぜひ 写真を 送って くださいね。',
      promptVi: 'Sau khi về đến Nhật rồi nhất định hãy gửi ảnh nhé.',
      options: ['帰ったら', '帰ると', '帰っても', '帰ったけど'],
      correctIndex: 0,
      hintVi: 'Hành động hoàn tất trong tương lai kèm lời nhờ vả (~てください) dùng Vたら.'
    }
  },
  {
    id: 'g25-3',
    pattern: 'Vて / Vなくて / Aくて / Aな・Nで + も、〜',
    meaningVi: 'Cho dù... thì vẫn... (Nhượng bộ trái ngược)',
    explanationVi:
      '• Ý nghĩa: Đặt も vào sau thể て để diễn tả "Cho dù... nhưng vẫn..." (trái với dự đoán thông thường).\n• Động từ khẳng định: Thể て + も (雨が 降ります → 雨が 降っても).\n• Động từ phủ định: Lấy Vない bỏ い cộng くても (来ない → 来なくても: cho dù không đến).\n• Tính từ い: Bỏ い + くても (高い → 高くても: dù đắt); Tính từ な & Danh từ: bỏ な (nếu có) + でも (日曜日 → 日曜日でも).',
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
      },
      {
        ja: '薬を 飲んでも、なかなか 熱が 下がりません。',
        kana: 'くすりを のんでも、なかなか ねつが さがりません。',
        vi: 'Dù đã uống thuốc nhưng mãi mà vẫn chưa hạ sốt.'
      }
    ],
    drill: {
      promptJa: 'この パソコンは （　）、とても 便利です。',
      promptVi: 'Chiếc máy tính này dù đắt nhưng rất tiện lợi.',
      options: ['高かったら', '高くても', '高いでも', '高くたら'],
      correctIndex: 1,
      hintVi: 'Nhượng bộ tính từ い (高い → 高くて + も = 高くても).'
    }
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
      },
      {
        ja: 'もし 時間があったら、日本中を 旅行したいです。',
        kana: 'もし じかんがあったら、にほんじゅうを りょこうしたいです。',
        vi: 'Nếu như có thời gian, tôi muốn đi du lịch khắp nước Nhật.'
      }
    ],
    drill: {
      promptJa: '（　） 高くても、この 辞書を 買いたいです。',
      promptVi: 'Dù có đắt bao nhiêu đi nữa, tôi vẫn muốn mua quyển từ điển này.',
      options: ['もし', 'いくら', 'どうして', 'どちら'],
      correctIndex: 1,
      hintVi: 'Cặp phó từ cố định: もし đi với 〜たら; いくら đi với 〜ても.'
    }
  },
  {
    id: 'g25-5',
    pattern: 'Chủ ngữ của mệnh đề phụ dùng trợ từ が',
    meaningVi: 'Phân biệt は (chủ ngữ chính) và が (chủ ngữ mệnh đề phụ)',
    explanationVi:
      'Trong các câu ghép dùng とき, と, たら, ても, まえに hoặc mệnh đề bổ nghĩa danh từ, nếu chủ ngữ của vế phụ nằm bên trong mệnh đề điều kiện/thời gian thì dùng trợ từ が thay vì は.',
    examples: [
      {
        ja: '時間が あったら、映画を 見に 行きませんか。',
        kana: 'じかんが あったら、えいがを みに いきませんか。',
        vi: 'Nếu có thời gian, chúng ta cùng đi xem phim nhé?'
      },
      {
        ja: '母が 元気に なったら、いっしょに 旅行したいです。',
        kana: 'ははが げんきに なったら、いっしょに りょこうしたいです。',
        vi: 'Nếu mẹ tôi khỏe lại, tôi muốn cùng đi du lịch với mẹ.'
      },
      {
        ja: '電車が 遅れても、会議に 間に合いますか。',
        kana: 'でんしゃが おくれても、かいぎに まにあいますか。',
        vi: 'Dù tàu điện có đến trễ thì anh có kịp cuộc họp không?'
      }
    ],
    drill: {
      promptJa: 'あした 雪（　） 降ったら、スキーに 行きましょう。',
      promptVi: 'Nếu ngày mai tuyết rơi, chúng ta đi trượt tuyết nhé.',
      options: ['は', 'が', 'を', 'で'],
      correctIndex: 1,
      hintVi: 'Chủ ngữ bên trong mệnh đề điều kiện たら / ても dùng trợ từ が.'
    }
  }
];
