import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_19_21 = [
  defineGuide(19, 'stage-2', {
    title: 'Bài 19: Thể た — Kinh nghiệm (たことがある) & Liệt kê (たり～たり)',
    topic: 'ふじさんに のぼった ことが あります',
    themeFocus:
      'Chia thể た (giống quy tắc thể て), Vたことがあります, VたりVたりします, Aくな/になります',
    estimatedHoursLabel: '5.0 giờ',
    recommendedSessions: '4 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 300,
    stepGuides: buildStandardSteps(
      'Học động từ trải nghiệm, việc nhà (dọn dẹp, giặt giũ), tăng giảm cấp độ (なります).',
      'Áp dụng 100% quy tắc chia thể て nhưng đổi て->た / で->だ để hình thành Thể た.',
      'Luyện kể về trải nghiệm từng làm và những việc làm vào ngày nghỉ cuối tuần.',
      'Làm Đề 19.1 & 19.2, chú ý Vたり luôn đóng lại bằng します (hoặc しました).'
    ),
    grammarPoints: [
      {
        id: 'g19-1',
        pattern: 'Vた ことが あります',
        meaningVi: 'Đã từng làm V (kinh nghiệm trong đời)',
        explanationVi:
          'Khác với Vました (chỉ sự việc đã xảy ra ở quá khứ xác định), たことがある chỉ trải nghiệm từng có ít nhất 1 lần.',
        examples: [
          {
            ja: 'わたしは富士山に登ったことがあります。',
            kana: 'わたしは ふじさんに のぼった ことが あります。',
            vi: 'Tôi đã từng leo núi Phú Sĩ.'
          }
        ]
      },
      {
        id: 'g19-2',
        pattern: 'V1たり、V2たり します / A-く(N/な-に) なります',
        meaningVi: 'Lúc thì V1, lúc thì V2 / Trở nên...',
        explanationVi: 'A-い bỏ い thêm く + なります; A-な / N + に なります.',
        examples: [
          {
            ja: '日曜日は掃除したり、洗濯したりします。だんだん暖かくなりました。',
            kana: 'にちようびは そうじしたり、せんたくしたり します。',
            vi: 'Chủ nhật tôi dọn dẹp rồi giặt giũ. Trời đã ấm dần lên rồi.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-19-tari',
        lessonId: 19,
        category: 'conjugation',
        title: 'Bẫy quên します cuối câu ～たり～たり và nhầm thể phủ định từng làm',
        detailVi:
          'Câu ～たり～たり bắt buộc kết thúc bằng します (hoặc しました/したいです). Ngoài ra "Chưa từng làm" là Vたことがありません (không chia thành Vなかったことがあります ở N5).',
        wrongExample: '本を 読んだり、テレビを 見たり です。',
        rightExample: '本を 読んだり、テレビを 見たり します。'
      }
    ],
    dialogue: {
      titleVi: 'Dạo này cơ thể thế nào? (体の 調子は どうですか)',
      contextVi: 'Thầy giáo hỏi thăm anh Matsumoto sau kỳ nghỉ dài.',
      lines: [
        {
          speaker: '先生',
          ja: 'ご主人、体調はどうですか。',
          vi: 'Sức khỏe của anh dạo này thế nào rồi?'
        },
        {
          speaker: '松本',
          ja: 'おかげさまで、ずいぶん良くなりました。',
          vi: 'Nhờ ơn anh/chị hỏi thăm, đã khỏe hơn nhiều rồi ạ.'
        }
      ]
    },
    cultureTopicTitle: 'Phong tục nâng ly & Thể thao truyền thống Nhật Bản',
    cultureItems: [
      {
        termJa: '乾杯（かんぱい）・相撲（すもう）・お茶・着物',
        reading: 'かんぱい・すもう',
        meaningVi: 'Cạn ly chúc mừng, đấu vật Sumo, trà đạo và trang phục truyền thống'
      }
    ],
    coreKanjiChars: ['登', '泊', '掃', '除', '濯', '眠', '弱', '練', '調', '度', '無']
  }),
  defineGuide(20, 'stage-2', {
    title: 'Bài 20: Thể thông thường (普通形) trong giao tiếp thân mật',
    topic: 'ふつうけいで はなしましょう',
    themeFocus:
      'Chuyển đổi toàn bộ Động từ, Tính từ, Danh từ từ lịch sự (ていねいけい) sang Thể thông thường (ふつうけい)',
    estimatedHoursLabel: '5.5 giờ',
    recommendedSessions: '4–5 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 330,
    stepGuides: buildStandardSteps(
      'Học cách xưng hô thân mật (ぼく, きみ), từ nối hội thoại (うん, ううん, けっして/だけど).',
      'Lập bảng chuyển đổi 4 ô cho Động từ (る・ない・た・なかった) và Tính từ/Danh từ (bỏ です, đổi でした->だった).',
      'Luyện chuyển một đoạn hội thoại trang trọng với sếp sang hội thoại bạn bè.',
      'Làm Đề 20.1 & 20.2 — bước đệm BẮT BUỘC để học các bài 21–25.'
    ),
    grammarPoints: [
      {
        id: 'g20-1',
        pattern: 'Thể thông thường của Động từ (Vる / Vない / Vた / Vなかった)',
        meaningVi: 'Dạng rút gọn nói với bạn bè, người thân và dùng trong mệnh đề phụ',
        explanationVi: 'Hỏi ở thể thông thường KHÔNG thêm か mà chỉ lên giọng cuối câu (食べる？).',
        examples: [
          {
            ja: 'あした東京へ行く？―うん、行く。／ううん、行かない。',
            kana: 'あした とうきょうへ いく？',
            vi: 'Mai đi Tokyo không? - Ừ, đi. / Không, không đi.'
          }
        ]
      },
      {
        id: 'g20-2',
        pattern: 'Thể thông thường của Danh từ & Tính từ (だ・じゃない・だった・じゃなかった)',
        meaningVi: 'Bỏ です ở hiện tại A-い, thay です thành だ ở A-な/N',
        explanationVi:
          'Khi hỏi bằng N hoặc A-な ở thể thông thường thì BỎ だ (hỏi: ひま？ trả lời: うん、ひまだよ).',
        examples: [
          {
            ja: 'きのうの試験、難しかった？―ううん、簡単だったよ。',
            kana: 'きのうの しけん、むずかしかった？',
            vi: 'Bài thi hôm qua khó không? - Không, dễ lắm.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-20-da',
        lessonId: 20,
        category: 'exception',
        title: 'Bẫy giữ chữ だ trong câu hỏi hoặc sau Tính từ い',
        detailVi:
          '1) Tuyệt đối không gắn だ sau tính từ đuôi い (おいしかっただ là SAI). 2) Trong câu hỏi thân mật với Danh từ/な, phải bỏ だ (元気だ？ -> SAI; 元気？ -> ĐÚNG).',
        wrongExample: 'おいしいだ。／ あした 休みだ？',
        rightExample: 'おいしい。／ あした 休み？'
      }
    ],
    dialogue: {
      titleVi: 'Kỳ nghỉ hè cậu về nước chứ? (夏休みは 国へ 帰るの)',
      contextVi: 'Kobayashi trò chuyện thân mật với bạn cùng lớp người nước ngoài.',
      lines: [
        { speaker: '小林', ja: '夏休み、国へ帰るの？', vi: 'Nghỉ hè cậu có về nước không?' },
        {
          speaker: 'タワポン',
          ja: 'ううん、帰らない。日本でアルバイトをするつもりだよ。',
          vi: 'Không, tớ không về. Tớ định làm thêm ở Nhật.'
        }
      ]
    },
    cultureTopicTitle: 'Đại từ thân mật & Phản hồi ngắn',
    cultureItems: [
      {
        termJa: 'うん・ううん・ぼく・きみ',
        reading: 'うん・ぼく',
        meaningVi: 'Vâng/Không thân mật; Cách xưng hô "tớ/cậu" trong bạn bè nam hoặc thân thiết'
      }
    ],
    coreKanjiChars: ['要', '修', '僕', '君', '調', '国', '夏', '休', '友', '達']
  }),
  defineGuide(21, 'stage-2', {
    title: 'Bài 21: Trích dẫn & Nêu quan điểm (と思います・と言いました)',
    topic: 'あした あめが ふると おもいます',
    themeFocus:
      'Mệnh đề thể thông thường + と思います (tôi nghĩ là), と言いました (đã nói là), ～でしょう？ (nhỉ?)',
    estimatedHoursLabel: '5.0 giờ',
    recommendedSessions: '4 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 300,
    stepGuides: buildStandardSteps(
      'Học động từ quan điểm & tranh luận (思います, 言います, 勝ちます, 負けます, 役に立ちます).',
      'Nắm quy tắc GIỮ だ với Danh từ/Tính từ な trước と 思います / と 言いました.',
      'Luyện bày tỏ ý kiến về giao thông, vật giá và xác nhận thông tin với ～でしょう？.',
      'Làm Đề 21.1 & 21.2, nhớ bẫy phủ định quan điểm ～ないと思います.'
    ),
    grammarPoints: [
      {
        id: 'g21-1',
        pattern: '[Thể thông thường] と 思います',
        meaningVi: 'Tôi nghĩ rằng...',
        explanationVi:
          'Nếu dự đoán điều KHÔNG xảy ra, chia phủ định ở vế trong (...ない と思います) thay vì vế ngoài.',
        examples: [
          {
            ja: '日本の物価は高いと思います。',
            kana: 'にほんの ぶっかは たかいと おもいます。',
            vi: 'Tôi nghĩ vật giá ở Nhật đắt.'
          }
        ]
      },
      {
        id: 'g21-2',
        pattern: '[Thể thông thường] と 言いました / ～でしょう？',
        meaningVi: 'Đã nói rằng... / ...phải không nhỉ?',
        explanationVi: 'だ BẮT BUỘC có mặt với N/A-な trước と, nhưng lại BỎ だ trước でしょう？.',
        examples: [
          {
            ja: 'ミラーさんは「来週東京へ行く」と言いました。',
            kana: 'みらーさんは らいしゅう とうきょうへ いくと いいました。',
            vi: 'Anh Miller nói là tuần sau sẽ đi Tokyo.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-21-to-da',
        lessonId: 21,
        category: 'particle',
        title: 'Bẫy bỏ mất だ trước と và giữ nhầm だ trước でしょう？',
        detailVi:
          '1) Trước と của Danh từ/Tính từ な PHẢI có だ (便利だと思います). 2) Trước でしょう？ của Danh từ/な PHẢI BỎ だ (便利でしょう？).',
        wrongExample: '便利と 思います。／ 便利だでしょう？',
        rightExample: '便利だと 思います。／ 便利でしょう？'
      }
    ],
    dialogue: {
      titleVi: 'Tôi cũng nghĩ như vậy (わたしも そう 思います)',
      contextVi: 'Các bạn thảo luận về giao thông và chuyện nghỉ việc ở công ty.',
      lines: [
        {
          speaker: 'サントス',
          ja: '日本の交通は本当に便利だと思います。',
          vi: 'Tôi nghĩ giao thông ở Nhật thật sự tiện lợi.'
        },
        { speaker: 'ミラー', ja: 'ええ、わたしもそう思います。', vi: 'Vâng, tôi cũng nghĩ vậy.' }
      ]
    },
    cultureTopicTitle: 'Từ vựng thảo luận & Ý kiến cá nhân',
    cultureItems: [
      {
        termJa: '勝つ・負ける・役に立つ・無駄・不便',
        reading: 'かつ・まける・やくにたつ',
        meaningVi: 'Thắng, thua, có ích, lãng phí, bất tiện'
      }
    ],
    coreKanjiChars: ['言', '勝', '負', '不', '交', '通', '価', '放', '夢', '合', '意', '最']
  })
];
