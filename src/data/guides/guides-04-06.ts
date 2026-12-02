import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_04_06 = [
  defineGuide(4, 'stage-1', {
    title: 'Bài 4: Thời gian, thứ ngày & Chia động từ cơ bản',
    topic: 'いま ４じ５ふんです',
    themeFocus: '4 thì động từ ます/ません/ました/ませんでした, trợ từ に/から/まで',
    estimatedHoursLabel: '3.5 giờ',
    recommendedSessions: '3 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 210,
    stepGuides: buildStandardSteps(
      'Học giờ-phút, thứ trong tuần và các động từ sinh hoạt hàng ngày.',
      'Nắm 4 đuôi thì ます và phân biệt mốc thời gian xác định (に) vs chung chung (không に).',
      'Luyện hỏi giờ mở/đóng cửa thư viện, bưu điện và giờ làm việc.',
      'Làm Đề 4.1 & 4.2, ôn kỹ biến âm phút (っぷん/ふん) và 4 giờ (よじ).'
    ),
    grammarPoints: [
      {
        id: 'g4-1',
        pattern: 'V ます / V ません / V ました / V ませんでした',
        meaningVi: 'Chia 4 thì lịch sự của động từ',
        explanationVi: 'ます dùng cho hiện tại/tương lai/thói quen; ました dùng cho quá khứ.',
        examples: [
          {
            ja: '毎朝６時に起きます。きのう１１時に寝ました。',
            kana: 'まいあさ ろくじに おきます。きのう じゅういちじに ねました。',
            vi: 'Mỗi sáng tôi dậy lúc 6h. Hôm qua tôi ngủ lúc 11h.'
          }
        ]
      },
      {
        id: 'g4-2',
        pattern: '[Thời gian] に V',
        meaningVi: 'Làm V vào lúc [thời gian]',
        explanationVi:
          'Chỉ gắn に với mốc thời gian có số cụ thể (giờ, ngày, tháng). Không gắn vào きょう, あした, まいあさ.',
        examples: [
          {
            ja: '月曜日から金曜日まで働きます。',
            kana: 'げつようびから きんようびまで はたらきます。',
            vi: 'Tôi làm việc từ thứ Hai đến thứ Sáu.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-4-ni',
        lessonId: 4,
        category: 'particle',
        title: 'Bẫy thừa trợ từ に với 今日/明日/毎日',
        detailVi:
          'Không gắn に sau きょう, きのう, あした, まいにち, まいばん. Thứ trong tuần có thể có に hoặc không.',
        wrongExample: 'あしたに 7時に おきます。',
        rightExample: 'あした 7時に おきます。'
      },
      {
        id: 'trap-4-fun',
        lessonId: 4,
        category: 'pronunciation',
        title: 'Đọc giờ đặc biệt & phút biến âm',
        detailVi:
          '4h = よじ, 7h = しちじ, 9h = くじ. Phút 1,3,4,6,8,10 đọc っぷん (いっぷん, さんぷん, よんぷん...).',
        wrongExample: 'よんじ / しちふん',
        rightExample: 'よじ / ななふん'
      }
    ],
    dialogue: {
      titleVi: 'Từ mấy giờ đến mấy giờ? (そちらは 何時からですか)',
      contextVi: 'Anh Miller gọi điện hỏi giờ làm việc của bảo tàng mỹ thuật.',
      lines: [
        {
          speaker: 'ミラー',
          ja: 'すみません、そちらは何時から何時までですか。',
          vi: 'Xin lỗi, bên đó làm việc từ mấy giờ đến mấy giờ ạ?'
        },
        {
          speaker: '係の人',
          ja: '９時から５時までです。休みは月曜日です。',
          vi: 'Từ 9 giờ đến 5 giờ ạ. Ngày nghỉ là thứ Hai.'
        }
      ]
    },
    cultureTopicTitle: 'Số điện thoại (～の～) & Ngày trong tuần',
    cultureItems: [
      {
        termJa: '月・火・水・木・金・土・日',
        reading: 'げつ・か・すい・もく・きん・ど・にち',
        meaningVi: '7 ngày trong tuần gắn với Mặt trăng, Lửa, Nước, Cây, Vàng, Đất, Mặt trời'
      }
    ],
    coreKanjiChars: ['今', '時', '分', '半', '何', '朝', '昼', '夜', '休', '曜']
  }),
  defineGuide(5, 'stage-1', {
    title: 'Bài 5: Di chuyển, phương tiện & Ngày tháng',
    topic: 'きょうと（京都）へ いきます',
    themeFocus: 'Động từ di chuyển (行きます・来ます・帰ります), trợ từ へ / で / と / に',
    estimatedHoursLabel: '3.5 giờ',
    recommendedSessions: '3 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 210,
    stepGuides: buildStandardSteps(
      'Học tên phương tiện giao thông, ngày 1–31 (つく/ふつか...) và tháng 1–12.',
      'Phân biệt trợ từ へ (đích đến), で (phương tiện), と (người đi cùng).',
      'Luyện hỏi ga tàu, tàu nào đi đến địa điểm và hỏi ngày sinh nhật.',
      'Làm Đề 5.1 & 5.2, thuộc lòng 10 ngày đầu tháng ngoại lệ.'
    ),
    grammarPoints: [
      {
        id: 'g5-1',
        pattern: '[Địa điểm] へ 行きます / 来ます / 帰ります',
        meaningVi: 'Đi / Đến / Về [địa điểm]',
        explanationVi:
          'Trợ từ hướng へ đọc là "e". Có thể thay bằng に ở trình độ cao hơn nhưng Minna N5 ưu tiên へ.',
        examples: [
          {
            ja: 'わたしは京都へ行きます。',
            kana: 'わたしは きょうとへ いきます。',
            vi: 'Tôi đi Kyoto.'
          }
        ]
      },
      {
        id: 'g5-2',
        pattern: '[Phương tiện] で / [Người] と V',
        meaningVi: 'Đi bằng [phương tiện] / Đi cùng với [ai]',
        explanationVi: 'Riêng đi bộ (あるいて) KHÔNG dùng で.',
        examples: [
          {
            ja: '新幹線で友達と東京へ行きます。',
            kana: 'しんかんせんで ともだちと とうきょうへ いきます。',
            vi: 'Tôi đi Tokyo bằng Shinkansen cùng bạn.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-5-aruite',
        lessonId: 5,
        category: 'particle',
        title: 'Đi bộ không dùng trợ từ で',
        detailVi:
          'あるいて là động từ chia thể て nên không gắn で. Cũng nhớ tháng 4 (しがつ), 7 (しちがつ), 9 (くがつ).',
        wrongExample: 'あるいてで 駅へ 行きます。',
        rightExample: '歩いて 駅へ 行きます。'
      }
    ],
    dialogue: {
      titleVi: 'Chuyến tàu này có đi Koshien không? (この電車は 甲子園へ 行きますか)',
      contextVi: 'Anh Santos hỏi người đi đường ở ga Umeda.',
      lines: [
        {
          speaker: 'サントス',
          ja: 'すみません、甲子園はいくらですか。',
          vi: 'Xin lỗi, vé đi Koshien bao nhiêu tiền ạ?'
        },
        { speaker: '女の人', ja: '３５０円です。', vi: '350 yên ạ.' }
      ]
    },
    cultureTopicTitle: 'Bảng đọc đặc biệt Ngày 1–10 & Ngày 14, 20, 24',
    cultureItems: [
      {
        termJa: '1日〜10日',
        reading: 'ついたち〜とおか',
        meaningVi: '10 ngày đầu tháng đọc theo thuần Nhật (không dùng いちにち để chỉ ngày mùng 1)'
      },
      {
        termJa: '14日・20日・24日',
        reading: 'じゅうよっか・はつか・にじゅうよっか',
        meaningVi: 'Ba ngày ngoại lệ lớn giữa và cuối tháng'
      }
    ],
    coreKanjiChars: ['行', '来', '帰', '駅', '電', '車', '月', '火', '水', '木', '金', '土', '日']
  }),
  defineGuide(6, 'stage-1', {
    title: 'Bài 6: Hành động, rủ rê & Trợ từ を / で',
    topic: 'いっしょに いきませんか',
    themeFocus: 'Tân ngữ を, địa điểm diễn ra hành động で, rủ rê ～ませんか / ～ましょう',
    estimatedHoursLabel: '3.5 giờ',
    recommendedSessions: '3 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 210,
    stepGuides: buildStandardSteps(
      'Học động từ tác động (食べます, 飲みます, 買います, 見ます) và đồ ăn thức uống.',
      'Phân biệt を (tân ngữ chịu tác động) và で (nơi xảy ra hành động), cộng cặp rủ rê ませんか/ましょう.',
      'Thực hành rủ đồng nghiệp đi ăn trưa hoặc đi xem hoa anh đào cuối tuần.',
      'Làm Đề 6.1 & 6.2, chú ý phân biệt 何(なに) và 何(なん).'
    ),
    grammarPoints: [
      {
        id: 'g6-1',
        pattern: 'N を V (Tha động từ)',
        meaningVi: 'Làm hành động V lên đối tượng N',
        explanationVi: 'Trợ từ を đọc là "o", chỉ tân ngữ trực tiếp của hành động.',
        examples: [
          {
            ja: '朝パンと卵を食べます。',
            kana: 'あさ ぱんと たまごを たべます。',
            vi: 'Buổi sáng tôi ăn bánh mì và trứng.'
          }
        ]
      },
      {
        id: 'g6-2',
        pattern: '[Địa điểm] で V / V ませんか / V ましょう',
        meaningVi: 'Làm V ở đâu / Rủ rê (cùng làm nhé?)',
        explanationVi:
          'Vませんか hỏi ý kiến rủ lịch sự; Vましょう dùng để hưởng ứng hoặc đề nghị cùng làm.',
        examples: [
          {
            ja: '駅のそばで昼ごはんを食べませんか。―ええ、食べましょう。',
            kana: 'えきの そばで ひるごはんを たべませんか。',
            vi: 'Ăn trưa gần ga không? - Ừ, cùng ăn nhé.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-6-nani-nan',
        lessonId: 6,
        category: 'pronunciation',
        title: 'Phân biệt なに và なん khi hỏi 何',
        detailVi:
          'Trước trợ từ を/が và đứng một mình đọc なに; trước です/の và các đơn vị đếm (sai, ji, ban) đọc なん.',
        wrongExample: 'なんを 食べますか。',
        rightExample: 'なにを 食べますか。'
      }
    ],
    dialogue: {
      titleVi: 'Cùng đi nhé? (いっしょに 行きませんか)',
      contextVi: 'Anh Sato rủ anh Miller đi ngắm hoa anh đào ở lâu đài Osaka.',
      lines: [
        {
          speaker: '佐藤',
          ja: 'あした お花見をしませんか。',
          vi: 'Ngày mai cùng đi ngắm hoa anh đào không anh?'
        },
        { speaker: 'ミラー', ja: 'いいですね。行きましょう。', vi: 'Hay đấy. Cùng đi nhé.' }
      ]
    },
    cultureTopicTitle: 'Ẩm thực & Các bữa ăn trong ngày của người Nhật',
    cultureItems: [
      {
        termJa: 'いただきます / ごちそうさまでした',
        reading: 'いただきます',
        meaningVi: 'Lời mời trước và lời cảm ơn sau khi dùng bữa'
      },
      {
        termJa: '花見（はなみ）',
        reading: 'はなみ',
        meaningVi: 'Tục ngắm hoa anh đào vào mùa xuân'
      }
    ],
    coreKanjiChars: ['食', '飲', '見', '聞', '読', '書', '買', '撮', '映', '画']
  })
];
