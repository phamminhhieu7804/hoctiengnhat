import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_03 = [
  defineGuide(3, 'stage-1', {
    title: 'Bài 3: Địa điểm, vị trí & Giá cả',
    topic: 'ここは しょくどう（食堂）です',
    themeFocus: 'ここ/そこ/あそこ vs こちら/そちら/あちら, số đếm hàng trăm-nghìn-vạn',
    estimatedHoursLabel: '3.0 giờ',
    recommendedSessions: '3 buổi (~60 phút) hoặc tùy chỉnh',
    estimatedMinutes: 180,
    stepGuides: buildStandardSteps(
      'Học danh từ địa điểm công sở, trường học và quy tắc đọc tiền Yên.',
      'Chú ý cấu trúc ngược tiếng Việt: N は [Địa điểm] です và phân biệt お国/お名前.',
      'Luyện hội thoại hỏi quầy bán hàng và hỏi giá sản phẩm tại trung tâm thương mại.',
      'Làm Đề 3.1 & 3.2, rèn biến âm 300/600/800 và 3000/8000.'
    ),
    grammarPoints: [
      {
        id: 'g3-1',
        pattern: 'ここ / そこ / あそこ / こちら',
        meaningVi: 'Chỗ này / Chỗ đó / Chỗ kia / Phía này (lịch sự)',
        explanationVi: 'こちら/そちら/あちら là dạng lịch sự chỉ phương hướng và địa điểm.',
        examples: [
          {
            ja: 'トイレはあそこです。',
            kana: 'といれは あそこです。',
            vi: 'Nhà vệ sinh ở đằng kia.'
          }
        ]
      },
      {
        id: 'g3-2',
        pattern: 'N1 (sản phẩm) は N2 (nước/hãng) の N3 です',
        meaningVi: 'Sản phẩm của nước nào / hãng nào',
        explanationVi: 'の chỉ xuất xứ sản phẩm hoặc thuộc về tổ chức.',
        examples: [
          {
            ja: 'これは日本の車です。',
            kana: 'これは にほんの くるまです。',
            vi: 'Đây là ô tô của Nhật.'
          }
        ]
      },
      {
        id: 'g3-3',
        pattern: 'いくらですか',
        meaningVi: 'Bao nhiêu tiền?',
        explanationVi: 'Dùng để hỏi giá tiền. Đơn vị tiền Nhật là えん (Yên).',
        examples: [
          {
            ja: 'このワインはいくらですか。',
            kana: 'この わいんは いくらですか。',
            vi: 'Chai rượu vang này bao nhiêu tiền?'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-3-hyaku',
        lessonId: 3,
        category: 'pronunciation',
        title: 'Biến âm 300 / 600 / 800 và 3000 / 8000',
        detailVi:
          '300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく; 3000 = さんぜん, 8000 = はっせん; tầng 3 = さんがい, mấy tầng = なんがい.',
        wrongExample: 'ろくひゃく / はちせん / なんかい',
        rightExample: 'ろっぴゃく / はっせん / なんがい'
      }
    ],
    dialogue: {
      titleVi: 'Cho tôi xem cái này ạ (これを ください)',
      contextVi: 'Maria hỏi mua rượu vang tại tầng hầm bách hóa.',
      lines: [
        {
          speaker: 'マリア',
          ja: 'すみません。ワイン売り場はどこですか。',
          vi: 'Xin lỗi, quầy bán rượu vang ở đâu ạ?'
        },
        { speaker: '店員', ja: '地下１階でございます。', vi: 'Ở tầng hầm B1 ạ.' }
      ]
    },
    cultureTopicTitle: 'Hệ thống tầng hầm (地下) & Quầy hàng (売り場)',
    cultureItems: [
      {
        termJa: '地下（ちか）',
        reading: 'ちか',
        meaningVi: 'Tầng hầm (thường bán thực phẩm trong siêu thị Nhật)'
      },
      { termJa: '何階（なんがい）', reading: 'なんがい', meaningVi: 'Tầng mấy (chú ý biến âm gai)' }
    ],
    coreKanjiChars: ['今', '百', '千', '万', '円', '国', '会', '社', '店', '駅']
  })
];
