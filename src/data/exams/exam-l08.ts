import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L08 = [
  ...buildLessonExamPair(
    8,
    'Tính từ い và Tính từ な',
    [
      ch(
        'e8-1-1',
        'Phần A',
        'この 桜は とても （　）。',
        ['きれいです', 'きれいいです', 'きれいなです', 'きれくないです'],
        0,
        'きれい là tính từ đuôi な nên trước です bỏ な.',
        'kirei-trap'
      ),
      fl(
        'e8-1-2',
        'Phần A',
        'この 部屋は あまり 大きく （　）。',
        ['ないです', 'ありません'],
        'Phủ định tính từ い: bỏ い + くないです (hoặc くありません).'
      ),
      fl(
        'e8-1-3',
        'Phần A',
        'この 町は あまり にぎやか （　）。',
        ['じゃありません', 'ではありません'],
        'Tính từ な phủ định dùng じゃありません.'
      ),
      ch(
        'e8-1-4',
        'Phần A',
        '富士山は （　） 山です。',
        ['たかい', 'たかな', 'たかいの', 'たかく'],
        0,
        'Tính từ い đứng trực tiếp trước danh từ.'
      ),
      ch(
        'e8-1-5',
        'Phần A',
        '京都は （　） 町です。',
        ['しずか', 'しずかな', 'しずかの', 'しずかい'],
        1,
        'Tính từ な giữ な trước danh từ.'
      ),
      ch(
        'e8-1-6',
        'Phần B',
        'Phủ định của いい (tốt) là:',
        ['いくないです', 'よくないです', 'いいじゃありません', 'よないです'],
        1,
        'いい chia từ gốc よい -> よくないです.',
        'ii-yoi'
      ),
      ch(
        'e8-1-7',
        'Phần B',
        'Hỏi về tính chất/đặc điểm của một thành phố: 奈良は （　） 町ですか。',
        ['どう', 'どんな', 'どれ', 'どこ'],
        1,
        'Trước danh từ dùng どんな.'
      ),
      ch(
        'e8-1-8',
        'Phần B',
        'A: 日本の 食べ物は おいしいですが、ちょっと （　） です。(đắt)',
        ['やすい', 'たかい', 'おもしろい', 'つめたい'],
        1,
        'Nhưng (が) nối ý trái chiều: ngon nhưng hơi đắt.'
      ),
      ch(
        'e8-1-9',
        'Phần B',
        'Trong câu khẳng định, あまり có dùng được không?',
        ['Được', 'Không, あまり đi với phủ định', 'Chỉ dùng với danh từ', 'Chỉ dùng trong câu hỏi'],
        1,
        'あまり luôn đi với phủ định (không ~ lắm).'
      ),
      fl(
        'e8-1-10',
        'Phần B',
        'Chia phủ định của きれい:',
        ['きれいじゃありません', 'きれいではありません'],
        'きれい là tính từ な!',
        'kirei-trap'
      )
    ],
    [
      kj('e8-2-1', 'Phần A', '有名', ['ゆうめい'], ['nổi tiếng'], '有名 = ゆうめい (tính từ な).'),
      kj(
        'e8-2-2',
        'Phần A',
        '親切',
        ['しんせつ'],
        ['tốt bụng', 'thân thiện'],
        '親切 = しんせつ (tính từ な).'
      ),
      kj('e8-2-3', 'Phần A', '便利', ['べんり'], ['tiện lợi'], '便利 = べんり (tính từ な).'),
      kj('e8-2-4', 'Phần A', '生活', ['せいかつ'], ['cuộc sống', 'sinh hoạt'], '生活 = せいかつ.'),
      kj('e8-2-5', 'Phần A', '忙しい', ['いそがしい'], ['bận rộn'], '忙しい = いそがしい.'),
      ch(
        'e8-2-6',
        'Phần B',
        'Nhóm nào sau đây TOÀN BỘ là tính từ đuôi な?',
        [
          'きれい・ゆうめい・きらい',
          'おいしい・おおきい・ちいさい',
          'たのしい・きれい・あつい',
          'さむい・ひま・しずか'
        ],
        0,
        'Cả 3 từ kết thúc bằng い nhưng đều là tính từ な!'
      ),
      ch(
        'e8-2-7',
        'Phần B',
        'Đối nghĩa của 優しい (hiền lành/dễ) hoặc 難しい (khó) là:',
        ['やさしい ⇄ むずかしい', 'あつい ⇄ たかい', 'ひくい ⇄ ひろい', 'おもしろい ⇄ にぎやか'],
        0,
        'やさしい (dễ) ⇄ むずかしい (khó).'
      ),
      ch(
        'e8-2-8',
        'Phần B',
        'そろそろ 失礼します nghĩa là gì?',
        [
          'Chào buổi sáng',
          'Chắc tôi xin phép về bây giờ',
          'Mời thêm một ly nhé',
          'Không, tôi đủ rồi'
        ],
        1,
        'Câu xin phép ra về khi đến chơi.'
      ),
      ch(
        'e8-2-9',
        'Phần B',
        'かっこいい nghĩa là:',
        ['ngầu, đẹp trai', 'ngon miệng', 'khó tính', 'yên tĩnh'],
        0,
        'かっこいい = đẹp trai, phong cách.'
      ),
      fl(
        'e8-2-10',
        'Phần B',
        'Gõ nghĩa tiếng Nhật của "không lạnh (thời tiết)" từ さむい:',
        ['さむくない', 'さむくないです', '寒くない'],
        'さむい -> さむくない.',
        'Gõ Hiragana'
      )
    ]
  )
];
