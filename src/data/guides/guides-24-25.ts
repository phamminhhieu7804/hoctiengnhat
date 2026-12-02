import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_24_25 = [
  defineGuide(24, 'stage-2', {
    title: 'Bài 24: Cho nhận nâng cao — くれます & Vて あげます/もらいます/くれます',
    topic: 'さとうさんが わたしの うちを てつだって くれました',
    themeFocus:
      'Phân biệt あげます vs くれます, cho nhận hành động Vてあげます・もらいます・くれます',
    estimatedHoursLabel: '5.0 giờ',
    recommendedSessions: '4 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 300,
    stepGuides: buildStandardSteps(
      'Học động từ giúp đỡ (手伝います, 連れて行きます, 送ります, 紹介します, 案内します).',
      'Nắm sơ đồ 2 chiều người ngoài <-> mình: くれます dùng khi người khác làm cho MÌNH (hoặc người nhà mình).',
      'Luyện kể về sự giúp đỡ nhận được từ bạn bè Nhật trong ngày chuyển nhà.',
      'Làm Đề 24.1 & 24.2, đặc biệt chú ý không dùng ～てあげます thẳng mặt người trên.'
    ),
    grammarPoints: [
      {
        id: 'g24-1',
        pattern: 'N(người khác) は わたし(nhà mình) に N を くれます',
        meaningVi: 'Người khác cho TÔI cái gì',
        explanationVi:
          'Khác hoàn toàn あげます (chỉ dùng khi TÔI cho người khác hoặc người A cho người B ngoài tôi).',
        examples: [
          {
            ja: '木村さんはわたしに花をくれました。',
            kana: 'きむらさんは わたしに はなを くれました。',
            vi: 'Chị Kimura đã tặng hoa cho tôi.'
          }
        ]
      },
      {
        id: 'g24-2',
        pattern: 'Vて あげます / Vて もらいます / Vて くれます',
        meaningVi: 'Làm giúp ai / Được ai làm giúp / Ai đó làm giúp mình',
        explanationVi:
          'Chú ý người làm hành động trong câu ～てもらいます đi với trợ từ に (hoặc から).',
        examples: [
          {
            ja: 'わたしは山田さんに漢字を教えてもらいました。',
            kana: 'わたしは やまださんに かんじを おしえて もらいました。',
            vi: 'Tôi đã được anh Yamada dạy Kanji cho.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-24-kuremasu',
        lessonId: 24,
        category: 'culture',
        title: 'Bẫy dùng あげます thay cho くれます & Bẫy lịch sự khi dùng ～てあげます',
        detailVi:
          '1) Người khác tặng mình TUYỆT ĐỐI dùng くれます (không dùng あげます). 2) Hạn chế nói thẳng với sếp/thầy "Để tôi làm giúp thầy nhé (~てあげましょうか)" vì dễ mang sắc thái ban ơn; hãy dùng ～ましょうか.',
        wrongExample: '先生は わたしに 本を あげました。',
        rightExample: '先生は わたしに 本を くれました。'
      }
    ],
    dialogue: {
      titleVi: 'Mọi người giúp tôi chuyển nhà (引っ越しを 手伝って くれました)',
      contextVi: 'Anh Santos cảm ơn đồng nghiệp sau buổi chuyển nhà.',
      lines: [
        {
          speaker: 'サントス',
          ja: '昨日は荷物を運んでくれて、本当にありがとうございました。',
          vi: 'Hôm qua mọi người đã chuyển đồ giúp tôi, thật sự cảm ơn rất nhiều.'
        },
        { speaker: 'ミラー', ja: 'いいえ、どういたしまして。', vi: 'Không có gì đâu.' }
      ]
    },
    cultureTopicTitle: 'Đạo lý ân nghĩa (恩・おかげ) trong tiếng Nhật',
    cultureItems: [
      {
        termJa: '送る・連れて行く・案内する・説明する',
        reading: 'おくる・つれていく・あんないする',
        meaningVi: 'Tiễn/đưa về, dẫn đi theo, hướng dẫn tham quan, giải thích'
      }
    ],
    coreKanjiChars: ['直', '連', '紹', '介', '案', '説', '準', '備', '越', '菓']
  }),
  defineGuide(25, 'stage-2', {
    title: 'Bài 25: Câu điều kiện (～たら) & Nhượng bộ (～ても)',
    topic: 'あした あめが ふったら、いきません',
    themeFocus:
      'Thể た + ら (Nếu/Sau khi), Vて/Aくて/Nでも (Cho dù... vẫn...), tổng kết toàn bộ 25 bài',
    estimatedHoursLabel: '5.5 giờ',
    recommendedSessions: '4–5 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 330,
    stepGuides: buildStandardSteps(
      'Học từ vựng kế hoạch tương lai (cân nhắc, đến nơi, nông thôn, cố gắng, chăm chỉ).',
      'Chia điều kiện たら từ Thể quá khứ ngắn (Thể た / なかった / かった / だった) + ら, và nhượng bộ ～ても.',
      'Luyện chúc mừng chia tay đồng nghiệp và nói kế hoạch sau khi tốt nghiệp/đậu N5.',
      'Làm Đề 25.1 & 25.2 rồi mở khóa Đề Thi Thử Tổng Hợp JLPT N5 (40 câu).'
    ),
    grammarPoints: [
      {
        id: 'g25-1',
        pattern: 'Vた ら / Vなかった ら / A-かった ら / N・A-な だった ら',
        meaningVi: 'Nếu... / Sau khi... thì...',
        explanationVi:
          'Nếu V1 chưa xảy ra thì dịch "Nếu", nếu V1 chắc chắn sẽ xảy ra (như đến nhà ga, hết giờ, lên 60 tuổi) thì dịch "Sau khi". Vế 2 thoải mái dùng yêu cầu, ý chí!',
        examples: [
          {
            ja: '雨が降ったら、出かけません。駅に着いたら、電話してください。',
            kana: 'あめが ふったら、でかけません。',
            vi: 'Nếu trời mưa thì không ra ngoài. Sau khi đến ga hãy gọi điện nhé.'
          }
        ]
      },
      {
        id: 'g25-2',
        pattern: 'Vて も / A-い(bỏ い)＋くても / A-な・N で も',
        meaningVi: 'Cho dù... thì vẫn...',
        explanationVi: 'Diễn tả điều kiện trái ngược kết quả mong đợi.',
        examples: [
          {
            ja: 'いくら考えても、わかりません。雨でも、試合はあります。',
            kana: 'いくら かんがえても、わかりません。',
            vi: 'Cho dù suy nghĩ bao nhiêu cũng không hiểu. Dù mưa trận đấu vẫn diễn ra.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-25-moshi-ikura',
        lessonId: 25,
        category: 'particle',
        title: 'Phân biệt cặp phó từ もし (～たら) và いくら (～ても)',
        detailVi:
          'もし đi cặp với ～たら (Nếu giả sử...); còn いくら đi cặp với ～ても (Cho dù bao nhiêu đi nữa...). Không ghép もし với ても!',
        wrongExample: 'もし 安くても、買いません。',
        rightExample: 'いくら 安くても、買いません。'
      }
    ],
    dialogue: {
      titleVi: 'Cảm ơn vì đã giúp đỡ thời gian qua (いろいろ お世話に なりました)',
      contextVi: 'Anh Miller chuẩn bị chuyển công tác về trụ sở chính ở Mỹ.',
      lines: [
        {
          speaker: 'ミラー',
          ja: '長い間、本当にお世話になりました。お元気で。',
          vi: 'Trong thời gian dài vừa qua tôi thật sự đã được mọi người giúp đỡ rất nhiều. Chúc mọi người mạnh khỏe.'
        },
        {
          speaker: '佐藤',
          ja: '日本へ帰ったら、ぜひメールをくださいね。',
          vi: 'Nếu về nước rồi nhớ viết email cho tụi tôi nhé.'
        }
      ]
    },
    cultureTopicTitle: 'Lời chào tạm biệt & Lời chúc khi chuyển công tác (転勤)',
    cultureItems: [
      {
        termJa: '頑張ります・お元気で・お世話になりました',
        reading: 'がんばります・おげんきで',
        meaningVi:
          'Tôi sẽ cố gắng, Chúc mạnh khỏe (khi chia tay dài ngày), Cảm ơn đã chăm sóc/giúp đỡ'
      }
    ],
    coreKanjiChars: ['考', '田', '舎', '億', '勤', '頑', '取', '着', '足', '意', '味']
  })
];
