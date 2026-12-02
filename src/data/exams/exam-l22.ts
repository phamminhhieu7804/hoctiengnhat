import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L22 = [
  ...buildLessonExamPair(
    22,
    'Mệnh đề định ngữ bổ nghĩa Danh từ',
    [
      fl(
        'e22-1-1',
        'Phần A',
        'これは わたし（　） 作った ケーキです。',
        ['が'],
        'Chủ ngữ trong mệnh đề định ngữ chuyển は -> が!',
        'relative-ga'
      ),
      ch(
        'e22-1-2',
        'Phần A',
        'あそこに いる （　） は ミラーさんです。',
        ['人', '人の', '人が', '人を'],
        0,
        'Động từ thể thông thường nối trực tiếp danh từ, không chen の.'
      ),
      ch(
        'e22-1-3',
        'Phần A',
        'メガネを （　） いる 人が 佐藤さんです。',
        ['きて', 'はいて', 'かぶって', 'かけて'],
        3,
        'Đeo kính dùng かけます!',
        'wear-verbs'
      ),
      ch(
        'e22-1-4',
        'Phần A',
        '靴を （　） 人は ワンさんです。',
        ['きて いる', 'はいて いる', 'かぶって いる', 'かけて いる'],
        1,
        'Đi giày/quần/váy (thân dưới) dùng はきます.',
        'wear-verbs'
      ),
      ch(
        'e22-1-5',
        'Phần A',
        'わたしは 朝ごはんを （　） 時間が ありません。',
        ['たべて', 'たべた', 'たべる', 'たべます'],
        2,
        'V(từ điển) + 時間 = thời gian để làm V.'
      ),
      ch(
        'e22-1-6',
        'Phần B',
        'Đội mũ dùng động từ nào?',
        ['きます', 'はきます', 'かぶります', 'かけます'],
        2,
        'Đội lên đầu = かぶります.',
        'wear-verbs'
      ),
      ch(
        'e22-1-7',
        'Phần B',
        'Chọn bản dịch đúng của: "Ngôi nhà tôi đã sống hồi nhỏ":',
        [
          'わたしが 小さい とき 住んでいた 家',
          'わたしは 小さい とき 住んでいた 家の',
          'わたしが 小さい とき 住みます 家',
          'わたしの 小さい とき 住んでいる 家'
        ],
        0,
        'Dùng が và thể thông thường 住んでいた + 家.'
      ),
      ch(
        'e22-1-8',
        'Phần B',
        'Đâu là danh từ chỉ "cuộc hẹn với bạn" đi sau Vる?',
        ['やくそく', 'じかん', 'ようじ', 'Cả 3 từ đều ghép được sau Vる'],
        3,
        '友達と 会う 約束 / 時間 / 用事 đều đúng.'
      ),
      ch(
        'e22-1-9',
        'Phần B',
        '着物 (áo Kimono) và コート (áo khoác) dùng động từ mặc nào?',
        ['きます', 'はきます', 'かぶります', 'します'],
        0,
        'Thân trên dùng 着ます.'
      ),
      fl(
        'e22-1-10',
        'Phần B',
        'Dịch: Người đang mặc áo sơ mi trắng là anh Yamada.',
        ['しろいしゃつをきているひとはやまださんです', '白いシャツを着ている人は山田さんです'],
        '白いシャツを 着ている 人は 山田さんです.',
        'Gõ tiếng Nhật'
      )
    ],
    [
      kj('e22-2-1', 'Phần A', '眼鏡', ['めがね'], ['kính mắt', 'mắt kính'], '眼鏡 = めがね.'),
      kj('e22-2-2', 'Phần A', '帽子', ['ぼうし'], ['mũ', 'nón'], '帽子 = ぼうし.'),
      kj('e22-2-3', 'Phần A', 'お弁当', ['おべんとう'], ['cơm hộp'], 'お弁当 = おべんとう.'),
      kj('e22-2-4', 'Phần A', '家賃', ['やちん'], ['tiền thuê nhà'], '家賃 = やちん.'),
      kj('e22-2-5', 'Phần A', '和室', ['わしつ'], ['phòng kiểu nhật'], '和室 = わしつ.'),
      ch(
        'e22-2-6',
        'Phần B',
        '押入れ (おしいれ) là gì trong nhà Nhật?',
        ['Tủ âm tường cất đệm Futon', 'Bồn tắm', 'Ban công', 'Cửa sổ'],
        0,
        'Tủ âm tường kiểu Nhật.'
      ),
      ch(
        'e22-2-7',
        'Phần B',
        'おめでとう ございます dùng khi nào?',
        ['Chúc mừng thành công / sinh nhật / đám cưới', 'Cảm ơn', 'Tạm biệt', 'Xin lỗi'],
        0,
        'Lời chúc mừng.'
      ),
      ch(
        'e22-2-8',
        'Phần B',
        'Từ nào nghĩa là "thuận tiện, tiện lợi (phương tiện đi lại)"?',
        ['つごうがいい', 'ふべん', 'しずか', 'ひろい'],
        0,
        '都合がいい = thuận tiện.'
      ),
      ch(
        'e22-2-9',
        'Phần B',
        'Sinh em bé dùng cụm động từ nào?',
        ['こどもが うまれます', 'こどもが でます', 'こどもが なります', 'こどもが はいります'],
        0,
        '生まれます = được sinh ra.'
      ),
      fl(
        'e22-2-10',
        'Phần B',
        'Gõ từ "Tủ lạnh" hoặc "Đệm futon" bằng Hiragana (Đệm):',
        ['ふとん', '布団'],
        'ふとん = đệm kiểu Nhật.',
        'Gõ Hiragana'
      )
    ]
  )
];
