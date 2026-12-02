import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_01_02 = [
  defineGuide(1, 'stage-1', {
    title: 'Bài 1: Giới thiệu bản thân & Danh từ',
    topic: 'わたしは マイク・ミラーです',
    themeFocus: 'Trợ từ は / も / の, khẳng định・phủ định・nghi vấn với danh từ',
    estimatedHoursLabel: '3.0 giờ',
    recommendedSessions: '3 buổi (~60 phút) hoặc chia linh hoạt',
    estimatedMinutes: 180,
    stepGuides: buildStandardSteps(
      'Nạp đại từ nhân xưng (わたし, あなた), nghề nghiệp và hậu tố さん/ちゃん/くん.',
      'Nắm vững cấu trúc N1 は N2 です, phủ định じゃありません và trợ từ sở hữu の.',
      'Luyện mẫu chào hỏi lần đầu (はじめまして) và tự giới thiệu tên, quốc tịch, nghề nghiệp.',
      'Hoàn thành Đề 1.1 & 1.2 (mục tiêu ≥ 16/20 câu đúng).'
    ),
    grammarPoints: [
      {
        id: 'g1-1',
        pattern: 'N1 は N2 です',
        meaningVi: 'N1 là N2',
        explanationVi: 'Trợ từ chủ đề は đọc là "wa". です đặt ở cuối câu để biểu thị lịch sự.',
        examples: [
          {
            ja: 'わたしはマイク・ミラーです。',
            kana: 'わたしは まいく・みらーです。',
            vi: 'Tôi là Mike Miller.'
          }
        ]
      },
      {
        id: 'g1-2',
        pattern: 'N1 は N2 じゃありません / ではありません',
        meaningVi: 'N1 không phải là N2',
        explanationVi:
          'じゃありません dùng phổ biến trong hội thoại; ではありません trang trọng hơn.',
        examples: [
          {
            ja: 'サントスさんは学生じゃありません。',
            kana: 'さんとすさんは がくせいじゃありません。',
            vi: 'Anh Santos không phải là học sinh.'
          }
        ]
      },
      {
        id: 'g1-3',
        pattern: 'N1 の N2 / N も',
        meaningVi: 'N2 của N1 / N cũng...',
        explanationVi:
          'の nối hai danh từ (N1 bổ nghĩa cho N2). も thay thế cho は khi có chung thông tin.',
        examples: [
          {
            ja: 'ミラーさんはIMCの社員です。わたしも社員です。',
            kana: 'みらーさんは いーえむしーの しゃいんです。わたしも しゃいんです。',
            vi: 'Anh Miller là nhân viên của IMC. Tôi cũng là nhân viên.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-1-wa',
        lessonId: 1,
        category: 'particle',
        title: 'Trợ từ は luôn đọc là "wa"',
        detailVi:
          'Khi làm trợ từ chủ đề, chữ は đọc là "wa" thay vì "ha". Tự xưng lịch sự không dùng さん sau tên mình.',
        wrongExample: 'わたしは やまださんです。',
        rightExample: 'わたしは やまだです。'
      },
      {
        id: 'trap-1-sai',
        lessonId: 1,
        category: 'exception',
        title: 'Biến âm tuổi さい (～歳)',
        detailVi:
          '1 tuổi = いっさい, 8 tuổi = はっさい, 10 tuổi = じゅっさい, 20 tuổi đọc đặc biệt là はたち.',
        wrongExample: 'いちさい / にじゅっさい',
        rightExample: 'いっさい / はたち'
      }
    ],
    dialogue: {
      titleVi: 'Rất hân hạnh được gặp anh/chị (はじめまして)',
      contextVi: 'Mike Miller ra mắt đồng nghiệp mới tại văn phòng ở Osaka.',
      lines: [
        {
          speaker: 'ミラー',
          ja: 'はじめまして。マイク・ミラーです。アメリカから来ました。',
          vi: 'Rất hân hạnh. Tôi là Mike Miller. Tôi đến từ Mỹ.'
        },
        {
          speaker: '佐藤',
          ja: '佐藤です。どうぞよろしく。',
          vi: 'Tôi là Sato. Rất mong được giúp đỡ.'
        }
      ]
    },
    cultureTopicTitle: 'Tên nước, quốc tịch và xưng hô tiếng Nhật',
    cultureItems: [
      {
        termJa: '～人 (じん)',
        reading: 'じん',
        meaningVi: 'Người nước ~ (ベトナム人: người Việt Nam)'
      },
      { termJa: '～語 (ご)', reading: 'ご', meaningVi: 'Tiếng ~ (日本語: tiếng Nhật)' },
      {
        termJa: 'おいくつ / 何歳',
        reading: 'なんさい',
        meaningVi: 'Bao nhiêu tuổi (おいくつ lịch sự hơn)'
      }
    ],
    coreKanjiChars: ['私', '人', '日', '本', '語', '学', '生', '先', '医', '年', '歳']
  }),
  defineGuide(2, 'stage-1', {
    title: 'Bài 2: Chỉ thị đại từ đồ vật (これ/それ/あれ)',
    topic: 'これは ほん（本）です',
    themeFocus: 'Phân biệt これ/それ/あれ với この/その/あの, câu hỏi lựa chọn A か B か',
    estimatedHoursLabel: '3.0 giờ',
    recommendedSessions: '3 buổi (~60 phút) hoặc tùy chỉnh',
    estimatedMinutes: 180,
    stepGuides: buildStandardSteps(
      'Học 40+ từ vựng đồ vật văn phòng, sách vở và chỉ thị đại từ.',
      'Phân biệt cặp これ/それ/あれ (đứng độc lập) và この/その/あの + Danh từ.',
      'Thực hành nhờ giúp đỡ lịch sự và tặng quà hàng xóm (ほんのきもちです).',
      'Làm Đề 2.1 & 2.2, chú ý bẫy そうです vs そうじゃありません.'
    ),
    grammarPoints: [
      {
        id: 'g2-1',
        pattern: 'これ / それ / あれ は N です',
        meaningVi: 'Cái này / Cái đó / Cái kia là N',
        explanationVi: 'これ gần người nói, それ gần người nghe, あれ xa cả hai.',
        examples: [
          { ja: 'これは辞書です。', kana: 'これは じしょです。', vi: 'Đây là quyển từ điển.' }
        ]
      },
      {
        id: 'g2-2',
        pattern: 'この / その / あの + N',
        meaningVi: 'Cái N này / đó / kia',
        explanationVi: 'Bắt buộc phải có danh từ theo sau この/その/あの.',
        examples: [
          {
            ja: 'この本はわたしのです。',
            kana: 'この ほんは わたしのです。',
            vi: 'Quyển sách này là của tôi.'
          }
        ]
      },
      {
        id: 'g2-3',
        pattern: '～ですか、～ですか / そうです',
        meaningVi: 'Câu hỏi lựa chọn / Đúng vậy',
        explanationVi:
          'Trả lời câu hỏi lựa chọn không dùng はい/いいえ mà chọn trực tiếp một phương án.',
        examples: [
          {
            ja: 'これは「９」ですか、「７」ですか。',
            kana: 'これは きゅうですか、ななですか。',
            vi: 'Đây là số 9 hay số 7?'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-2-kore-kono',
        lessonId: 2,
        category: 'particle',
        title: 'Bẫy これ + Danh từ',
        detailVi:
          'Không bao giờ viết これ ほん hay この は. Hãy nhớ: これ đi với は/の, còn この phải dính liền Danh từ.',
        wrongExample: 'これ ほんは わたしのです。',
        rightExample: 'この 本は わたしのです。'
      },
      {
        id: 'trap-2-nan-no',
        lessonId: 2,
        category: 'exception',
        title: 'Phân biệt 何の本 vs だれの本',
        detailVi:
          '何の本 hỏi về nội dung/thể loại sách (sách gì?); だれの本 hỏi về chủ sở hữu (sách của ai?).',
        wrongExample: 'だれの本ですか -> 日本語の本です。',
        rightExample: '何の本ですか -> 日本語の本です。'
      }
    ],
    dialogue: {
      titleVi: 'Từ nay xin nhờ anh/chị giúp đỡ (これから お世話になります)',
      contextVi: 'Anh Miller sang chào hỏi hàng xóm mới cạnh phòng.',
      lines: [
        {
          speaker: 'ミラー',
          ja: 'あのう、これ、ほんの気持ちです。どうぞ。',
          vi: 'À, đây là chút lòng thành. Xin mời anh nhận.'
        },
        { speaker: '山田', ja: 'どうもありがとうございます。', vi: 'Xin cảm ơn anh rất nhiều.' }
      ]
    },
    cultureTopicTitle: 'Văn hóa tặng quà hàng xóm ở Nhật',
    cultureItems: [
      {
        termJa: 'ほんの気持ちです',
        reading: 'ほんのきもちです',
        meaningVi: 'Chút lòng thành thôi ạ (câu nói khiêm nhường khi tặng quà)'
      },
      {
        termJa: 'これから お世話になります',
        reading: 'これから おせわになります',
        meaningVi: 'Từ nay về sau xin được anh/chị giúp đỡ'
      }
    ],
    coreKanjiChars: ['本', '語', '名', '前', '車', '電', '話', '時', '計', '手', '紙']
  })
];
