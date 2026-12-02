import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L01 = [
  ...buildLessonExamPair(
    1,
    'Giới thiệu bản thân & Danh từ',
    [
      fl(
        'e1-1-1',
        'Phần A',
        'わたし（　）マイク・ミラーです。',
        ['は'],
        'Trợ từ chủ đề câu dùng は (đọc wa).',
        'Điền 1 trợ từ'
      ),
      fl(
        'e1-1-2',
        'Phần A',
        'サントスさん（　）ブラジル人です。ミラーさんも ブラジル人ですか。',
        ['は'],
        'Mệnh đề đầu giới thiệu chủ đề dùng は.',
        'Điền 1 trợ từ'
      ),
      fl(
        'e1-1-3',
        'Phần A',
        'いいえ、ミラーさん（　）アメリカ人です。',
        ['は'],
        'Chủ đề đối chiếu dùng は.',
        'Điền 1 trợ từ'
      ),
      fl(
        'e1-1-4',
        'Phần A',
        'わたしは さくら大学（　）学生です。',
        ['の'],
        'N1 の N2 diễn tả trực thuộc tổ chức.',
        'Điền 1 trợ từ'
      ),
      fl(
        'e1-1-5',
        'Phần A',
        'ワンさん（　）医者ですか。―はい、そうです。',
        ['は'],
        'Câu hỏi danh từ dùng は.',
        'Điền 1 trợ từ'
      ),
      ch(
        'e1-1-6',
        'Phần B',
        'あの方は （　） ですか。―ミラーさんです。',
        ['だれ', 'どなた', 'なに', 'どこ'],
        1,
        'Dùng どなた lịch sự với あの方.',
        'kính ngữ'
      ),
      ch(
        'e1-1-7',
        'Phần B',
        'カリナさんは 会社員じゃ （　）。学生です。',
        ['です', 'ます', 'ありません', 'でした'],
        2,
        'Phủ định của です là じゃありません.'
      ),
      ch(
        'e1-1-8',
        'Phần B',
        'グプタさんは IMCの 社員です。ワットさんも IMCの 社員 （　）。',
        ['です', 'ではありません', 'ですか', 'じゃありません'],
        0,
        'Cả hai cùng thuộc IMC nên dùng です.'
      ),
      ch(
        'e1-1-9',
        'Phần B',
        'タワポンさんは （　） から 来ましたか。―タイから 来ました。',
        ['だれ', 'どこ', 'なんさい', 'どちら'],
        1,
        'Hỏi quê quán đến từ đâu dùng どこ hoặc どちら.'
      ),
      fl(
        'e1-1-10',
        'Phần B',
        'Dịch sang tiếng Nhật: Tôi là nhân viên ngân hàng.',
        ['わたしはぎんこういんです', '私は銀行員です'],
        'Ngân hàng = 銀行員(ぎんこういん).',
        'Gõ tiếng Nhật'
      )
    ],
    [
      kj(
        'e1-2-1',
        'Phần A',
        '先生',
        ['せんせい'],
        ['giáo viên', 'thầy cô'],
        '先生 = せんせい (giáo viên).'
      ),
      kj(
        'e1-2-2',
        'Phần A',
        '日本人',
        ['にほんじん'],
        ['người nhật'],
        '日本人 = にほんじん (người Nhật).'
      ),
      kj('e1-2-3', 'Phần A', '大学', ['だいがく'], ['đại học'], '大学 = だいがく (đại học).'),
      kj(
        'e1-2-4',
        'Phần A',
        '会社員',
        ['かいしゃいん'],
        ['nhân viên công ty'],
        '会社員 = かいしゃいん.'
      ),
      kj('e1-2-5', 'Phần A', '医者', ['いしゃ'], ['bác sĩ'], '医者 = いしゃ.'),
      ch(
        'e1-2-6',
        'Phần B',
        '20 tuổi trong tiếng Nhật đọc đặc biệt là gì?',
        ['にじゅっさい', 'にじゅうさい', 'はたち', 'はっさい'],
        2,
        '20 tuổi đọc ngoại lệ はたち.',
        'tuổi-20'
      ),
      ch(
        'e1-2-7',
        'Phần B',
        'Câu nào đúng khi tự giới thiệu mình tên Nam?',
        [
          'わたしは ナムさんです。',
          'わたしは ナムです。',
          'ナムさんは わたしです。',
          'わたしは ナムさんじゃありません。'
        ],
        1,
        'Không tự gắn さん sau tên mình.',
        'tự-xưng'
      ),
      ch(
        'e1-2-8',
        'Phần B',
        'おいくつですか đồng nghĩa với câu hỏi nào?',
        ['おなまえは？', 'なんさいですか', 'どこの ひとですか', 'しごとは なんですか'],
        1,
        'おいくつ = 何歳(なんさい)ですか.'
      ),
      ch(
        'e1-2-9',
        'Phần B',
        'Chọn từ chỉ "người nghiên cứu":',
        ['エンジニア', 'けんきゅうしゃ', 'きょうし', 'かいしゃいん'],
        1,
        'けんきゅうしゃ = nhà nghiên cứu.'
      ),
      fl(
        'e1-2-10',
        'Phần B',
        'Đọc 8 tuổi bằng Hiragana:',
        ['はっさい'],
        '8 + さい biến âm thành はっさい.',
        'Gõ Hiragana'
      )
    ]
  )
];
