import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_10_12 = [
  defineGuide(10, 'stage-1', {
    title: 'Bài 10: Tồn tại (います・あります) & Vị trí',
    topic: 'あそこに さとうさんが います',
    themeFocus: 'Phân biệt います (người/động vật) vs あります (đồ vật/cây cối), 9 danh từ vị trí',
    estimatedHoursLabel: '3.5 giờ',
    recommendedSessions: '3 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 210,
    stepGuides: buildStandardSteps(
      'Học 9 từ chỉ vị trí (上, 下, 前, うしろ, 右, 左, 中, 外, となり, ちかく, あいだ).',
      'Phân biệt hai mẫu câu tồn tại: [Nơi] に N が います/あります và N は [Nơi] に います/あります.',
      'Luyện hỏi đường đến máy ATM hoặc siêu thị gần nhà.',
      'Làm Đề 10.1 & 10.2, nắm chắc mẫu liệt kê không dứt điểm N1 や N2 など.'
    ),
    grammarPoints: [
      {
        id: 'g10-1',
        pattern: 'N(địa điểm) に N(vật/người) が あります / います',
        meaningVi: 'Ở [địa điểm] có [vật/người]',
        explanationVi: 'Vật vô tri & thực vật dùng あります; người & động vật dùng います.',
        examples: [
          {
            ja: '机の上に写真があります。庭に犬がいます。',
            kana: 'つくえの うえに しゃしんが あります。',
            vi: 'Trên bàn có tấm ảnh. Ngoài sân có con chó.'
          }
        ]
      },
      {
        id: 'g10-2',
        pattern: 'N1 や N2 (など)',
        meaningVi: 'Nào là N1, N2... (liệt kê đại diện)',
        explanationVi:
          'Khác với と (liệt kê tất cả), や liệt kê vài món tiêu biểu trong số nhiều thứ.',
        examples: [
          {
            ja: '箱の中に手紙や写真があります。',
            kana: 'はこの なかに てがみや しゃしんが あります。',
            vi: 'Trong hộp có thư, ảnh... (và nhiều thứ khác).'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-10-ni-de',
        lessonId: 10,
        category: 'particle',
        title: 'Phân biệt nơi tồn tại に và nơi hành động で',
        detailVi:
          'Đi với います/あります bắt buộc dùng trợ từ に để chỉ nơi tồn tại. Động từ hành động (đọc, ăn, mua) mới dùng で.',
        wrongExample: 'きょうしつで 先生が います。',
        rightExample: 'きょうしつに 先生が います。'
      }
    ],
    dialogue: {
      titleVi: 'Ở đây có tương ớt không? (チリソースは ありますか)',
      contextVi: 'Anh Miller hỏi nhân viên siêu thị vị trí quầy gia vị châu Á.',
      lines: [
        {
          speaker: 'ミラー',
          ja: 'すみません。ナンプラーはありますか。',
          vi: 'Xin lỗi, ở đây có nước mắm không ạ?'
        },
        {
          speaker: '店員',
          ja: 'はい、奥の棚の下の段にあります。',
          vi: 'Có ạ, ở ngăn dưới của kệ phía trong cùng.'
        }
      ]
    },
    cultureTopicTitle: 'Tên 9 vị trí không gian cơ bản',
    cultureItems: [
      {
        termJa: '上・下・前・後ろ・中・外・隣・近く・間',
        reading: 'うえ・した・まえ・うしろ・なか・そと・となり・ちかく・あいだ',
        meaningVi: 'Bộ 9 từ vị trí luôn đi kèm の trước danh từ địa điểm'
      }
    ],
    coreKanjiChars: ['上', '下', '前', '後', '右', '左', '中', '外', '男', '女', '子']
  }),
  defineGuide(11, 'stage-1', {
    title: 'Bài 11: Lượng từ, cách đếm & Bao lâu (どのくらい)',
    topic: 'りんごを ４つ かいました',
    themeFocus:
      'Đếm thuần Nhật ひとつ～とお, lượng từ 人・枚・台・回, khoảng thời gian + に + số lần',
    estimatedHoursLabel: '4.0 giờ',
    recommendedSessions: '3–4 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 240,
    stepGuides: buildStandardSteps(
      'Thuộc bảng đếm đồ vật chung (ひとつ〜とお) và lượng từ người, máy móc, tờ mỏng.',
      'Nhớ vị trí lượng từ đứng TRƯỚC động từ (không gắn trợ từ を sau lượng từ).',
      'Luyện gửi bưu phẩm ở bưu điện và hỏi tần suất làm việc trong tuần.',
      'Làm Đề 11.1 & 11.2, thuộc ngoại lệ ひとり, ふたり, よにん.'
    ),
    grammarPoints: [
      {
        id: 'g11-1',
        pattern: 'N を [Lượng từ] V',
        meaningVi: 'Làm V với số lượng [Lượng từ] đối tượng N',
        explanationVi:
          'Lượng từ đứng ngay trước động từ, ngăn cách bởi khoảng trống tự nhiên chứ không thêm を.',
        examples: [
          {
            ja: '切手を５枚買いました。',
            kana: 'きってを ごまい かいました。',
            vi: 'Tôi đã mua 5 con tem.'
          }
        ]
      },
      {
        id: 'g11-2',
        pattern: '[Khoảng thời gian] に [Số lần] 回 V / どのくらいかかりますか',
        meaningVi: 'Tần suất trong một khoảng thời gian / Mất bao lâu?',
        explanationVi: 'かいます/かかります: mất bao nhiêu tiền hoặc thời gian.',
        examples: [
          {
            ja: '１か月に２回映画を見ます。',
            kana: 'いっかげつに にかい えいがを みます。',
            vi: 'Một tháng tôi xem phim 2 lần.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-11-counter',
        lessonId: 11,
        category: 'exception',
        title: 'Bẫy đặt sai trợ từ を và đọc sai 4 người / 1 tháng',
        detailVi:
          'Không viết 3つを 買います mà là 3つ 買います. Đọc 4 người là よにん (không phải しにん), 1 người là ひとり, 2 người là ふたり.',
        wrongExample: 'りんごを よっつを 買いました。',
        rightExample: 'りんごを ４つ 買いました。'
      }
    ],
    dialogue: {
      titleVi: 'Gửi bưu phẩm bằng đường hàng không (航空便で お願いします)',
      contextVi: 'Anh Santos ra bưu điện gửi gói hàng về Brazil.',
      lines: [
        {
          speaker: 'サントス',
          ja: 'ブラジルまでどのくらいかかりますか。',
          vi: 'Gửi đến Brazil mất khoảng bao lâu ạ?'
        },
        {
          speaker: '局員',
          ja: '航空便で１週間くらいです。',
          vi: 'Bằng đường hàng không thì khoảng 1 tuần ạ.'
        }
      ]
    },
    cultureTopicTitle: 'Nhóm lượng từ trọng tâm N5',
    cultureItems: [
      {
        termJa: '～枚 (まい) / ～台 (だい) / ～人 (にん)',
        reading: 'まい・だい・にん',
        meaningVi: 'Đếm vật phẳng mỏng (giấy, áo), máy móc xe cộ, và số người'
      }
    ],
    coreKanjiChars: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '週', '間']
  }),
  defineGuide(12, 'stage-1', {
    title: 'Bài 12: Thì quá khứ Danh từ / Tính từ & So sánh',
    topic: 'きのうは あめでした',
    themeFocus: 'Quá khứ でした・かったです, so sánh hơn より, so sánh nhất でいちばん',
    estimatedHoursLabel: '4.0 giờ',
    recommendedSessions: '3–4 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 240,
    stepGuides: buildStandardSteps(
      'Học từ vựng thời tiết, lễ hội (お祭り), món ăn đặc sản và các mùa.',
      'Nắm bảng chia 4 dạng quá khứ (Danh từ/な dùng でした; い bỏ い thêm かった) và 3 mẫu so sánh.',
      'Luyện kể về chuyến đi Kyoto hoặc so sánh các mùa đẹp nhất trong năm.',
      'Làm Đề 12.1 & 12.2, lưu ý câu hỏi chọn 2 thứ luôn dùng どちら.'
    ),
    grammarPoints: [
      {
        id: 'g12-1',
        pattern: 'N/A-な でした・じゃありませんでした / A-い かったです・くなかったです',
        meaningVi: 'Quá khứ của Danh từ và Tính từ',
        explanationVi: 'いい chuyển thành よかったです / よくなかったです.',
        examples: [
          {
            ja: 'きのうのテストはとても難しかったです。',
            kana: 'きのうの てすとは とても むずかしかったです。',
            vi: 'Bài kiểm tra hôm qua rất khó.'
          }
        ]
      },
      {
        id: 'g12-2',
        pattern: 'A は B より ～ / A と B と どちらが ～ / [Phạm vi] で いちばん ～',
        meaningVi: 'So sánh hơn / So sánh giữa 2 thứ / So sánh nhất',
        explanationVi: 'So sánh giữa 2 đối tượng hỏi bằng どちら, trả lời bằng ～のほうが.',
        examples: [
          {
            ja: '季節の中で秋がいちばん好きです。',
            kana: 'きせつの なかで あきが いちばん すきです。',
            vi: 'Trong các mùa tôi thích mùa thu nhất.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-12-dochira',
        lessonId: 12,
        category: 'exception',
        title: 'Phân biệt どちら (2 thứ) và だれ/どれ/どこ/いつ (3 thứ trở lên)',
        detailVi:
          'Khi câu hỏi có A と B と... bắt buộc dùng どちら (không dùng どれ). Quá khứ phủ định của いい phải chia từ よ -> よくなかったです.',
        wrongExample: 'コーヒーと 紅茶と どれが 好きですか。',
        rightExample: 'コーヒーと 紅茶と どちらが 好きですか。'
      }
    ],
    dialogue: {
      titleVi: 'Lễ hội Gion thế nào? (祇園祭は どうでしたか)',
      contextVi: 'Anh Miller kể lại chuyến đi xem lễ hội ở Kyoto cuối tuần trước.',
      lines: [
        { speaker: '木村', ja: '京都は人が多かったですか。', vi: 'Ở Kyoto đông người không?' },
        {
          speaker: 'ミラー',
          ja: 'ええ、とても多かったです。でも、きれいでしたよ。',
          vi: 'Vâng, rất đông. Nhưng đẹp lắm đấy.'
        }
      ]
    },
    cultureTopicTitle: '4 mùa Nhật Bản (春・夏・秋・冬)',
    cultureItems: [
      {
        termJa: '桜・紅葉・雪',
        reading: 'さくら・もみじ・ゆき',
        meaningVi: 'Hoa anh đào mùa xuân, lá đỏ mùa thu, tuyết mùa đông'
      }
    ],
    coreKanjiChars: ['春', '夏', '秋', '冬', '天', '気', '雨', '雪', '山', '川', '海']
  })
];
