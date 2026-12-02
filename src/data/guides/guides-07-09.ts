import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_07_09 = [
  defineGuide(7, 'stage-1', {
    title: 'Bài 7: Công cụ, cho nhận & もう～ました',
    topic: 'はしで ごはんを たべます',
    themeFocus: 'Công cụ/Ngôn ngữ で, cho nhận あげます・もらいます, trạng thái hoàn tất もう/まだ',
    estimatedHoursLabel: '3.5 giờ',
    recommendedSessions: '3 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 210,
    stepGuides: buildStandardSteps(
      'Học động từ trao nhận, danh từ gia đình (bố mẹ người khác vs nhà mình) và dụng cụ.',
      'Phân biệt chiều hành động của あげます (cho) và もらいます (nhận) cùng trợ từ に/から.',
      'Luyện kể về quà tặng kỷ niệm và hỏi cách nói một từ bằng tiếng Nhật.',
      'Làm Đề 7.1 & 7.2, nhớ bẫy "Người nói không nhận làm tân ngữ của あげます".'
    ),
    grammarPoints: [
      {
        id: 'g7-1',
        pattern: '[Công cụ / Ngôn ngữ] で V',
        meaningVi: 'Làm V bằng công cụ / ngôn ngữ nào',
        explanationVi: 'Ví dụ: はしで (bằng đũa), 日本語で (bằng tiếng Nhật).',
        examples: [
          {
            ja: '日本語でレポートを書きます。',
            kana: 'にほんごで れぽーとを かきます。',
            vi: 'Tôi viết báo cáo bằng tiếng Nhật.'
          }
        ]
      },
      {
        id: 'g7-2',
        pattern: 'N(người) に あげます / もらいます',
        meaningVi: 'Tặng cho ai / Nhận từ ai',
        explanationVi:
          'あげます hướng ra ngoài; もらいます hướng về phía người nói. Người cho có thể dùng から khi là tổ chức.',
        examples: [
          {
            ja: 'わたしは山田さんに花をもらいました。',
            kana: 'わたしは やまださんに はなを もらいました。',
            vi: 'Tôi đã nhận hoa từ chị Yamada.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-7-give',
        lessonId: 7,
        category: 'particle',
        title: 'Bẫy dùng あげます khi người khác tặng mình',
        detailVi:
          'Nếu người khác tặng cho BẢN THÂN mình, không dùng あげます mà chuyển chủ ngữ thành わたしは ... に もらいました (hoặc くれます ở Bài 24).',
        wrongExample: 'ミラーさんは わたしに 本を あげました。',
        rightExample: 'わたしは ミラーさんに 本を もらいました。'
      }
    ],
    dialogue: {
      titleVi: 'Xin mời vào ạ (いらっしゃい)',
      contextVi: 'Anh Miller đến thăm nhà anh Yamada và tặng quà.',
      lines: [
        { speaker: 'ミラー', ja: 'ごめんください。', vi: 'Xin phép (khi đến thăm nhà ai đó).' },
        {
          speaker: '山田',
          ja: 'いらっしゃい。どうぞ お上がりください。',
          vi: 'Mời vào. Xin mời anh lên nhà.'
        }
      ]
    },
    cultureTopicTitle: 'Xưng hô gia đình nhà mình vs gia đình người khác',
    cultureItems: [
      {
        termJa: '父・母 vs お父さん・お母さん',
        reading: 'ちち・はは',
        meaningVi:
          'Khi nói về bố mẹ mình với người ngoài dùng ちち・はは; gọi bố mẹ người khác dùng お父さん・お母さん'
      }
    ],
    coreKanjiChars: ['父', '母', '手', '紙', '花', '言', '語', '会', '社', '校']
  }),
  defineGuide(8, 'stage-1', {
    title: 'Bài 8: Tính từ い và Tính từ な',
    topic: 'さくらは きれいです',
    themeFocus: 'Chia hiện tại khẳng định & phủ định cho Tính từ đuôi い và な, bổ nghĩa danh từ',
    estimatedHoursLabel: '4.0 giờ',
    recommendedSessions: '3–4 buổi (~60–80 phút) hoặc tùy chỉnh',
    estimatedMinutes: 240,
    stepGuides: buildStandardSteps(
      'Phân loại rạch ròi tính từ đuôi い và tính từ đuôi な (đặc biệt nhóm ngoại lệ きれい, ゆうめい, きらい).',
      'Nắm quy tắc chia phủ định (くない vs じゃありません) và phó từ mức độ (とても/あまり).',
      'Thực hành miêu tả cảnh đẹp, tính cách và cuộc sống ở Nhật.',
      'Làm Đề 8.1 & 8.2, cảnh giác いい -> よくない và どんな vs どう.'
    ),
    grammarPoints: [
      {
        id: 'g8-1',
        pattern: 'A-い です (Phủ định: ～くないです) / A-な です (～じゃありません)',
        meaningVi: 'Chia tính từ ở thì hiện tại',
        explanationVi: 'Tính từ な bỏ な khi đứng trước です, nhưng GIỮ な khi đứng trước Danh từ.',
        examples: [
          {
            ja: '奈良は静かな町です。でも、あまりにぎやかじゃありません。',
            kana: 'ならは しずかな まちです。',
            vi: 'Nara là thị trấn yên tĩnh. Nhưng không náo nhiệt lắm.'
          }
        ]
      },
      {
        id: 'g8-2',
        pattern: 'どうですか vs どんな N ですか',
        meaningVi: 'Thế nào? vs N như thế nào?',
        explanationVi: 'どう hỏi cảm nhận chung; どんな đi kèm Danh từ để hỏi đặc điểm.',
        examples: [
          {
            ja: '日本の生活はどうですか。―とてもおもしろいです。',
            kana: 'にほんの せいかつは どうですか。',
            vi: 'Cuộc sống ở Nhật thế nào? - Rất thú vị.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-8-kirei',
        lessonId: 8,
        category: 'exception',
        title: 'Bẫy tính từ な kết thúc bằng chữ い',
        detailVi:
          'きれい (đẹp/sạch), ゆうめい (nổi tiếng), きらい (ghét) kết thúc bằng い nhưng là TÍNH TỪ ĐUÔI な! Chia phủ định là きれいじゃありません. Còn いい chia từ góc よい -> よくない.',
        wrongExample: 'きれいくない / いくない',
        rightExample: 'きれいじゃありません / よくない'
      }
    ],
    dialogue: {
      titleVi: 'Đến giờ phải xin phép về rồi (そろそろ 失礼します)',
      contextVi: 'Maria đến chơi nhà thầy cô và chuẩn bị ra về.',
      lines: [
        { speaker: 'マリア', ja: 'そろそろ 失礼します。', vi: 'Chắc tôi xin phép về bây giờ ạ.' },
        { speaker: '奥さん', ja: 'また いらっしゃってください。', vi: 'Lần sau lại ghé chơi nhé.' }
      ]
    },
    cultureTopicTitle: 'Thức uống mời khách (もう一杯いかがですか)',
    cultureItems: [
      {
        termJa: 'いいえ、けっこうです',
        reading: 'けっこうです',
        meaningVi: 'Không, tôi đủ rồi ạ (cách từ chối lịch sự)'
      }
    ],
    coreKanjiChars: ['高', '安', '新', '古', '大', '小', '多', '少', '白', '赤', '青']
  }),
  defineGuide(9, 'stage-1', {
    title: 'Bài 9: Sở thích, năng lực (が) & Lý do (から)',
    topic: 'わたしは おんがくが すきです',
    themeFocus:
      'Trợ từ が với すき・じょうず・あります, mẫu nguyên nhân から, phó từ よく・だいたい',
    estimatedHoursLabel: '3.5 giờ',
    recommendedSessions: '3 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 210,
    stepGuides: buildStandardSteps(
      'Học nhóm tính từ/động từ đi với が (好き, 嫌い, 上手, 下手, わかります, あります).',
      'Nắm phó từ mức độ hiểu (よく, だいたい, すこし, あまり, ぜんぜん) và vế nguyên nhân ～から.',
      'Luyện từ chối lời mời khéo léo với lý do dùng ～から và 残念ですが.',
      'Làm Đề 9.1 & 9.2, nhớ tuyệt đối dùng trợ từ が (không dùng を) trước 好き/わかります.'
    ),
    grammarPoints: [
      {
        id: 'g9-1',
        pattern: 'N が 好きです / 上手です / わかります / あります',
        meaningVi: 'Thích / Giỏi / Hiểu / Có N',
        explanationVi:
          'Nhóm vị ngữ chỉ sở thích, năng lực, sở hữu luôn đánh dấu đối tượng bằng trợ từ が.',
        examples: [
          {
            ja: 'わたしは漢字がすこしわかります。',
            kana: 'わたしは かんじが すこし わかります。',
            vi: 'Tôi hiểu một chút chữ Hán.'
          }
        ]
      },
      {
        id: 'g9-2',
        pattern: '[Nguyên nhân] から、[Kết quả]',
        meaningVi: 'Vì ... nên ...',
        explanationVi: 'Đặt から ngay sau mệnh đề chỉ nguyên nhân/lý do.',
        examples: [
          {
            ja: '時間がありませんから、新聞を読みません。',
            kana: 'じかんが ありませんから、しんぶんを よみません。',
            vi: 'Vì không có thời gian nên tôi không đọc báo.'
          }
        ]
      }
    ],
    trapNotes: [
      {
        id: 'trap-9-ga',
        lessonId: 9,
        category: 'particle',
        title: 'Bẫy dùng nhầm を thay cho が',
        detailVi:
          'Trong tiếng Việt "Tôi thích nhạc" dễ liên tưởng tân ngữ を, nhưng tiếng Nhật bắt buộc là 音楽が 好きです.',
        wrongExample: 'わたしは スポーツを 好きです。',
        rightExample: 'わたしは スポーツが 好きです。'
      }
    ],
    dialogue: {
      titleVi: 'Tiếc quá nhỉ! (残念ですが…)',
      contextVi: 'Anh Kimura rủ anh Miller đi xem hòa nhạc cuối tuần nhưng Miller bận.',
      lines: [
        {
          speaker: '木村',
          ja: '今度の日曜日にクラシックのコンサートに行きませんか。',
          vi: 'Chủ nhật tới anh đi nghe hòa nhạc cổ điển cùng tôi không?'
        },
        {
          speaker: 'ミラー',
          ja: 'すみません。日曜日はちょっと用事がありますから…。',
          vi: 'Xin lỗi. Chủ nhật tôi có chút việc bận mất rồi...'
        }
      ]
    },
    cultureTopicTitle: 'Cách từ chối tế nhị trong giao tiếp Nhật',
    cultureItems: [
      {
        termJa: 'ちょっと… / 残念ですが…',
        reading: 'ざんねんですが',
        meaningVi: 'Người Nhật ít nói thẳng "Không" mà dùng "ちょっと..." để giảm nhẹ'
      }
    ],
    coreKanjiChars: ['好', '上', '下', '手', '音', '楽', '歌', '絵', '字', '文']
  })
];
