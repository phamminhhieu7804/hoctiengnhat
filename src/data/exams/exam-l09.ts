import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L09 = [
  ...buildLessonExamPair(
    9,
    'Sở thích, năng lực (が) & Lý do (から)',
    [
      fl(
        'e9-1-1',
        'Phần A',
        'わたしは イタリア料理（　） 好きです。',
        ['が'],
        'Trước 好き・嫌い・上手・下手 dùng が.',
        'trợ-từ-ga'
      ),
      fl(
        'e9-1-2',
        'Phần A',
        'ミラーさんは 漢字（　） わかりますか。',
        ['が'],
        'Trước わかります・あります dùng が.',
        'trợ-từ-ga'
      ),
      fl(
        'e9-1-3',
        'Phần A',
        '時間が ありません（　）、新聞を 読みません。',
        ['から'],
        'Nguyên nhân - kết quả dùng から.'
      ),
      ch(
        'e9-1-4',
        'Phần A',
        'わたしは お金が （　） ありません。',
        ['よく', 'すこし', 'ぜんぜん', 'だいたい'],
        2,
        'ぜんぜん đi với phủ định (hoàn toàn không).'
      ),
      ch(
        'e9-1-5',
        'Phần A',
        '英語が わかりますか。―ええ、（　） わかります。',
        ['あまり', 'ぜんぜん', 'だいたい', 'すこしも'],
        2,
        'だいたい = đại khái, khoảng 70-80%.'
      ),
      ch(
        'e9-1-6',
        'Phần B',
        'Câu nào dùng trợ từ SAI?',
        [
          'スポーツが 好きです。',
          '日本語を 上手です。',
          '約束が あります。',
          'ひらがなが わかります。'
        ],
        1,
        '上手 luôn đi với が, không đi với を.',
        'trợ-từ-ga'
      ),
      ch(
        'e9-1-7',
        'Phần B',
        'どうして 早く 帰りましたか。―頭が （　） からです。',
        ['いたい', 'いたく', 'いた', 'いたいに'],
        0,
        'Lý do kết thúc với からです.'
      ),
      ch(
        'e9-1-8',
        'Phần B',
        'Khi từ chối lời rủ một cách lịch sự vì có việc bận:',
        [
          'ちょっと 用事が ありますから…',
          'きらいですから 行きません',
          'ぜんぜん だめです',
          'だいたいです'
        ],
        0,
        'Dùng ちょっと ~ から… để từ chối mềm mỏng.'
      ),
      ch(
        'e9-1-9',
        'Phần B',
        'よく đi với thể khẳng định của わかります nghĩa là:',
        ['thường xuyên / rất rõ', 'tuyệt đối không', 'một chút', 'hầu như không'],
        0,
        'よくわかります = hiểu rất rõ.'
      ),
      fl(
        'e9-1-10',
        'Phần B',
        'Dịch: Vì hôm nay là sinh nhật nên tôi mua bánh.',
        ['きょうはたんじょうびですからけーきをかいます', '今日は誕生日ですからケーキを買います'],
        'Mệnh đề nguyên nhân + から.',
        'Gõ tiếng Nhật'
      )
    ],
    [
      kj('e9-2-1', 'Phần A', '料理', ['りょうり'], ['nấu ăn', 'món ăn'], '料理 = りょうり.'),
      kj('e9-2-2', 'Phần A', '音楽', ['おんがく'], ['âm nhạc'], '音楽 = おんがく.'),
      kj('e9-2-3', 'Phần A', '上手', ['じょうず'], ['giỏi', 'khéo'], '上手 = じょうず.'),
      kj('e9-2-4', 'Phần A', '下手', ['へた'], ['kém', 'dở'], '下手 = へた.'),
      kj('e9-2-5', 'Phần A', '約束', ['やくそく'], ['cuộc hẹn', 'lời hứa'], '約束 = やくそく.'),
      ch(
        'e9-2-6',
        'Phần B',
        'Đọc 細かいお金:',
        ['こまかいおかね', 'ほそいおかね', 'ちいさいおかね', 'かるいおかね'],
        0,
        '細かいお金 = tiền lẻ.'
      ),
      ch(
        'e9-2-7',
        'Phần B',
        'ざんねんですが nghĩa là gì?',
        ['Thật may quá', 'Tiếc quá nhưng...', 'Đương nhiên rồi', 'Cảm ơn nhiều'],
        1,
        '残念ながら = Rất tiếc nhưng...'
      ),
      ch(
        'e9-2-8',
        'Phần B',
        '歌舞伎 (かぶき) là loại hình gì?',
        ['Kịch truyền thống Nhật', 'Món ăn', 'Nhạc cụ', 'Môn thể thao'],
        0,
        'Kịch Kabuki.'
      ),
      ch(
        'e9-2-9',
        'Phần B',
        'Từ nào nghĩa là "chữ Hán"?',
        ['ひらがな', 'かたかな', 'かんじ', 'ローマじ'],
        2,
        '漢字 = かんじ.'
      ),
      fl(
        'e9-2-10',
        'Phần B',
        'Gõ "Tôi có việc bận" bằng Hiragana (ようじが...):',
        ['ようじがあります'],
        '用事が あります.',
        'Gõ Hiragana'
      )
    ]
  )
];
