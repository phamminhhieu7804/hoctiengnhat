import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L15 = [
  ...buildLessonExamPair(
    15,
    'Xin phép & Cấm đoán / Trạng thái',
    [
      fl(
        'e15-1-1',
        'Phần A',
        'ここで タバコを 吸っても （　） ですか。',
        ['いい'],
        'Vても いいですか = xin phép làm gì.'
      ),
      fl(
        'e15-1-2',
        'Phần A',
        'ここに 車を とめては （　）。',
        ['いけません'],
        'Vては いけません = cấm làm gì.'
      ),
      ch(
        'e15-1-3',
        'Phần A',
        'ミラーさんの 電話番号を 知っていますか。―いいえ、（　）。',
        ['知っていません', '知りません', '知ります', '知っています'],
        1,
        'Phủ định của 知っています bắt buộc là 知りません.',
        'shiru-trap'
      ),
      ch(
        'e15-1-4',
        'Phần A',
        'わたしは 今 家族と 東京に （　）。',
        ['すみます', 'すんでいます', 'すみました', 'すまないでください'],
        1,
        'Nơi đang sinh sống hiện tại dùng Vています.'
      ),
      ch(
        'e15-1-5',
        'Phần A',
        'カリナさんは もう （　） いますか。―いいえ、まだ 独身です。',
        ['けっこんして', 'しって', 'もって', 'うって'],
        0,
        'Trạng thái đã kết hôn: 結婚しています.'
      ),
      ch(
        'e15-1-6',
        'Phần B',
        'Hỏi xin phép lấy quyển catalogue này:',
        [
          'この カタログを もらっても いいですか。',
          'この カタログを もらっては いけません。',
          'この カタログを ください。',
          'Cả 1 và 3 hợp ngữ cảnh'
        ],
        0,
        'Cả xin phép nhận bằng もらっても いいですか rất chuẩn.'
      ),
      ch(
        'e15-1-7',
        'Phần B',
        'Biển báo cấm chụp ảnh nghĩa là:',
        [
          'しゃしんを とっても いいです',
          'しゃしんを とっては いけません',
          'しゃしんを とってください',
          'しゃしんを とっています'
        ],
        1,
        'Cấm = ～ては いけません.'
      ),
      ch(
        'e15-1-8',
        'Phần B',
        'Sản phẩm đang được bày bán tại siêu thị dùng:',
        ['うって います', 'つくって います', 'おいて あります', 'しって います'],
        0,
        '売っています = đang có bán.'
      ),
      ch(
        'e15-1-9',
        'Phần B',
        'Tôi đang mang theo từ điển:',
        [
          'じしょを もって います',
          'じしょを すんで います',
          'じしょを しって います',
          'じしょを きて います'
        ],
        0,
        '持っています = mang theo / sở hữu.'
      ),
      fl(
        'e15-1-10',
        'Phần B',
        'Dịch: Tôi không biết số điện thoại đó.',
        ['そのでんわばんごうをしりません', 'その電話番号を知りません'],
        '知りません (không dùng 知っていません).',
        'shiru-trap'
      )
    ],
    [
      kj(
        'e15-2-1',
        'Phần A',
        '市役所',
        ['しやくしょ'],
        ['ủy ban thành phố', 'tòa thị chính'],
        '市役所 = しやくしょ.'
      ),
      kj('e15-2-2', 'Phần A', '資料', ['しりょう'], ['tài liệu', 'tư liệu'], '資料 = しりょう.'),
      kj(
        'e15-2-3',
        'Phần A',
        '時刻表',
        ['じこくひょう'],
        ['bảng giờ tàu', 'lịch trình'],
        '時刻表 = じこくひょう.'
      ),
      kj('e15-2-4', 'Phần A', '独身', ['どくしん'], ['độc thân'], '独身 = どくしん.'),
      kj('e15-2-5', 'Phần A', '経済', ['けいざい'], ['kinh tế'], '経済 = けいざい.'),
      ch(
        'e15-2-6',
        'Phần B',
        '歯医者 (はいしゃ) nghĩa là:',
        ['bác sĩ nha khoa', 'bác sĩ mắt', 'y tá', 'dược sĩ'],
        0,
        '歯(răng) + 医者 = nha sĩ.'
      ),
      ch(
        'e15-2-7',
        'Phần B',
        'ソフト (ở Bài 15) chỉ:',
        ['phần mềm máy tính', 'ghế sofa', 'nước ngọt', 'áo mềm'],
        0,
        'Software = phần mềm.'
      ),
      ch(
        'e15-2-8',
        'Phần B',
        '思います có nghĩa là:',
        ['biết', 'nhớ', 'suy nghĩ', 'đặt để'],
        2,
        '思います = nghĩ.'
      ),
      ch(
        'e15-2-9',
        'Phần B',
        '高校 (こうこう) là bậc học nào?',
        ['Tiểu học', 'THCS', 'THPT (Cấp 3)', 'Đại học'],
        2,
        'こうこう = trường cấp 3.'
      ),
      fl(
        'e15-2-10',
        'Phần B',
        'Gõ thể て của 置きます (đặt, để):',
        ['おいて', '置いて'],
        '置きます -> 置いて.',
        'Gõ Hiragana/Kanji'
      )
    ]
  )
];
