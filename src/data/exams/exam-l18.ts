import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L18 = [
  ...buildLessonExamPair(
    18,
    'Thể từ điển (辞書形) — Khả năng & Sở thích',
    [
      fl(
        'e18-1-1',
        'Phần A',
        'Chia thể từ điển: 書きます → （　）',
        ['かく', '書く'],
        'Nhóm I cột い -> cột う (き -> く).',
        'jisho-form'
      ),
      fl(
        'e18-1-2',
        'Phần A',
        'Chia thể từ điển: 食べます → （　）',
        ['たべる', '食べる'],
        'Nhóm II bỏ ます + る.'
      ),
      fl(
        'e18-1-3',
        'Phần A',
        'Chia thể từ điển: 来ます → （　）',
        ['くる', '来る'],
        'Nhóm III: 来ます -> くる.'
      ),
      ch(
        'e18-1-4',
        'Phần A',
        'ミラーさんは 漢字を 読む（　） が できます。',
        ['もの', 'こと', 'ひと', 'の'],
        1,
        'Vる こと が できます = có thể làm V.'
      ),
      ch(
        'e18-1-5',
        'Phần A',
        'わたしの 趣味は 切手を （　） ことです。',
        ['あつめます', 'あつめて', 'あつめる', 'あつめた'],
        2,
        'Trước こと dùng thể từ điển.'
      ),
      ch(
        'e18-1-6',
        'Phần B',
        '日本へ （　） 前に、日本語を 勉強しました。',
        ['きた', 'くる', 'きて', 'きます'],
        1,
        'Trước 前に luôn dùng Thể từ điển bất kể vế sau quá khứ!',
        'maeni-tense'
      ),
      ch(
        'e18-1-7',
        'Phần B',
        '食事の （　）、手を 洗います。',
        ['まえに', 'あとで', 'から', 'とき'],
        0,
        'N の まえに = trước bữa ăn.'
      ),
      ch(
        'e18-1-8',
        'Phần B',
        'なかなか đi với phủ định (なかなか できません) nghĩa là:',
        ['mãi mà không / khó lòng', 'rất dễ dàng', 'luôn luôn', 'thỉnh thoảng'],
        0,
        'なかなか + phủ định = khó mà, mãi không.'
      ),
      ch(
        'e18-1-9',
        'Phần B',
        'Cặp thể từ điển ĐÚNG của 弾きます (chơi nhạc cụ) và 借ります (mượn) là:',
        ['ひく・かりる', 'ひく・かる', 'ひる・かりる', 'ひぐ・かる'],
        0,
        '借ります là Nhóm II nên thành かりる!'
      ),
      fl(
        'e18-1-10',
        'Phần B',
        'Chia thể từ điển của 運転します:',
        ['うんてんする', '運転する'],
        'Nhóm III します -> する.',
        'Gõ Hiragana/Kanji'
      )
    ],
    [
      kj('e18-2-1', 'Phần A', '趣味', ['しゅみ'], ['sở thích'], '趣味 = しゅみ.'),
      kj('e18-2-2', 'Phần A', '日記', ['にっき'], ['nhật ký'], '日記 = にっき.'),
      kj('e18-2-3', 'Phần A', '予約', ['よやく'], ['đặt trước'], '予約 = よやく.'),
      kj('e18-2-4', 'Phần A', '現金', ['げんきん'], ['tiền mặt'], '現金 = げんきん.'),
      kj('e18-2-5', 'Phần A', '課長', ['かちょう'], ['trưởng phòng'], '課長 = かちょう.'),
      ch(
        'e18-2-6',
        'Phần B',
        'ピアノを 弾きます (ひきます) dùng cho:',
        ['chơi đàn/nhạc cụ dây phím', 'chơi bóng đá', 'chụp ảnh', 'lái xe'],
        0,
        '弾きます = chơi nhạc cụ dây/phím.'
      ),
      ch(
        'e18-2-7',
        'Phần B',
        'Đặt vé trước = 切符を （　）。',
        ['よやくします', 'すてます', 'かえます', 'あつめます'],
        0,
        '予約します = đặt chỗ trước.'
      ),
      ch(
        'e18-2-8',
        'Phần B',
        'Đổi từ tiền Đô sang tiền Yên dùng động từ:',
        ['かえます', 'すてます', 'のります', 'いのります'],
        0,
        '換えます = đổi tiền.'
      ),
      ch(
        'e18-2-9',
        'Phần B',
        'ぜひ nghĩa là gì?',
        ['nhất định / rất mong', 'tuyệt đối không', 'hơi hơi', 'không cần'],
        0,
        'ぜひ = nhất định (rất muốn).'
      ),
      fl(
        'e18-2-10',
        'Phần B',
        'Gõ "Có thể lái xe" (車を ...):',
        ['うんてんすることができます', '運転することができます'],
        '運転する ことが できます.',
        'Gõ Hiragana/Kanji'
      )
    ]
  )
];
