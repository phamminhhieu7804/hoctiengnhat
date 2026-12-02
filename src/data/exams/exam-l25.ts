import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L25 = [
  ...buildLessonExamPair(
    25,
    'Điều kiện ～たら & Nhượng bộ ～ても',
    [
      fl(
        'e25-1-1',
        'Phần A',
        'Chia ～たら: 雨が 降ります → 雨が （　）、出かけません。',
        ['ふったら', '降ったら'],
        'Thể た (ふった) + ら.',
        'tara-form'
      ),
      fl(
        'e25-1-2',
        'Phần A',
        'Chia ～たら: 時間が ありません → 時間が （　）、行きません。',
        ['なかったら'],
        'Quá khứ phủ định ngắn (なかった) + ら.'
      ),
      ch(
        'e25-1-3',
        'Phần A',
        '駅に （　）、電話を してください。',
        ['ついたら', 'つくなら', 'つくと', 'ついて'],
        0,
        'Sau khi đến ga (sự việc chắc xảy ra) + yêu cầu ください -> dùng Vたら!',
        'tara-sequence'
      ),
      ch(
        'e25-1-4',
        'Phần A',
        '（　） 安くても、買いません。',
        ['もし', 'いくら', 'ぜひ', 'とても'],
        1,
        'いくら đi với ～ても (Cho dù rẻ đến mấy...); もし đi với ～たら.',
        'moshi-ikura'
      ),
      ch(
        'e25-1-5',
        'Phần A',
        '日曜日（　）、会社へ 行かなければなりません。',
        ['でも', 'たら', 'ても', 'だったら'],
        0,
        'Danh từ + でも = cho dù là Chủ Nhật.'
      ),
      ch(
        'e25-1-6',
        'Phần B',
        'Chia nhượng bộ cho Tính từ い: 高い → （　）',
        ['たかくても', 'たかいでても', 'たかったら', 'たかて'],
        0,
        'A-い bỏ い + くても.'
      ),
      ch(
        'e25-1-7',
        'Phần B',
        'Nếu 100 triệu Yên trúng số: １億円 （　）、家を買います。',
        ['あったら', 'あっても', 'あると', 'ありたら'],
        0,
        'Giả định tương lai dùng ～たら.'
      ),
      ch(
        'e25-1-8',
        'Phần B',
        'Nếu thời tiết đẹp: 天気が （　）、散歩しましょう。',
        ['よかったら', 'いいだったら', 'いかったら', 'よくても'],
        0,
        'いい -> よかった + ら.',
        'ii-tara'
      ),
      ch(
        'e25-1-9',
        'Phần B',
        'Dù suy nghĩ thế nào cũng không hiểu: いくら （　）、わかりません。',
        ['かんがえても', 'かんがえたら', 'かんがえると', 'かんがえるても'],
        0,
        'いくら ~ Vても.'
      ),
      fl(
        'e25-1-10',
        'Phần B',
        'Chia ～たら cho Danh từ 休み (nếu nghỉ):',
        ['やすみだったら', '休みだったら'],
        'N + だったら.',
        'Gõ Hiragana/Kanji'
      )
    ],
    [
      kj(
        'e25-2-1',
        'Phần A',
        '考えます',
        ['かんがえます'],
        ['suy nghĩ', 'cân nhắc'],
        '考えます = かんがえます.'
      ),
      kj('e25-2-2', 'Phần A', '田舎', ['いなか'], ['nông thôn', 'quê'], '田舎 = いなか.'),
      kj('e25-2-3', 'Phần A', '転勤', ['てんきん'], ['chuyển công tác'], '転勤 = てんきん.'),
      kj(
        'e25-2-4',
        'Phần A',
        '頑張ります',
        ['がんばります'],
        ['cố gắng'],
        '頑張ります = がんばります.'
      ),
      kj('e25-2-5', 'Phần A', '意味', ['いみ'], ['ý nghĩa'], '意味 = いみ.'),
      ch(
        'e25-2-6',
        'Phần B',
        '駅に 着きます (つきます) nghĩa là:',
        ['đến ga', 'lên ga', 'rời ga', 'lạc ở ga'],
        0,
        '着きます = đến nơi.'
      ),
      ch(
        'e25-2-7',
        'Phần B',
        'Chúc bạn giữ gìn sức khỏe khi chia tay dài ngày:',
        ['お元気で', 'お大事に', 'ごちそうさまでした', 'お邪魔します'],
        0,
        'お元気で (giữ sức khỏe nhé). お大事に dùng khi người đang bị ốm.'
      ),
      ch(
        'e25-2-8',
        'Phần B',
        'お世話になりました dùng khi:',
        [
          'Cảm ơn người đã giúp đỡ mình suốt thời gian qua',
          'Bắt đầu làm quen',
          'Nhờ giúp đỡ',
          'Chúc mừng năm mới'
        ],
        0,
        'Quá khứ: đã nhận sự giúp đỡ.'
      ),
      ch(
        'e25-2-9',
        'Phần B',
        '年を とります (としを とります) nghĩa là:',
        ['lớn tuổi / già đi', 'chụp ảnh năm mới', 'đón giao thừa', 'tăng lương'],
        0,
        '年をとる = có tuổi, già đi.'
      ),
      fl(
        'e25-2-10',
        'Phần B',
        'Gõ từ "Nếu không bận thì đi uống nhé" (ひま...):',
        ['ひまだったらのみにいきませんか', '暇だったら飲みに行きませんか'],
        '暇だったら.',
        'Gõ tiếng Nhật'
      )
    ]
  )
];
