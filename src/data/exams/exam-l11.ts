import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L11 = [
  ...buildLessonExamPair(
    11,
    'Lượng từ, cách đếm & Bao lâu',
    [
      ch(
        'e11-1-1',
        'Phần A',
        'みかんを （　） 買いました。',
        ['よっつを', 'よっつ', 'よんつ', 'しつ'],
        1,
        '4 quả = よっつ và KHÔNG thêm を sau lượng từ.',
        'counter-position'
      ),
      fl(
        'e11-1-2',
        'Phần A',
        '教室に 外国人の 学生が ４（　） います。',
        ['にん', '人'],
        '4 người đọc là よにん.',
        '4-người'
      ),
      fl(
        'e11-1-3',
        'Phần A',
        '１か月（　） ２回 映画を 見ます。',
        ['に'],
        'Tần suất trong khoảng thời gian dùng に.'
      ),
      ch(
        'e11-1-4',
        'Phần A',
        '大阪から 東京まで 新幹線で ２時間半 （　）。',
        ['かかります', 'います', 'あります', 'かいます'],
        0,
        'Mất thời gian/tiền bạc dùng かかります.'
      ),
      ch(
        'e11-1-5',
        'Phần A',
        'Để đếm tờ giấy, con tem, áo sơ mi mỏng dùng đơn vị:',
        ['だい', 'まい', 'さつ', 'ほん'],
        1,
        '～枚 (まい) dùng cho vật phẳng mỏng.'
      ),
      ch(
        'e11-1-6',
        'Phần B',
        'Đọc 1 người và 2 người:',
        ['いちにん・ににん', 'ひとり・ふたり', 'ひとつ・ふたつ', 'いっぴき・にひき'],
        1,
        '1 người = ひとり, 2 người = ふたり.',
        'counter-people'
      ),
      ch(
        'e11-1-7',
        'Phần B',
        'Hỏi số lượng vật nhỏ (như quả táo, cái kẹo) dùng:',
        ['いくつ', 'なんまい', 'なんにん', 'いくら'],
        0,
        'いくつ = bao nhiêu cái / bao nhiêu tuổi.'
      ),
      ch(
        'e11-1-8',
        'Phần B',
        'Đếm 1 tháng (khoảng thời gian) đọc là:',
        ['いちがつ', 'いっかげつ', 'ひとつき', 'いっしゅうかん'],
        1,
        '１か月 = いっかげつ.'
      ),
      ch(
        'e11-1-9',
        'Phần B',
        'Hỏi "Mất khoảng bao lâu?" là:',
        ['どのくらい', 'いくつ', 'いつ', 'なんかい'],
        0,
        'どのくらい かかりますか.'
      ),
      fl(
        'e11-1-10',
        'Phần B',
        'Đọc 9 cái theo cách đếm thuần Nhật:',
        ['ここのつ'],
        '9つ = ここのつ.',
        'Gõ Hiragana'
      )
    ],
    [
      kj('e11-2-1', 'Phần A', '切手', ['きって'], ['tem', 'con tem'], '切手 = きって.'),
      kj('e11-2-2', 'Phần A', '封筒', ['ふうとう'], ['phong bì'], '封筒 = ふうとう.'),
      kj('e11-2-3', 'Phần A', '兄弟', ['きょうだい'], ['anh chị em'], '兄弟 = きょうだい.'),
      kj('e11-2-4', 'Phần A', '全部', ['ぜんぶ'], ['tất cả', 'toàn bộ'], '全部 = ぜんぶ.'),
      kj(
        'e11-2-5',
        'Phần A',
        '航空便',
        ['こうくうびん'],
        ['đường hàng không'],
        '航空便 = こうくうびん.'
      ),
      ch(
        'e11-2-6',
        'Phần B',
        '船便 (ふなびん) nghĩa là:',
        ['gửi bằng tàu thủy', 'gửi chuyển phát nhanh', 'bưu thiếp', 'bưu phẩm'],
        0,
        'ふなびん = đường biển/tàu thủy.'
      ),
      ch(
        'e11-2-7',
        'Phần B',
        'Chỉ có mình tôi (chỉ + lượng từ):',
        ['わたしだけ', 'わたしばかり', 'わたしも', 'わたししか'],
        0,
        '～だけ = chỉ có.'
      ),
      ch(
        'e11-2-8',
        'Phần B',
        'Đếm xe đạp, ô tô, TV, máy tính dùng:',
        ['〜まい', '〜だい', '〜にん', '〜かい'],
        1,
        '～台 (だい) đếm máy móc, xe cộ.'
      ),
      ch(
        'e11-2-9',
        'Phần B',
        '10 cái thuần Nhật là:',
        ['じゅう', 'とお', 'じゅっつ', 'やっつ'],
        1,
        '10 = とお.'
      ),
      fl(
        'e11-2-10',
        'Phần B',
        'Đọc 1 tuần bằng Hiragana:',
        ['いっしゅうかん'],
        '1週間 = いっしゅうかん.',
        'Gõ Hiragana'
      )
    ]
  )
];
