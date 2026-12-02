import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_16_18 = [
  defineGuide(16, 'stage-2', {
    title: 'Bài 16: Nối hành động & Tính từ (て・くて・で), Vてから',
    topic: 'あさ おきて、ごはんを たべます',
    themeFocus:
      'Liệt kê hành động theo trình tự V1て V2て, V1てから V2, nối tính từ/danh từ, nào thế nào どうやって/どれ',
    estimatedHoursLabel: '5.0 giờ',
    recommendedSessions: '4 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 300,
    stepGuides: buildStandardSteps(
      'Học động từ lên xuống tàu xe (乗ります, 降ります, 乗り換えます), miêu tả ngoại hình cơ thể.',
      'Nắm quy tắc nối Vて (trình tự thời gian), nối A-い (bỏ い + くて), nối A-な / N (thêm で) và mẫu V1てから V2.',
      'Luyện hướng dẫn bạn cách rút tiền ở máy ATM hoặc miêu tả người nổi tiếng.',
      'Làm Đề 16.1 & 16.2, phân biệt trợ từ に (lên tàu 乗ります) vs を (xuống tàu 降ります).'
    ),
    grammarPoints: [
      {
        id: 'g16-1',
        pattern: 'V1て、V2 / V1てから、V2',
        meaningVi: 'Làm V1 rồi làm V2 / Sau khi làm V1 xong thì làm V2',
        explanationVi: 'V1てから nhấn mạnh điều kiện sau khi kết thúc V1 mới làm V2.',
        examples: [
          {
            ja: '仕事が終わってから、飲みに行きます。',
            kana: 'しごとが おわってから、のみに いきます。',
            vi: 'Sau khi tan làm tôi sẽ đi uống.'
          }
        ]
      },
      {
        id: 'g16-2',
        pattern: 'A-い(bỏ い)＋くて / A-な＋で / N＋で',
        meaningVi: 'Nối nhiều tính từ hoặc danh từ trong một câu',
        explanationVi: 'いい nối thành よくて. Có thể nối 2 tính từ trái nghĩa bằng が thay vì て.',
        examples: [
          {
            ja: 'カリナさんはきれいで、親切です。',
            kana: 'かりなさんは きれいで、しんせつです。',
            vi: 'Chị Karina vừa xinh đẹp vừa tốt bụng.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-16-noru-oriru',
        lessonId: 16,
        category: 'particle',
        title: 'Bẫy trợ từ 乗ります(に) vs 降ります(を) và Nối hai tính từ trái chiều',
        detailVi:
          'Lên xe là 電車に 乗ります, nhưng xuống xe là 電車を 降ります! Ngoài ra không dùng て/くて để nối hai ý trái chiều (đắt nhưng ngon -> 高いですが、おいしいです).',
        wrongExample: '電車を 乗ります / 安くて、まずいです。',
        rightExample: '電車に 乗ります / 電車を 降ります'
      }
    ],
    dialogue: {
      titleVi: 'Cách sử dụng máy ATM (使い方を 教えて ください)',
      contextVi: 'Anh Santos hỏi nhân viên ngân hàng cách rút tiền.',
      lines: [
        {
          speaker: 'サントス',
          ja: 'すみません、お金をおろしたいんですが、どうやりますか。',
          vi: 'Xin lỗi, tôi muốn rút tiền thì làm thế nào ạ?'
        },
        {
          speaker: '銀行員',
          ja: 'まず、カードを入れて、暗証番号を押してください。',
          vi: 'Trước hết, xin hãy đút thẻ vào rồi nhấn mã PIN.'
        }
      ]
    },
    cultureTopicTitle: 'Thao tác máy ATM & Các bộ phận cơ thể',
    cultureItems: [
      {
        termJa: '頭・髪・顔・目・耳・鼻・口・歯・足・背',
        reading: 'あたま・かみ・かお・め・みみ',
        meaningVi: 'Bộ từ vựng cơ thể và miêu tả dáng vẻ'
      }
    ],
    coreKanjiChars: ['乗', '降', '換', '押', '長', '短', '明', '暗', '体', '頭', '目', '口', '足']
  }),
  defineGuide(17, 'stage-2', {
    title: 'Bài 17: Thể ない — Xin đừng / Phải làm / Không cần làm',
    topic: 'しゃしんを とらないで ください',
    themeFocus: 'Quy tắc chia thể ない, Vないでください, Vなければなりません, Vなくてもいいです',
    estimatedHoursLabel: '5.5 giờ',
    recommendedSessions: '4–5 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 330,
    stepGuides: buildStandardSteps(
      'Học động từ y tế, thuốc men, văn phòng (cởi giày, trả tiền, mang hộ chiếu, làm thêm giờ).',
      'Thành thạo quy tắc chia thể ない (nhóm I cột い -> あ, ngoại lệ い -> わ, あります -> ない!).',
      'Luyện khám bệnh ở phòng khám Nhật Bản (kể triệu chứng đau đầu, cảm cúm).',
      'Làm Đề 17.1 & 17.2 + luyện 15 phút Conjugation Lab chia chéo ます ⇄ て ⇄ ない.'
    ),
    grammarPoints: [
      {
        id: 'g17-1',
        pattern: 'Vないで ください',
        meaningVi: 'Xin đừng làm V',
        explanationVi:
          'Nhóm I: đổi âm trước ます từ cột い sang cột あ + ない (trừ い -> わない). Nhóm II: bỏ ます + ない. Nhóm III: します->しない, きます->こない.',
        examples: [
          {
            ja: 'ここで写真を撮らないでください。',
            kana: 'ここで しゃしんを とらないで ください。',
            vi: 'Xin đừng chụp ảnh ở đây.'
          }
        ]
      },
      {
        id: 'g17-2',
        pattern: 'Vなければ なりません / Vなくて も いいです',
        meaningVi: 'Phải làm V / Không cần phải làm V cũng được',
        explanationVi:
          'Cả hai đều bắt nguồn từ V(bỏ い của thể ない) + ければなりません / なくてもいいです.',
        examples: [
          {
            ja: '薬を飲まなければなりません。明日は来なくてもいいです。',
            kana: 'くすりを のまなければ なりません。',
            vi: 'Phải uống thuốc. Ngày mai không cần đến cũng được.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-17-nai',
        lessonId: 17,
        category: 'conjugation',
        title: '3 bẫy chí mạng của Thể ない: い→わ, あります→ない, きます→こない',
        detailVi:
          '1) 買います -> 買わない (KHÔNG phải 買あない). 2) あります -> ない (KHÔNG phải あらない). 3) 来ます (きます) -> こない (đọc là KO-nai chứ không phải Ki-nai).',
        wrongExample: '買あない / あらない / きない',
        rightExample: '買わない / ない / こない'
      }
    ],
    dialogue: {
      titleVi: 'Bác thấy trong người sao rồi? (どう しましたか)',
      contextVi: 'Anh Matsumoto đi khám bệnh vì đau họng và sốt nhẹ.',
      lines: [
        { speaker: '医者', ja: 'どうしましたか。', vi: 'Anh bị làm sao thế?' },
        {
          speaker: '松本',
          ja: 'のどが痛くて、熱も少しあります。',
          vi: 'Tôi đau họng và hơi sốt ạ.'
        }
      ]
    },
    cultureTopicTitle: 'Tên bệnh nhẹ & Dặn dò y tế tại phòng khám Nhật',
    cultureItems: [
      {
        termJa: '風邪（かぜ）・熱（ねつ）・薬（くすり）・保険証',
        reading: 'ほけんしょう',
        meaningVi: 'Khi đi khám ở Nhật luôn cần mang theo Thẻ bảo hiểm (保険証)'
      }
    ],
    coreKanjiChars: ['覚', '忘', '払', '返', '脱', '心', '配', '残', '業', '薬', '痛']
  }),
  defineGuide(18, 'stage-2', {
    title: 'Bài 18: Thể từ điển (辞書形) — Khả năng & Sở thích',
    topic: 'わたしの しゅみは えいがを みる ことです',
    themeFocus:
      'Quy tắc chia thể từ điển (cột い -> う), Vることができます, しゅみは Vることです, Vるまえに',
    estimatedHoursLabel: '5.0 giờ',
    recommendedSessions: '4 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 300,
    stepGuides: buildStandardSteps(
      'Học động từ kỹ năng/sở thích (chơi piano, lái xe, đặt trước, đổi tiền).',
      'Chuyển từ thể ます sang thể nguyên dạng từ điển (V-ru) để dùng với ことができます, こと, まえに.',
      'Luyện tự giới thiệu sở thích và đặt phòng khách sạn / vé sự kiện.',
      'Làm Đề 18.1 & 18.2, ôn phân biệt まえに (V-ru) vs てから (V-te).'
    ),
    grammarPoints: [
      {
        id: 'g18-1',
        pattern: 'N が できます / V(từ điển) ことが できます',
        meaningVi: 'Có thể làm gì / Biết làm kỹ năng gì',
        explanationVi:
          'Nhóm I: cột い -> cột う. Nhóm II: bỏ ます + る. Nhóm III: します->する, きます->くる.',
        examples: [
          {
            ja: 'ミラーさんは漢字を読むことができます。',
            kana: 'みらーさんは かんじを よむ ことが できます。',
            vi: 'Anh Miller có thể đọc chữ Hán.'
          }
        ]
      },
      {
        id: 'g18-2',
        pattern: 'わたしの 趣味は V(từ điển) ことです / V(từ điển) 前に、V2',
        meaningVi: 'Sở thích của tôi là... / Trước khi làm V1 thì làm V2',
        explanationVi:
          'Danh từ hóa động từ bằng cách gắn こと sau thể từ điển. Trước まえに dùng Thể từ điển (hoặc Nの).',
        examples: [
          {
            ja: '寝る前に、日記を書きます。',
            kana: 'ねる まえに、にっきを かきます。',
            vi: 'Trước khi ngủ tôi viết nhật ký.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-18-maeni',
        lessonId: 18,
        category: 'conjugation',
        title: 'Thì của động từ trước 前に (まえに) luôn ở hiện tại Từ điển',
        detailVi:
          'Dù Vế 2 là quá khứ ("Trước khi đến Nhật tôi đã học"), Vế 1 trước まえに LUÔN giữ ở thể từ điển (来ます -> くる前に, KHÔNG dùng きた前に)!',
        wrongExample: '日本へ 来た 前に、日本語を 勉強しました。',
        rightExample: '日本へ 来る 前に、日本語を 勉強しました。'
      }
    ],
    dialogue: {
      titleVi: 'Sở thích của bạn là gì? (趣味は 何ですか)',
      contextVi: 'Thầy giáo hỏi Maria và anh Santos về sở thích cá nhân.',
      lines: [
        {
          speaker: '先生',
          ja: 'サントスさんの趣味は何ですか。',
          vi: 'Sở thích của anh Santos là gì?'
        },
        { speaker: 'サントス', ja: '写真を撮ることです。', vi: 'Là chụp ảnh ạ.' }
      ]
    },
    cultureTopicTitle: 'Lịch sử, sở thích & Đổi tiền mặt',
    cultureItems: [
      {
        termJa: '現金（げんきん）・予約（よやく）・趣味（しゅみ）',
        reading: 'げんきん・よやく',
        meaningVi: 'Tiền mặt, đặt chỗ trước, sở thích'
      }
    ],
    coreKanjiChars: ['弾', '集', '捨', '運', '予', '現', '趣', '味', '記', '課']
  })
];
