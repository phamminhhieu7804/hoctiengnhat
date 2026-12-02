import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L20 = [
  ...buildLessonExamPair(
    20,
    'Thể thông thường (普通形)',
    [
      fl(
        'e20-1-1',
        'Phần A',
        'Chuyển sang thể thông thường: 食べました → （　）',
        ['たべた', '食べた'],
        'ました -> た.',
        'plain-form'
      ),
      fl(
        'e20-1-2',
        'Phần A',
        'Chuyển sang thể thông thường: 飲みません → （　）',
        ['のまない', '飲まない'],
        'ません -> ない.'
      ),
      fl(
        'e20-1-3',
        'Phần A',
        'Chuyển sang thể thông thường: 高かったです → （　）',
        ['たかかった', '高かった'],
        'Tính từ い chỉ cần bỏ です!',
        'plain-i-adj'
      ),
      ch(
        'e20-1-4',
        'Phần A',
        'Hỏi bạn thân: "Ngày mai rảnh không?":',
        ['あした ひまだ？', 'あした ひま？', 'あした ひまですか？', 'あした ひまだった？'],
        1,
        'Trong câu hỏi thể thông thường với N/A-な phải BỎ だ!',
        'plain-question-da'
      ),
      ch(
        'e20-1-5',
        'Phần A',
        'Trả lời câu hỏi trên ("Ừ, rảnh đấy"): ―うん、（　）。',
        ['ひまだよ', 'ひまですよ', 'ひまだった', 'ひまじゃない'],
        0,
        'Câu khẳng định N/A-な giữ だ (+ よ).'
      ),
      ch(
        'e20-1-6',
        'Phần B',
        'Thể thông thường quá khứ phủ định của 雨です (trời mưa) là:',
        ['あめじゃなかった', 'あめくなかった', 'あめだった', 'あめじゃない'],
        0,
        'N/A-な: じゃありませんでした -> じゃなかった.'
      ),
      ch(
        'e20-1-7',
        'Phần B',
        'Trong giao tiếp thân mật, "Không" trả lời cho câu hỏi là:',
        ['いいえ', 'うん', 'ううん', 'そう'],
        2,
        'うん (Ừ) / ううん (Không).'
      ),
      ch(
        'e20-1-8',
        'Phần B',
        'Thể thông thường của "来ませんでした" (đã không đến) là:',
        ['こなかった', 'きなかった', 'こないだった', 'きませんでした'],
        0,
        'きます -> こない -> こなかった.'
      ),
      ch(
        'e20-1-9',
        'Phần B',
        'Câu nào viết SAI?',
        [
          'きのう 映画を 見た？',
          'この りんごは おいしいだ。',
          'あした 雨だ。',
          'テストは 簡単じゃなかった。'
        ],
        1,
        'Không bao giờ thêm だ sau Tính từ い!',
        'plain-i-adj-da'
      ),
      fl(
        'e20-1-10',
        'Phần B',
        'Chuyển sang thể thông thường: 静かでした → （　）',
        ['しずかだった', '静かだった'],
        'でした -> だった.',
        'Gõ Hiragana/Kanji'
      )
    ],
    [
      kj(
        'e20-2-1',
        'Phần A',
        '要ります',
        ['いります'],
        ['cần', 'cần thiết'],
        '要ります = いります (nhóm I!).'
      ),
      kj(
        'e20-2-2',
        'Phần A',
        '調べます',
        ['しらべます'],
        ['tìm hiểu', 'điều tra'],
        '調べます = しらべます.'
      ),
      kj('e20-2-3', 'Phần A', '修理', ['しゅうり'], ['sửa chữa'], '修理 = しゅうり.'),
      kj('e20-2-4', 'Phần A', '僕', ['ぼく'], ['tôi', 'tớ'], '僕 = ぼく (nam dùng).'),
      kj('e20-2-5', 'Phần A', '君', ['きみ'], ['cậu', 'bạn'], '君 = きみ.'),
      ch(
        'e20-2-6',
        'Phần B',
        'Động từ 要ります (cần) chia sang thể thông thường phủ định là:',
        ['いらない', 'いりない', 'いない', 'いらなかった'],
        0,
        '要ります là Nhóm I (cần), đừng nhầm với います (ở)!',
        'iru-group1'
      ),
      ch(
        'e20-2-7',
        'Phần B',
        '着物 (きもの) trong bài 20 xuất hiện cùng 浴衣 (ゆかた), nghĩa là:',
        ['Trang phục truyền thống Kimono', 'Áo khoác ngoài', 'Áo mưa', 'Bộ vest'],
        0,
        'Kimono.'
      ),
      ch(
        'e20-2-8',
        'Phần B',
        'みんな nghĩa là:',
        ['một mình', 'mọi người / tất cả', 'ai đó', 'chúng tôi'],
        1,
        'みんな = mọi người.'
      ),
      ch(
        'e20-2-9',
        'Phần B',
        'よかったら dùng khi nào?',
        ['Nếu cậu thích / Nếu được thì...', 'Bởi vì không thích', 'Rất tệ', 'Chắc chắn rồi'],
        0,
        'よかったら = nếu tiện/nếu thích.'
      ),
      fl(
        'e20-2-10',
        'Phần B',
        'Gõ "Cậu có cần từ điển không?" (Thể thông thường):',
        ['じしょがいる', '辞書がいる', 'じしょ、いる', '辞書、いる'],
        '要ります -> 要る.',
        'Gõ Hiragana/Kanji'
      )
    ]
  )
];
