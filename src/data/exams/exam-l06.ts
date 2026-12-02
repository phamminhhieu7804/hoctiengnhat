import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L06 = [
  ...buildLessonExamPair(
    6,
    'Hành động, rủ rê & Trợ từ を / で',
    [
      fl(
        'e6-1-1',
        'Phần A',
        '毎朝 コーヒー（　） 飲みます。',
        ['を'],
        'Tân ngữ chịu tác động dùng を.'
      ),
      fl(
        'e6-1-2',
        'Phần A',
        '駅の そば（　） 昼ごはんを 食べました。',
        ['で'],
        'Địa điểm diễn ra hành động dùng で.'
      ),
      ch(
        'e6-1-3',
        'Phần A',
        'いっしょに 映画を 見（　）。―ええ、見ましょう。',
        ['ますか', 'ませんか', 'ましたか', 'ましょうか'],
        1,
        'Rủ rê lịch sự dùng Vませんか.'
      ),
      ch(
        'e6-1-4',
        'Phần A',
        '（　） を 買いますか。―くつと シャツを 買います。',
        ['なん', 'なに', 'だれ', 'どこ'],
        1,
        'Trước trợ từ を dùng なに.',
        'nani-nan'
      ),
      fl(
        'e6-1-5',
        'Phần A',
        'きのう どこへも （　）。（Không đi đâu cả）',
        ['いきませんでした', '行きませんでした'],
        'Từ nghi vấn + も đi với phủ định.'
      ),
      ch(
        'e6-1-6',
        'Phần B',
        'Đâu là câu trả lời đồng ý tự nhiên cho "お茶を飲みませんか"?',
        ['はい、飲みません。', 'ええ、飲みましょう。', 'いいえ、飲みます。', 'そうですね。'],
        1,
        'Hưởng ứng lời rủ dùng Vましょう.'
      ),
      ch(
        'e6-1-7',
        'Phần B',
        'Trong lớp học đọc là:',
        [
          'きょうしつに 勉強します',
          'きょうしつで 勉強します',
          'きょうしつを 勉強します',
          'きょうしつへ 勉強します'
        ],
        1,
        'Hành động học diễn ra ở đâu dùng で.'
      ),
      ch(
        'e6-1-8',
        'Phần B',
        'Động từ nào KHÔNG đi với 写真を?',
        ['とります', 'みます', 'かきます', 'あげます'],
        2,
        'Chụp ảnh là とります, không dùng かきます (vẽ).'
      ),
      ch(
        'e6-1-9',
        'Phần B',
        'Từ nào nghĩa là "hút thuốc lá"?',
        ['たばこを すいます', 'たばこを のみます', 'たばこを かいます', 'たばこを とります'],
        0,
        'すいます = hút (thuốc).'
      ),
      fl(
        'e6-1-10',
        'Phần B',
        'Dịch: Chiều nay cùng đi ăn cơm nhé!',
        ['ひるごはんをたべませんか', 'いっしょにごはんをたべませんか', 'ごはんをたべませんか'],
        'Rủ rê dùng ませんか.',
        'Gõ tiếng Nhật'
      )
    ],
    [
      kj('e6-2-1', 'Phần A', '新聞', ['しんぶん'], ['báo'], '新聞 = しんぶん.'),
      kj('e6-2-2', 'Phần A', '手紙', ['てがみ'], ['thư', 'bức thư'], '手紙 = てがみ.'),
      kj('e6-2-3', 'Phần A', '卵', ['たまご'], ['trứng'], '卵 = たまご.'),
      kj('e6-2-4', 'Phần A', '果物', ['くだもの'], ['hoa quả', 'trái cây'], '果物 = くだもの.'),
      kj('e6-2-5', 'Phần A', '宿題', ['しゅくだい'], ['bài tập về nhà'], '宿題 = しゅくだい.'),
      ch(
        'e6-2-6',
        'Phần B',
        'お花見 (おはなみ) là hoạt động gì?',
        ['ngắm hoa anh đào', 'trồng cây', 'mua hoa', 'tặng hoa'],
        0,
        'Ngắm hoa mùa xuân.'
      ),
      ch(
        'e6-2-7',
        'Phần B',
        'Đọc 宿題 (bài tập):',
        ['しゅくだい', 'しゅくたい', 'じゅくだい', 'しゅだい'],
        0,
        'しゅくだい.'
      ),
      ch(
        'e6-2-8',
        'Phần B',
        'それから đứng giữa 2 câu nghĩa là:',
        ['nhưng', 'vì vậy', 'sau đó / ngoài ra', 'tất nhiên'],
        2,
        'それから = sau đó, rồi.'
      ),
      ch(
        'e6-2-9',
        'Phần B',
        '肉 (にく) nghĩa là:',
        ['cá', 'thịt', 'rau', 'nước ép'],
        1,
        'にく = thịt.'
      ),
      fl(
        'e6-2-10',
        'Phần B',
        'Gõ "Chụp ảnh" bằng Hiragana:',
        ['しゃしんをとります'],
        '写真を 撮ります.',
        'Gõ Hiragana'
      )
    ]
  )
];
