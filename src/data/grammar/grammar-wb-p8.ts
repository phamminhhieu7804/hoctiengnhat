import type { GrammarWbTuple } from './grammar-wb-helper';

export const GRAMMAR_WB_P8: readonly GrammarWbTuple[] = [
  [
    22,
    'conjugation',
    'イギリスで 買いました…それは （時計） → Tạo mệnh đề bổ nghĩa danh từ:',
    'Ghép thành 「Đó là chiếc đồng hồ tôi đã mua ở Anh」:',
    [
      'それは イギリスで 買った 時計です。',
      'それは イギリスで 買いました 時計です。',
      'それは イギリスで 買うの 時計です。',
      'それは イギリスで 買っだ 時計です。'
    ],
    0,
    'Mệnh đề bổ nghĩa cho danh từ dùng Thể thông thường (買いました → 買った).'
  ],
  [
    22,
    'conjugation',
    'あの 赤い コートを （着ています → ～） 人は だれですか。',
    'Người đang mặc chiếc áo khoác đỏ kia là ai?',
    ['着ている', '着ています', '着た', '着る'],
    0,
    'Đang mặc lúc nói → chia thể thông thường đang tiếp diễn: 着ている.'
  ],
  [
    22,
    'conjugation',
    '（要りません → ～） 服や 本を 捨てました。',
    'Tôi đã vứt đi quần áo và sách không cần nữa.',
    ['要らない', '要りない', '要りません', '要らなかった'],
    0,
    '要ります là ngoại lệ Nhóm I (đuôi り → る/らない) → 要らない 服.'
  ],
  [
    22,
    'conjugation',
    '静かで、ゆっくり 食事が （できます → ～） 店が 好きです。',
    'Tôi thích quán yên tĩnh và có thể dùng bữa thong thả.',
    ['できる', 'できます', 'できて', 'できた'],
    0,
    'Nhóm II できます → thể từ điển できる 店.'
  ],
  [
    22,
    'qa',
    '旅行に （行きます → ～） 人は ［　］ ですか。―15人です。',
    'Chia động từ và chọn từ hỏi số người:',
    ['行く / 何人', '行った / 何人', '行く / いくつ', '行って / だれ'],
    0,
    'Dự định đi → 行く 人; trả lời 15人 nên hỏi 何人 (なんにん).'
  ],
  [
    22,
    'qa',
    '妹さんが （借りました → ～） 部屋の 家賃は ［　］ ですか。―75,000円です。',
    'Chia động từ và điền từ hỏi giá tiền thuê nhà:',
    ['借りた / いくら', '借りる / いくら', '借りた / いくつ', '借りて / なん'],
    0,
    'Đã thuê rồi → 借りた; hỏi giá tiền thuê → いくら.'
  ],
  [
    22,
    'qa',
    '今まで 行った ことが （あります → ～） 国は ［　］ ですか。―韓国と タイと ベトナムです。',
    'Chọn cặp thể thông thường và từ nghi vấn:',
    ['ある / どこ', 'ある / どちら', 'あった / なに', 'います / どこ'],
    0,
    '～たことが ある 国は どこですか (hỏi tên các nước).'
  ],
  [
    22,
    'conjugation',
    '医者が （話します → ～） 日本語が よく わかりませんでした。',
    'Tôi không hiểu rõ tiếng Nhật mà bác sĩ đã nói.',
    ['話した', '話します', '話す', '話して'],
    0,
    'Bác sĩ đã nói lúc khám → quá khứ thể thông thường 話した 日本語.'
  ],
  [
    23,
    'conjugation',
    'バスが （来ません → ～） とき、タクシーに 乗ります。',
    'Khi xe buýt không đến, tôi đi taxi.',
    ['来ない', '来なかった', '来ます', '来て'],
    0,
    'Trước とき động từ phủ định chia thể ない: 来ない (こない) とき.'
  ],
  [
    23,
    'conjugation',
    'コピーの サイズを （変えたいです → ～） とき、ここを 押して ください。',
    'Khi muốn đổi cỡ giấy photo, hãy nhấn ở đây.',
    ['変えたい', '変えた', '変える', '変えたいだ'],
    0,
    '～たい bỏ です khi đứng trước とき: 変えたい とき.'
  ],
  [
    23,
    'conjugation',
    '（子どもです → ～） とき、医者に なりたいと 思いました。',
    'Khi còn là trẻ con, tôi từng nghĩ muốn làm bác sĩ.',
    ['子どもの', '子どもだ', '子どもな', '子ども'],
    0,
    'Danh từ nối với とき phải thêm の: 子どもの とき.'
  ],
  [
    23,
    'conjugation',
    '（暇です → ～） とき、よく 美術館へ 絵を 見に 行きます。',
    'Khi rảnh rỗi, tôi hay đi bảo tàng xem tranh.',
    ['暇な', '暇の', '暇だ', '暇'],
    0,
    'Tính từ đuôi な nối với とき phải giữ な: 暇な とき.'
  ],
  [
    23,
    'conjugation',
    'けさ ここへ （来ます → ～） とき、駅で 新聞を 買いました。',
    'Sáng nay trên đường đến đây (chưa tới nơi), tôi đã mua báo ở ga.',
    ['来る', '来た', '来て', '来ない'],
    0,
    'Mua báo TRƯỚC KHI tới nơi này → dùng Vる + とき (来る とき)!'
  ],
  [
    23,
    'conjugation',
    '初めて 富士山を （見ます → ～） とき、ほんとうに きれいな 山だと 思いました。',
    'Khi nhìn thấy núi Phú Sĩ (lúc đã thấy rồi), tôi nghĩ đó là ngọn núi rất đẹp.',
    ['見た', '見る', '見て', '見ない'],
    0,
    'Cảm nhận sau khi sự việc xảy ra/hoàn tất nhìn thấy → dùng Vた + とき (見た とき).'
  ],
  [
    23,
    'choice',
    'お湯を 出すとき：この ボタンを （押すとき / 押すと / 押して）、切符が 出ます。',
    'Hễ ấn nút này thì vé tự động ra.',
    ['押すと', '押すとき', '押して', '押したら'],
    0,
    'Kết quả tất yếu tự động xảy ra theo quy luật máy móc dùng Vる + と.'
  ],
  [
    23,
    'choice',
    'あの 交差点を （渡るとき / 渡ると / 渡って）、まっすぐ （行くとき / 行くと / 行って）、左に さくら大学が あります。',
    'Chỉ đường: "Băng qua ngã tư kia rồi đi thẳng thì bên trái có ĐH Sakura":',
    ['渡って / 行くと', '渡ると / 行って', '渡るとき / 行くと', '渡って / 行って'],
    0,
    'Thứ tự bước đi dùng て (渡って)、mô tả mốc đích xuất hiện sau bước cuối dùng と (行くと).'
  ]
];
