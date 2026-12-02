import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L05 = [
  ...buildLessonExamPair(
    5,
    'Di chuyển, phương tiện & Ngày tháng',
    [
      fl(
        'e5-1-1',
        'Phần A',
        '夏休みに 京都（　） 行きます。',
        ['へ'],
        'Hướng di chuyển dùng へ (hoặc に).',
        'Điền 1 trợ từ'
      ),
      fl(
        'e5-1-2',
        'Phần A',
        'タクシー（　） 駅へ 行きました。',
        ['で'],
        'Phương tiện di chuyển dùng で.',
        'Điền 1 trợ từ'
      ),
      ch(
        'e5-1-3',
        'Phần A',
        '家から 駅まで （　） 帰ります。',
        ['あるいてで', 'あるいて', 'あるくで', 'あるきで'],
        1,
        'Đi bộ あるいて không thêm trợ từ で.',
        'đi-bộ'
      ),
      fl(
        'e5-1-4',
        'Phần A',
        '家族（　） 日本へ 来ました。',
        ['と'],
        'Đi cùng với ai dùng と.',
        'Điền 1 trợ từ'
      ),
      fl(
        'e5-1-5',
        'Phần A',
        'お誕生日は （　） ですか。―５月８日です。',
        ['いつ'],
        'Hỏi thời điểm khi nào dùng いつ.'
      ),
      ch(
        'e5-1-6',
        'Phần B',
        'Ngày mùng 4 trong tháng đọc là:',
        ['よんにち', 'よっか', 'しにち', 'よっにち'],
        1,
        'Ngày 4 đọc ngoại lệ よっか.',
        'ngày-ngoại-lệ'
      ),
      ch(
        'e5-1-7',
        'Phần B',
        'Ngày 20 trong tháng đọc là:',
        ['にじゅうにち', 'はたち', 'はつか', 'ふつか'],
        2,
        'Ngày 20 là はつか (20 tuổi mới là はたち).',
        'ngày-20'
      ),
      ch(
        'e5-1-8',
        'Phần B',
        'Tháng 4 và Tháng 9 đọc đúng là:',
        ['よんがつ・きゅうがつ', 'しがつ・くがつ', 'しがつ・きゅうがつ', 'よがつ・くがつ'],
        1,
        'Tháng 4 = しがつ, Tháng 9 = くがつ.',
        'tháng-đặc-biệt'
      ),
      ch(
        'e5-1-9',
        'Phần B',
        'この電車は 甲子園へ （　） か。',
        ['行きます', '来ます', '帰ります', '乗ります'],
        0,
        'Tàu đi tới đâu dùng 行きます.'
      ),
      fl(
        'e5-1-10',
        'Phần B',
        'Đọc ngày mùng 8 bằng Hiragana:',
        ['ようか'],
        '8日 = ようか (chú ý mùng 4 là よっか).',
        'Gõ Hiragana'
      )
    ],
    [
      kj(
        'e5-2-1',
        'Phần A',
        '新幹線',
        ['しんかんせん'],
        ['tàu cao tốc', 'shinkansen'],
        '新幹線 = しんかんせん.'
      ),
      kj('e5-2-2', 'Phần A', '自転車', ['じてんしゃ'], ['xe đạp'], '自転車 = じてんしゃ.'),
      kj('e5-2-3', 'Phần A', '飛行機', ['ひこうき'], ['máy bay'], '飛行機 = ひこうき.'),
      kj('e5-2-4', 'Phần A', '誕生日', ['たんじょうび'], ['sinh nhật'], '誕生日 = たんじょうび.'),
      kj('e5-2-5', 'Phần A', '普通', ['ふつう'], ['tàu thường', 'bình thường'], '普通 = ふつう.'),
      ch(
        'e5-2-6',
        'Phần B',
        'Tàu tốc hành đặc biệt (chỉ dừng ga rất lớn) là:',
        ['ふつう', 'きゅうこう', 'とっきゅう', 'ちかてつ'],
        2,
        '特急 (とっきゅう) là tàu nhanh nhất trong 3 loại.'
      ),
      ch(
        'e5-2-7',
        'Phần B',
        '先月 (せんげつ) nghĩa là:',
        ['tháng này', 'tháng trước', 'tháng sau', 'năm ngoái'],
        1,
        '先月 = tháng trước.'
      ),
      ch(
        'e5-2-8',
        'Phần B',
        'Năm sau (sang năm) đọc là:',
        ['ことし', 'きょねん', 'らいねん', 'さらいねん'],
        2,
        'らいねん = năm sau.'
      ),
      ch(
        'e5-2-9',
        'Phần B',
        'Chọn cặp đọc đúng: 2日 / 6日',
        ['ふつか / むいか', 'ふつか / ろくにち', 'ににち / むいか', 'みっか / なのか'],
        0,
        'Ngày 2 = ふつか, ngày 6 = むいか.'
      ),
      fl(
        'e5-2-10',
        'Phần B',
        'Gõ câu "Tôi đi làm bằng tàu điện ngầm":',
        ['ちかてつでかいしゃへいきます', '地下鉄で会社へ行きます'],
        '地下鉄で 会社へ 行きます.',
        'Gõ tiếng Nhật'
      )
    ]
  )
];
