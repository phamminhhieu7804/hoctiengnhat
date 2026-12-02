import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L21 = [
  ...buildLessonExamPair(
    21,
    'Trích dẫn & Quan điểm (と思います・と言いました)',
    [
      ch(
        'e21-1-1',
        'Phần A',
        'わたしは 日本語は （　） と 思います。',
        ['べんり', 'べんりだ', 'べんりな', 'べんりで'],
        1,
        'Danh từ/A-な trước と 思います BẮT BUỘC có だ!',
        'to-da'
      ),
      ch(
        'e21-1-2',
        'Phần A',
        'あしたは 雨が （　） でしょう？',
        ['ふる', 'ふり', 'ふっただ', 'ふらないだ'],
        0,
        'Trước でしょう？ là thể thông thường (A-な/N bỏ だ).'
      ),
      ch(
        'e21-1-3',
        'Phần A',
        'Nhật Bản có nhiều người tốt -> ミラーさんは 日本は （　） と 言いました。',
        ['人が 多いだ', '人が 多い', '人が 多かっただ', '人が 多く'],
        1,
        'Tính từ い không thêm だ trước と.'
      ),
      ch(
        'e21-1-4',
        'Phần A',
        'Dự đoán phủ định "Tôi nghĩ anh ấy không đến đâu":',
        ['来ないと 思います', '来ると 思いません', '来なかったと 思います', '来ますと 思いません'],
        0,
        'Phủ định đặt ở mệnh đề bên trong trước と.'
      ),
      fl(
        'e21-1-5',
        'Phần A',
        '会議（　） わたしの 意見を 言いました。',
        ['で'],
        'Tại cuộc họp (sự kiện/hành động) dùng で.'
      ),
      ch(
        'e21-1-6',
        'Phần B',
        'Câu nào SAI quy tắc?',
        [
          'あしたは 休みだと 思います。',
          'あしたは 休みだでしょう？',
          '彼は「おやすみ」と言いました。',
          'とても おもしろいと 思います。'
        ],
        1,
        'Trước でしょう？ phải bỏ だ -> 休みでしょう？.',
        'deshou-da'
      ),
      ch(
        'e21-1-7',
        'Phần B',
        'Trích dẫn nguyên văn câu nói dùng dấu nào trong tiếng Nhật?',
        ['"..."', '「...」', '(...)', '【...】'],
        1,
        'Dấu ngoặc móc 「」.'
      ),
      ch(
        'e21-1-8',
        'Phần B',
        '「日本の 物価は 高いですね」 ―「ええ、（　） 思います。」',
        ['そうと', 'そう', 'こう', 'どう'],
        1,
        'わたしも そう 思います (không có と sau そう).',
        'sou-omou'
      ),
      ch(
        'e21-1-9',
        'Phần B',
        'Công ty đối tác chiến thắng trong trận đấu là:',
        ['勝ちました', '負けました', '役に立ちました', '動きました'],
        0,
        '勝ちます = thắng.'
      ),
      fl(
        'e21-1-10',
        'Phần B',
        'Hoàn thành: わたしは 日本の生活は 楽しい （　） 思います。',
        ['と'],
        'Mệnh đề + と 思います.',
        'Điền 1 trợ từ'
      )
    ],
    [
      kj('e21-2-1', 'Phần A', '意見', ['いけん'], ['ý kiến'], '意見 = いけん.'),
      kj('e21-2-2', 'Phần A', '交通', ['こうつう'], ['giao thông'], '交通 = こうつう.'),
      kj(
        'e21-2-3',
        'Phần A',
        '役に立つ',
        ['やくにたつ'],
        ['có ích', 'hữu ích'],
        '役に立つ = やくにたつ.'
      ),
      kj('e21-2-4', 'Phần A', '首相', ['しゅしょう'], ['thủ tướng'], '首相 = しゅしょう.'),
      kj('e21-2-5', 'Phần A', '最近', ['さいきん'], ['gần đây'], '最近 = さいきん.'),
      ch(
        'e21-2-6',
        'Phần B',
        '物価 (ぶっか) nghĩa là:',
        ['giá cả hàng hóa/vật giá', 'lịch sử', 'văn hóa', 'dân số'],
        0,
        '物価 = vật giá.'
      ),
      ch(
        'e21-2-7',
        'Phần B',
        '無駄 (むだ) nghĩa là:',
        ['lãng phí, vô ích', 'tiện lợi', 'cần thiết', 'rẻ tiền'],
        0,
        'むだ (tính từ な) = lãng phí.'
      ),
      ch(
        'e21-2-8',
        'Phần B',
        'Từ nào nghĩa là "giấc mơ"?',
        ['ゆめ', 'くも', 'かみ', 'きもち'],
        0,
        '夢 (ゆめ) = giấc mơ.'
      ),
      ch(
        'e21-2-9',
        'Phần B',
        'お先に 失礼します nói khi nào?',
        [
          'Khi về trước đồng nghiệp ở công ty',
          'Khi mới vào phòng',
          'Khi xin lỗi',
          'Khi bắt đầu ăn'
        ],
        0,
        'Tôi xin phép về trước đây.'
      ),
      fl(
        'e21-2-10',
        'Phần B',
        'Gõ "Chắc chắn là thế rồi" (Thể thông thường của そうでしょう):',
        ['そうだろう', 'そうだと思う'],
        'そうでしょう -> そうだろう.',
        'Gõ Hiragana'
      )
    ]
  )
];
