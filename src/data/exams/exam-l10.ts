import { buildLessonExamPair, ch, fl, kj } from './exams-helper';

export const EXAM_L10 = [
  ...buildLessonExamPair(
    10,
    'Tồn tại (います・あります) & Vị trí',
    [
      fl(
        'e10-1-1',
        'Phần A',
        'あそこに 銀行（　） あります。',
        ['が'],
        'Địa điểm に Vật が あります.'
      ),
      ch(
        'e10-1-2',
        'Phần A',
        'あそこに 男の 人が （　）。',
        ['あります', 'います', 'です', 'します'],
        1,
        'Con người và động vật dùng います.',
        'imasu-arimasu'
      ),
      fl(
        'e10-1-3',
        'Phần A',
        'ミラーさんは 今 会議室（　） います。',
        ['に'],
        'Vị trí tồn tại của います/あります dùng に (không dùng で).',
        'ni-de'
      ),
      ch(
        'e10-1-4',
        'Phần A',
        '机の上に ノート（　） ペンなど が あります。',
        ['と', 'や', 'の', 'へ'],
        1,
        'Liệt kê đại diện + など dùng や.'
      ),
      fl(
        'e10-1-5',
        'Phần A',
        '本屋は パン屋と 花屋の （　） に あります。',
        ['あいだ', '間'],
        'Giữa A và B là AとBの あいだ.'
      ),
      ch(
        'e10-1-6',
        'Phần B',
        'Trong 庭に 猫が います, tại sao dùng います mà không dùng あります?',
        ['Vì sân có cây', 'Vì mèo là động vật có sự sống', 'Vì có nhiều con', 'Vì ở ngoài trời'],
        1,
        'Động vật tự di chuyển dùng います.'
      ),
      ch(
        'e10-1-7',
        'Phần B',
        'Cây thông (木) và Bông hoa (花) dùng động từ tồn tại nào?',
        ['います', 'あります', 'Cả hai', 'Không dùng'],
        1,
        'Thực vật không tự di chuyển nên dùng あります.'
      ),
      ch(
        'e10-1-8',
        'Phần B',
        'いすの 下 (した) nghĩa là:',
        ['trên ghế', 'dưới ghế', 'cạnh ghế', 'sau ghế'],
        1,
        'した = phía dưới.'
      ),
      ch(
        'e10-1-9',
        'Phần B',
        '郵便局の 隣 (となり) nghĩa là:',
        ['bên cạnh bưu điện', 'đối diện', 'gần', 'phía trước'],
        0,
        'となり = bên cạnh.'
      ),
      fl(
        'e10-1-10',
        'Phần B',
        'Đọc 冷蔵庫 (tủ lạnh) bằng Hiragana:',
        ['れいぞうこ'],
        '冷蔵庫 = れいぞうこ.',
        'Gõ Hiragana'
      )
    ],
    [
      kj('e10-2-1', 'Phần A', '喫茶店', ['きっさてん'], ['quán cà phê'], '喫茶店 = きっさてん.'),
      kj('e10-2-2', 'Phần A', '本屋', ['ほんや'], ['hiệu sách'], '本屋 = ほんや.'),
      kj('e10-2-3', 'Phần A', '公園', ['こうえん'], ['công viên'], '公園 = こうえん.'),
      kj('e10-2-4', 'Phần A', '後ろ', ['うしろ'], ['phía sau'], '後ろ = うしろ.'),
      kj('e10-2-5', 'Phần A', '近く', ['ちかく'], ['ở gần'], '近く = ちかく.'),
      ch(
        'e10-2-6',
        'Phần B',
        'Câu nào dùng sai trợ từ?',
        [
          '部屋の 中に 犬が います。',
          '食堂で 佐藤さんが います。',
          '駅の 前に タクシーが あります。',
          '兄は 東京に います。'
        ],
        1,
        'Động từ tồn tại います dùng に.',
        'ni-de'
      ),
      ch(
        'e10-2-7',
        'Phần B',
        'コンビニ là từ viết tắt của:',
        ['cửa hàng tiện lợi', 'siêu thị lớn', 'nhà thuốc', 'bến xe buýt'],
        0,
        'Convenience store.'
      ),
      ch(
        'e10-2-8',
        'Phần B',
        'Đếm tầng hay ngăn kệ gia vị dùng:',
        ['いちだんめ', 'いっかい', 'ひとつ', 'いちまい'],
        0,
        '一段目 / 一番上 (ngăn thứ nhất).'
      ),
      ch(
        'e10-2-9',
        'Phần B',
        '男の子 (おとこのこ) nghĩa là:',
        ['bé trai', 'bé gái', 'bố', 'anh trai'],
        0,
        'Bé trai = 男の子.'
      ),
      fl(
        'e10-2-10',
        'Phần B',
        'Gõ "Có ai không?" (だれか いますか):',
        ['だれかいますか', '誰かいますか'],
        'だれか いますか.',
        'Gõ tiếng Nhật'
      )
    ]
  )
];
