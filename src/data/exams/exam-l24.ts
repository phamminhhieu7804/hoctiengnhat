import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L24 = [
  ...buildLessonExamPair(
    24,
    'Cho nhận nâng cao (くれます & Vて あげる/もらう/くれる)',
    [
      ch(
        'e24-1-1',
        'Phần A',
        '佐藤さんは わたしに プレゼントを （　）。',
        ['あげました', 'くれました', 'もらいました', 'やりました'],
        1,
        'Người khác tặng cho bản thân mình dùng くれます!',
        'kuremasu-vs-agemasu'
      ),
      ch(
        'e24-1-2',
        'Phần A',
        'わたしは 山田さん（　） 自転車を 直して もらいました。',
        ['に', 'が', 'を', 'へ'],
        0,
        'Người thực hiện hành động giúp mình đi với trợ từ に trong câu ～てもらいます.'
      ),
      ch(
        'e24-1-3',
        'Phần A',
        '友達が 引っ越しを （　） くれました。',
        ['てつだって', 'てつだいに', 'てつだう', 'てつだった'],
        0,
        'Vて + くれます.'
      ),
      ch(
        'e24-1-4',
        'Phần A',
        'わたしは 妹に 日本語を （　） あげました。',
        ['おしえて', 'ならって', 'おぼえて', 'おしえた'],
        0,
        'Dạy cho em gái -> 教えて あげました.'
      ),
      ch(
        'e24-1-5',
        'Phần A',
        'Không nên dùng câu nào khi nói trực tiếp với cấp trên (giám đốc)?',
        [
          '社長、お茶を いれて あげましょうか。',
          '社長、お茶を いれましょうか。',
          '社長が お茶を くださいました。',
          '社長に 本を いただきました。'
        ],
        0,
        'Tránh dùng ～てあげましょうか với người trên vì sắc thái ban ơn.',
        'te-agemasu-politeness'
      ),
      ch(
        'e24-1-6',
        'Phần B',
        'Đâu là câu ĐÚNG nghĩa "Anh Miller dẫn tôi đi thăm Kyoto"?',
        [
          'ミラーさんは わたしを 京都へ 連れて 行って くれました。',
          'ミラーさんは わたしを 京都へ 連れて 行って あげました。',
          'わたしは ミラーさんに 京都へ 連れて 行って くれました。',
          'ミラーさんは わたしに 京都へ 連れて 行って もらいました。'
        ],
        0,
        'Người khác làm cho mình dùng ミラーさんは わたしを ... てくれました.'
      ),
      ch(
        'e24-1-7',
        'Phần B',
        '母は わたしに セーターを （　） くれました。',
        ['おくって', 'あんで', 'つくって', 'Cả 1, 2, 3 đều có thể'],
        0,
        'Ở Minna Bài 24 hay gặp 送ってくれました (gửi cho).'
      ),
      ch(
        'e24-1-8',
        'Phần B',
        'Chủ ngữ trong câu 「わたしは 鈴木さんに 駅まで 送ってもらいました」 là ai?',
        ['鈴木さん', 'わたし', 'Cả hai', 'Không có chủ ngữ'],
        1,
        'Với もらいます, người NHẬN (わたし) là chủ ngữ trước は.'
      ),
      ch(
        'e24-1-9',
        'Phần B',
        'Khác biệt giữa 連れて来ます và 連れて行きます là gì?',
        [
          'Đưa đến nơi người nói đang ở vs Dẫn đi chỗ khác',
          'Giống nhau',
          'Dùng cho đồ vật vs Con người',
          'Hiện tại vs Quá khứ'
        ],
        0,
        '連れて来ます (dẫn tới đây) / 連れて行きます (dẫn đi).'
      ),
      fl(
        'e24-1-10',
        'Phần B',
        'Dịch: Tôi đã được anh Santos giới thiệu bạn.',
        [
          'わたしはさんとすさんにともだちをしょうかいしてもらいました',
          '私はサントスさんに友達を紹介してもらいました'
        ],
        'Vて もらいました.',
        'Gõ tiếng Nhật'
      )
    ],
    [
      kj(
        'e24-2-1',
        'Phần A',
        '紹介します',
        ['しょうかいします'],
        ['giới thiệu'],
        '紹介します = しょうかいします.'
      ),
      kj(
        'e24-2-2',
        'Phần A',
        '案内します',
        ['あんないします'],
        ['hướng dẫn', 'dẫn đi tham quan'],
        '案内します = あんないします.'
      ),
      kj(
        'e24-2-3',
        'Phần A',
        '説明します',
        ['せつめいします'],
        ['giải thích'],
        '説明します = せつめいします.'
      ),
      kj('e24-2-4', 'Phần A', '準備', ['じゅんび'], ['chuẩn bị'], '準備 = じゅんび.'),
      kj('e24-2-5', 'Phần A', 'お菓子', ['おかし'], ['bánh kẹo'], 'お菓子 = おかし.'),
      ch(
        'e24-2-6',
        'Phần B',
        '引っ越し (ひっこし) nghĩa là:',
        ['chuyển nhà', 'dọn phòng', 'du lịch', 'kết hôn'],
        0,
        '引っ越し = chuyển nhà.'
      ),
      ch(
        'e24-2-7',
        'Phần B',
        '直します (なおします) dùng khi:',
        ['sửa đồ hỏng / sửa bài viết', 'giải thích', 'chuẩn bị', 'tiễn khách'],
        0,
        '直します = sửa chữa.'
      ),
      ch(
        'e24-2-8',
        'Phần B',
        'おじいちゃん và おばあちゃん là:',
        ['ông và bà', 'bác trai và bác gái', 'bố và mẹ', 'anh và chị'],
        0,
        'Ông bà.'
      ),
      ch(
        'e24-2-9',
        'Phần B',
        '送ります (おくります) ngoài nghĩa "gửi thư" còn có nghĩa:',
        ['tiễn / đưa ai về tận nơi', 'chụp ảnh', 'nấu ăn', 'bảo vệ'],
        0,
        '駅まで 送ります = tiễn ra tận ga.'
      ),
      fl(
        'e24-2-10',
        'Phần B',
        'Gõ "Mẹ tôi gửi cho tôi" (母が わたしに 送って ...):',
        ['くれました'],
        'Mẹ làm cho bản thân -> くれました.',
        'Gõ Hiragana'
      )
    ]
  )
];
