import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L07 = [
  ...buildLessonExamPair(
    7,
    'Công cụ, cho nhận & もう～ました',
    [
      fl(
        'e7-1-1',
        'Phần A',
        'はし（　） ごはんを 食べます。',
        ['で'],
        'Công cụ thực hiện hành động dùng で.'
      ),
      fl(
        'e7-1-2',
        'Phần A',
        '「ありがとう」は ベトナム語（　） 何ですか。',
        ['で'],
        'Ngôn ngữ dùng で.'
      ),
      ch(
        'e7-1-3',
        'Phần A',
        'わたしは 木村さん（　） 花を あげました。',
        ['に', 'から', 'を', 'で'],
        0,
        'Tặng cho ai dùng trợ từ に.'
      ),
      ch(
        'e7-1-4',
        'Phần A',
        'Câu nào ĐÚNG về ngữ pháp tiếng Nhật?',
        [
          'ミラーさんは わたしに 本を あげました。',
          'わたしは ミラーさんに 本を もらいました。',
          'わたしは 父に 花を もらって あげました。',
          '母は わたしを ペンを くれました。'
        ],
        1,
        'Người khác cho mình dùng わたしは ~ に もらいました (N5 Bài 7).',
        'bẫy-agemasu'
      ),
      fl(
        'e7-1-5',
        'Phần A',
        'もう 昼ごはんを 食べましたか。―いいえ、（　） です。',
        ['まだ'],
        'Chưa xong dùng いいえ、まだです.'
      ),
      ch(
        'e7-1-6',
        'Phần B',
        'Khi gọi tên bố của bạn mình một cách lịch sự dùng:',
        ['ちち', 'おとうさん', 'はは', 'しゅじん'],
        1,
        'Bố người khác = お父さん.',
        'xưng-hô-gia-đình'
      ),
      ch(
        'e7-1-7',
        'Phần B',
        'Kéo cắt giấy dùng động từ nào?',
        ['きります', 'おくります', 'かります', 'かします'],
        0,
        'きります = cắt.'
      ),
      ch(
        'e7-1-8',
        'Phần B',
        'Cho mượn và Đi mượn lần lượt là:',
        [
          'かします / かります',
          'かります / かします',
          'おしえます / ならいます',
          'かけます / おくります'
        ],
        0,
        '貸します (cho mượn) / 借ります (mượn).'
      ),
      ch(
        'e7-1-9',
        'Phần B',
        'Học từ giáo viên (ngoài tự học) dùng:',
        ['おしえます', 'ならいます', 'かします', 'もらいます'],
        1,
        '習います = học (từ người khác dạy).'
      ),
      fl(
        'e7-1-10',
        'Phần B',
        'Đọc 家族 (gia đình) bằng Hiragana:',
        ['かぞく'],
        '家族 = かぞく.',
        'Gõ Hiragana'
      )
    ],
    [
      kj(
        'e7-2-1',
        'Phần A',
        'パソコン',
        ['ぱそこん'],
        ['máy tính cá nhân', 'laptop'],
        'パソコン = máy tính cá nhân.'
      ),
      kj('e7-2-2', 'Phần A', '両親', ['りょうしん'], ['bố mẹ'], '両親 = りょうしん.'),
      kj('e7-2-3', 'Phần A', '花', ['はな'], ['hoa'], '花 = はな.'),
      kj('e7-2-4', 'Phần A', '鞄', ['かばん'], ['cặp sách', 'túi xách'], '鞄 = かばん.'),
      kj('e7-2-5', 'Phần A', '切符', ['きっぷ'], ['vé'], '切符 = きっぷ.'),
      ch(
        'e7-2-6',
        'Phần B',
        'ホッチキス nghĩa là:',
        ['cái dập ghim', 'băng dính', 'cục tẩy', 'cái kéo'],
        0,
        'Dập ghim.'
      ),
      ch(
        'e7-2-7',
        'Phần B',
        'Gọi điện thoại bằng tiếng Nhật dùng động từ:',
        ['でんわを します', 'でんわを かけます', 'でんわを あげます', 'Cả 1 và 2 đều dùng được'],
        1,
        'Ở Bài 7 học trọng tâm 電話を かけます.'
      ),
      ch(
        'e7-2-8',
        'Phần B',
        'これから よろしく お願いします dùng khi nào?',
        ['Bắt đầu quan hệ mới', 'Tạm biệt', 'Xin lỗi vì muộn', 'Cảm ơn sau bữa ăn'],
        0,
        'Mong được giúp đỡ từ nay.'
      ),
      ch(
        'e7-2-9',
        'Phần B',
        'Chọn cặp đối nghĩa đúng:',
        [
          'あげます ⇄ もらいます',
          'きります ⇄ かけます',
          'おしえます ⇄ かします',
          'おくります ⇄ ならいます'
        ],
        0,
        'Cho và Nhận.'
      ),
      fl(
        'e7-2-10',
        'Phần B',
        'Gõ "Đã gửi email rồi" (もう メールを ...):',
        ['おくりました', '送りました'],
        'おくります -> おくりました.',
        'Gõ Hiragana/Kanji'
      )
    ]
  )
];
