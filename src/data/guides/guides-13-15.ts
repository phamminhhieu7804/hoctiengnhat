import { GRAMMAR_BY_LESSON } from '../grammar';
import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_13_15 = [
  defineGuide(13, 'stage-1', {
    title: 'Bài 13: Mong muốn (たい・ほしい) & Mục đích đi đâu (へ V に)',
    topic: 'わたしは くるまが ほしいです',
    themeFocus: 'N が ほしいです, V ます + たいです, [Địa điểm] へ N/V に 行きます',
    estimatedHoursLabel: '4.5 giờ',
    recommendedSessions: '4 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 270,
    stepGuides: buildStandardSteps(
      'Học động từ vui chơi, mua sắm và địa điểm giải trí trong thành phố.',
      'Phân biệt ほしい (danh từ) vs Vたい (hành động), trợ từ が/を và mẫu mục đích Vに 行きます.',
      'Luyện rủ bạn đi ăn trưa và đặt món trong nhà hàng Nhật Bản.',
      'Làm Đề 13.1 & 13.2 trước khi bước vào Mini Test Chặng 1 (30 câu).'
    ),
    grammarPoints: GRAMMAR_BY_LESSON[13],
    trapNotes: [
      {
        id: 'trap-13-third-person',
        lessonId: 13,
        category: 'exception',
        title: 'Không dùng ほしい / ～たい để khẳng định cho ngôi thứ 3',
        detailVi:
          'Trong N5 chỉ dùng ほしい・～たい cho "tôi" hoặc hỏi trực tiếp "bạn" (～たいですか). Ngoài ra không gắn たい sau danh từ mà chỉ gắn sau gốc động từ bỏ ます.',
        wrongExample: 'やまださんは すしを 食べたいです。',
        rightExample: 'わたしは すしを 食べたいです。（あなたも 食べたいですか）'
      }
    ],
    dialogue: {
      titleVi: 'Gọi món riêng hay tính chung? (べつべつに お願いします)',
      contextVi: 'Anh Miller và anh Yamada đi ăn trưa ở quán ăn gần công ty.',
      lines: [
        { speaker: 'ミラー', ja: 'すみません、ごちゅうもんは？', vi: 'Anh gọi món gì?' },
        {
          speaker: '店員',
          ja: '定食と牛丼ですね。少々お待ちください。',
          vi: 'Một cơm phần và một cơm bò nhé. Xin chờ chút.'
        }
      ]
    },
    cultureTopicTitle: 'Từ vựng gọi món & thanh toán tại nhà hàng Nhật',
    cultureItems: [
      {
        termJa: 'べつべつに / いっしょに',
        reading: 'べつべつに',
        meaningVi: 'Tính tiền riêng từng người / tính gộp chung'
      }
    ],
    coreKanjiChars: ['買', '遊', '泳', '迎', '疲', '入', '出', '食', '飲', '休']
  }),
  defineGuide(14, 'stage-2', {
    title: 'Bài 14: Chia thể て & Yêu cầu / Đang diễn ra (てください・ています)',
    topic: 'ちょっと まって ください',
    themeFocus: 'Quy tắc chia 3 nhóm động từ sang thể て, Vてください, Vています, Vましょうか',
    estimatedHoursLabel: '5.5 giờ',
    recommendedSessions: '4–5 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 330,
    stepGuides: buildStandardSteps(
      'Nạp động từ nhóm I, II, III và phân loại đúng đuôi âm trước ます (い・ち・り, み・び・に, き, ぎ, し).',
      'Thành thạo quy tắc biến âm thể て (bài hát/mẹo 1 phút), yêu cầu lịch sự và thì tiếp diễn.',
      'Luyện nhờ đồng nghiệp chỉ đường đi taxi hoặc giải thích thao tác tại sân bay.',
      'Làm Đề 14.1 & 14.2 + luyện 15 phút Conjugation Lab cho nhuần nhuyễn thể て.'
    ),
    grammarPoints: GRAMMAR_BY_LESSON[14],
    trapNotes: [
      {
        id: 'trap-14-group2',
        lessonId: 14,
        category: 'conjugation',
        title:
          'Ngoại lệ Nhóm II cột い trước ます & Mẹo nhận biết Nhóm III (Hiragana ≥3 / Katakana)',
        detailVi:
          '• Nhóm II đặc biệt cột い trước ます: 起(お)きます, 見(み)ます, います, 借(か)ります, できます, 浴(あ)びます, 降(お)ります[xuống], 着(き)ます[mặc], 足(た)ります → bỏ ます+て (起きて, 見て).\n• Mẹo Nhóm III khi không có Hán tự: Từ 3 chữ Hiragana trở lên trước します (べんきょうします, さんぽします) là Nhóm III; 1–2 chữ (かします, けします, はなします) là Nhóm I. Mọi Katakana + (を)します (コピーします, テニスをします) luôn là Nhóm III.\n• Ngoại lệ Nhóm I: 行きます → いって (không phải いいて)!',
        wrongExample: 'いいて / おきって / べんきょうして(×Nhóm I)',
        rightExample: 'いって / おきて / べんきょうして(Nhóm III)'
      },
      {
        id: 'trap-14-ni-ga',
        lessonId: 14,
        category: 'particle',
        title: 'Đứng đâu / Ngồi đâu là に — Hiện tượng tự nhiên (mưa rơi) là が',
        detailVi:
          '1) Đứng đâu, ngồi đâu, vào đâu, đỗ xe đâu dùng に: いすに 座ります, ドアの前に 立ちます, 喫茶店に 入ります, 花屋の前に 止めます (khác với nơi hành động で và rời khỏi を).\n2) Các động từ theo hướng tự nhiên dùng が: 雨が 降ります [Nhóm I], 雪が 降ります, 風が 吹きます (phân biệt với 電車を 降ります [おります - Nhóm II]).',
        wrongExample: 'いすで 座ります / 雨が 降ります(×を)',
        rightExample: 'いすに 座ります / 雨が 降ります(が)'
      }
    ],
    dialogue: {
      titleVi: 'Nhờ rẽ ở đèn tín hiệu đằng kia (みどりの まちへ)',
      contextVi: 'Anh Yamada hướng dẫn bác tài xế taxi đường đến nhà.',
      lines: [
        {
          speaker: '山田',
          ja: 'あの信号を右へ曲がってください。',
          vi: 'Xin hãy rẽ phải ở cột đèn giao thông kia.'
        },
        { speaker: '運転手', ja: 'はい、わかりました。', vi: 'Vâng, tôi hiểu rồi.' }
      ]
    },
    cultureTopicTitle: 'Khẩu lệnh đi taxi & giao thông cơ bản ở Nhật',
    cultureItems: [
      {
        termJa: 'まっすぐ・右・左・信号',
        reading: 'しんごう',
        meaningVi: 'Đi thẳng, bên phải, bên trái, đèn tín hiệu'
      }
    ],
    coreKanjiChars: ['開', '閉', '急', '持', '取', '呼', '使', '止', '立', '降']
  }),
  defineGuide(15, 'stage-2', {
    title: 'Bài 15: Xin phép (てもいいです) & Cấm đoán (てはいけません)',
    topic: 'しゃしんを とっても いいですか',
    themeFocus:
      'Vてもいいですか, Vてはいけません, Vています (trạng thái nghề nghiệp, hôn nhân, cư trú)',
    estimatedHoursLabel: '4.5 giờ',
    recommendedSessions: '3–4 buổi (~70 phút) hoặc tùy chỉnh',
    estimatedMinutes: 270,
    stepGuides: buildStandardSteps(
      'Học động từ trạng thái (住んでいます, 知っています, 持っています, 結婚しています).',
      'Nắm cấu trúc xin phép/cấm đoán và phân biệt Vています chỉ kết quả trạng thái kéo dài.',
      'Luyện hỏi quy định nơi công cộng (chụp ảnh bảo tàng, hút thuốc) và giới thiệu gia đình.',
      'Làm Đề 15.1 & 15.2, nhớ bẫy phủ định của 知っています là 知りません.'
    ),
    grammarPoints: GRAMMAR_BY_LESSON[15],
    trapNotes: [
      {
        id: 'trap-15-shiru',
        lessonId: 15,
        category: 'conjugation',
        title: 'Bẫy phủ định của 知っています',
        detailVi:
          'Hỏi: 知っていますか (Có biết không?). Trả lời Có: はい、知っています. Trả lời Không: いいえ、知りません (KHÔNG nói 知っていません)!',
        wrongExample: 'いいえ、知っていません。',
        rightExample: 'いいえ、知りません。'
      }
    ],
    dialogue: {
      titleVi: 'Hỏi thăm gia đình anh/chị (ご家族は？)',
      contextVi: 'Cô Kimura hỏi anh Miller về gia đình và công việc ở Mỹ.',
      lines: [
        {
          speaker: '木村',
          ja: 'ミラーさんはご結婚なさっていますか（結婚していますか）。',
          vi: 'Anh Miller đã kết hôn chưa?'
        },
        {
          speaker: 'ミラー',
          ja: 'いいえ、独身です。両親はニューヨークに住んでいます。',
          vi: 'Chưa, tôi độc thân. Bố mẹ tôi sống ở New York.'
        }
      ]
    },
    cultureTopicTitle: 'Nghề nghiệp & từ vựng gia đình mở rộng',
    cultureItems: [
      {
        termJa: '市役所（しやくしょ）・銀行・高校',
        reading: 'しやくしょ',
        meaningVi: 'Ủy ban thành phố, ngân hàng, trường cấp 3'
      }
    ],
    coreKanjiChars: ['置', '作', '知', '住', '服', '製', '品', '市', '役', '思']
  })
];
