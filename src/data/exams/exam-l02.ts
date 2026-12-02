import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L02 = [
  ...buildLessonExamPair(
    2,
    'Chỉ thị đại từ đồ vật (これ・この)',
    [
      ch(
        'e2-1-1',
        'Phần A',
        '（　） は わたしの かぎです。',
        ['これ', 'この', 'ここ', 'どの'],
        0,
        'Đứng trước は phải dùng これ.'
      ),
      ch(
        'e2-1-2',
        'Phần A',
        '（　） 本は だれの 本ですか。',
        ['これ', 'この', 'それ', 'あれ'],
        1,
        'Trước danh từ 本 phải dùng この/その/あの.',
        'kore-kono'
      ),
      fl('e2-1-3', 'Phần A', 'あれは わたし（　） かさです。', ['の'], 'Sở hữu dùng の.'),
      ch(
        'e2-1-4',
        'Phần A',
        'それは ボールペンですか、シャープペンシルですか。―（　）。',
        ['はい、そうです', 'いいえ、ちがいます', 'ボールペンです', 'そうですか'],
        2,
        'Câu hỏi lựa chọn trả lời thẳng phương án.'
      ),
      fl(
        'e2-1-5',
        'Phần A',
        'これは 何（　） ざっしですか。―コンピューターの ざっしです。',
        ['の'],
        'Hỏi tạp chí về chủ đề gì dùng 何の.'
      ),
      ch(
        'e2-1-6',
        'Phần B',
        'あの人は だれですか。―ミラーさんの （　） です。',
        ['ことば', 'ともだち', 'てちょう', 'つくえ'],
        1,
        'Bạn của Miller là ともだち.'
      ),
      ch(
        'e2-1-7',
        'Phần B',
        'A: それは ミラーさんの 辞書ですか。 B: いいえ、（　）。',
        ['ちがいます', 'そうです', 'わたしの', 'なんですか'],
        0,
        'Phủ định nhẹ nhàng dùng いいえ、ちがいます.'
      ),
      ch(
        'e2-1-8',
        'Phần B',
        'これは 英語の本ですか。―はい、（　）。',
        ['英語です', 'そうです', 'なんですか', 'ちがいます'],
        1,
        'Khẳng định đúng như câu hỏi dùng そうです.'
      ),
      fl(
        'e2-1-9',
        'Phần B',
        'Dịch: Quyển sách này không phải của tôi.',
        ['このほんはわたしのじゃありません', 'この本は私のじゃありません'],
        'この本は わたしの じゃありません.',
        'Gõ tiếng Nhật'
      ),
      ch(
        'e2-1-10',
        'Phần B',
        'Khi tặng quà hàng xóm mới, người Nhật hay nói:',
        ['お元気ですか', 'ほんの 気持ちです', 'すみませんが', '失礼します'],
        1,
        'ほんの 気持ちです = chút lòng thành.'
      )
    ],
    [
      kj('e2-2-1', 'Phần A', '本', ['ほん'], ['sách'], '本 = ほん (sách).'),
      kj('e2-2-2', 'Phần A', '辞書', ['じしょ'], ['từ điển'], '辞書 = じしょ.'),
      kj('e2-2-3', 'Phần A', '新聞', ['しんぶん'], ['báo'], '新聞 = しんぶん.'),
      kj('e2-2-4', 'Phần A', '時計', ['とけい'], ['đồng hồ'], '時計 = とけい.'),
      kj('e2-2-5', 'Phần A', '手帳', ['てちょう'], ['sổ tay'], '手帳 = てちょう.'),
      ch(
        'e2-2-6',
        'Phần B',
        'シャープペンシル có nghĩa là gì?',
        ['bút bi', 'bút chì kim', 'cục tẩy', 'vở ghi'],
        1,
        'Mechanical pencil = bút chì kim.'
      ),
      ch(
        'e2-2-7',
        'Phần B',
        '名刺 (めいし) là vật gì?',
        ['danh thiếp', 'bưu thiếp', 'chìa khóa', 'cặp sách'],
        0,
        'めいし = danh thiếp.'
      ),
      ch(
        'e2-2-8',
        'Phần B',
        'Từ nào viết đúng câu "Cặp của anh Sato"?',
        [
          'さとうさん かばん',
          'さとうさんの かばん',
          'さとうさんは かばん',
          'この さとうさんの かばん'
        ],
        1,
        'Nối sở hữu 2 danh từ dùng の.'
      ),
      ch(
        'e2-2-9',
        'Phần B',
        'お土産 (おみやげ) nghĩa là gì?',
        ['quà lưu niệm/quà biếu', 'tạp chí', 'máy ảnh', 'ô dù'],
        0,
        'おみやげ = quà mang đi biếu.'
      ),
      fl(
        'e2-2-10',
        'Phần B',
        'Gõ nghĩa tiếng Nhật của "cái ô (dù)":',
        ['かさ', '傘'],
        'かさ = cái ô.',
        'Gõ Hiragana/Kanji'
      )
    ]
  )
];
