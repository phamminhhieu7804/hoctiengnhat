import { ch, fl, kj } from './exams-helper';

export const MOCK_N5_PART_1 = [
  // Phần 1: Kanji & Từ vựng (1–12)
  kj(
    'n5-1',
    'Phần 1: Kanji',
    '暗証番号',
    ['あんしょうばんごう'],
    ['mã pin', 'mật khẩu'],
    'Bài 16: あんしょうばんごう.'
  ),
  kj(
    'n5-2',
    'Phần 1: Kanji',
    '保険証',
    ['ほけんしょう'],
    ['thẻ bảo hiểm'],
    'Bài 17: ほけんしょう.'
  ),
  kj(
    'n5-3',
    'Phần 1: Kanji',
    '駐車場',
    ['ちゅうしゃじょう'],
    ['bãi đỗ xe'],
    'Bài 23: ちゅうしゃじょう.'
  ),
  kj('n5-4', 'Phần 1: Kanji', '紹介', ['しょうかい'], ['giới thiệu'], 'Bài 24: しょうかい.'),
  kj('n5-5', 'Phần 1: Kanji', '転勤', ['てんきん'], ['chuyển công tác'], 'Bài 25: てんきん.'),
  ch(
    'n5-6',
    'Phần 1: Từ vựng',
    'Đeo kính vào mắt dùng động từ nào?',
    ['きます', 'はきます', 'かぶります', 'かけます'],
    3,
    'めがねを かけます.'
  ),
  ch(
    'n5-7',
    'Phần 1: Từ vựng',
    'Từ nào nghĩa là "nước nóng"?',
    ['みず', 'おゆ', 'こおり', 'おちゃ'],
    1,
    'お湯 (おゆ) = nước nóng.'
  ),
  ch(
    'n5-8',
    'Phần 1: Từ vựng',
    'Cặp đối nghĩa đúng là:',
    ['あける ⇄ しめる', 'おす ⇄ さわる', 'おぼえる ⇄ おしえる', 'かつ ⇄ いく'],
    0,
    'Mở ⇄ Đóng.'
  ),
  ch(
    'n5-9',
    'Phần 1: Từ vựng',
    'Đọc 800 và 8 ngày:',
    ['はっぴゃく・ようか', 'はちひゃく・よっか', 'はっびゃく・ようか', 'はっぴゃく・やっか'],
    0,
    '800 = はっぴゃく, 8日 = ようか.'
  ),
  ch(
    'n5-10',
    'Phần 1: Từ vựng',
    'Đếm tầng 3 đọc là:',
    ['さんかい', 'さんがい', 'みっかい', 'さんばん'],
    1,
    '3階 = さんがい.'
  ),
  fl(
    'n5-11',
    'Phần 1: Từ vựng',
    'Đọc 1 tháng (khoảng thời gian): 1か月 → （　）',
    ['いっかげつ'],
    'いっかげつ.'
  ),
  ch(
    'n5-12',
    'Phần 1: Từ vựng',
    'お大事に (おだいじに) nói với ai?',
    [
      'Người đang bị ốm/bệnh',
      'Người chuẩn bị đi công tác',
      'Người vừa giúp mình',
      'Khách mới đến nhà'
    ],
    0,
    'Chúc mau khỏe lại.'
  ),
  // Phần 2: Chia động từ & Tính từ (13–22)
  fl(
    'n5-13',
    'Phần 2: Chia thể',
    'Thể て của 行きます (đi):',
    ['いって', '行って'],
    'Ngoại lệ: いって.'
  ),
  fl(
    'n5-14',
    'Phần 2: Chia thể',
    'Thể て của 起きます (thức dậy):',
    ['おきて', '起きて'],
    'Nhóm II đặc biệt -> おきて.'
  ),
  fl(
    'n5-15',
    'Phần 2: Chia thể',
    'Thể ない của 買います (mua):',
    ['かわない', '買わない'],
    'い -> わ + ない.'
  ),
  fl('n5-16', 'Phần 2: Chia thể', 'Thể ない của あります (có):', ['ない'], 'あります -> ない.'),
  fl(
    'n5-17',
    'Phần 2: Chia thể',
    'Thể ない của 来ます (đến):',
    ['こない', '来ない'],
    'きます -> こない.'
  ),
  ch(
    'n5-18',
    'Phần 2: Chia thể',
    'Thể thông thường quá khứ của いい (tốt) là:',
    ['よかった', 'いかった', 'よくなかった', 'いいだった'],
    0,
    'いい -> よかった.'
  ),
  ch(
    'n5-19',
    'Phần 2: Chia thể',
    'Nối 2 tính từ: 「この 町は （　）、にぎやかです。」(đẹp và nhộn nhịp)',
    ['きれいくて', 'きれいで', 'きれいなで', 'きれく'],
    1,
    'きれい là tính từ な nên nối bằng で.'
  )
];
