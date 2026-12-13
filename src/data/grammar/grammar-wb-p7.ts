import type { GrammarWbTuple } from './grammar-wb-helper';

export const GRAMMAR_WB_P7: readonly GrammarWbTuple[] = [
  [
    19,
    'choice',
    'Ａ：相撲を （見ます→みた） ことが ありますか。―Ｂ：いいえ、（一度 / なかなか / 一度も） ありません。',
    'Bạn đã từng xem Sumo chưa? — Chưa từng một lần nào.',
    ['一度も', '一度', 'なかなか', '初めて'],
    0,
    'Không một lần nào đi với phủ định dùng 一度も (いちども) ありません.'
  ],
  [
    19,
    'choice',
    'Ａ：この 果物を 食べた ことが ありますか。―Ｂ：いいえ、（なかなか / 初めて / 一度も） です。',
    'Bạn ăn loại quả này bao giờ chưa? — Chưa, đây là lần đầu.',
    ['初めて', '一度も', 'なかなか', 'もう'],
    0,
    'Bày tỏ lần đầu tiên làm điều gì dùng 初めてです (はじめてです).'
  ],
  [
    19,
    'conjugation',
    '次の 日曜日は うちで 本を （　） り、テレビを （　） り したいです。',
    'Chủ nhật tới tôi muốn đọc sách, xem TV ở nhà.',
    ['読んだ / 見た', '読んで / 見て', '読む / 見る', '読ん / 見'],
    0,
    'Mẫu liệt kê hành động ～たり ～たり します dùng Thể た + り: 読んだり、見たり.'
  ],
  [
    19,
    'conjugation',
    '毎日 日本語の ＣＤを （　） り、漢字を （　） り しなければ なりません。',
    'Mỗi ngày phải nghe CD tiếng Nhật, viết chữ Hán...',
    ['聞いた / 書いた', '聞い / 書い', '聞いて / 書いて', '聞く / 書く'],
    0,
    '聞きます → 聞いた; 書きます → 書いた → 聞いたり、書いたり.'
  ],
  [
    19,
    'conjugation',
    '熱が ありますから、シャワーを （　） り、おふろに （　） り しないで ください。',
    'Bị sốt nên đừng tắm vòi sen hay ngâm bồn.',
    ['浴びた / 入った', '浴びて / 入って', '浴びる / 入る', '浴び / 入り'],
    0,
    '浴びます (Nhóm II) → 浴びたり; 入ります (Nhóm I) → 入ったり.'
  ],
  [
    19,
    'conjugation',
    '太郎ちゃんは （大きい → ～） なりましたね。',
    'Bé Taro lớn lên nhiều rồi nhỉ.',
    ['大きく', '大きい', '大きくに', '大きいに'],
    0,
    'Biến đổi tính từ đuôi い + なります: bỏ い → く (大きくなりました).'
  ],
  [
    19,
    'choice',
    '昼は にぎやかですが、夜は （特に / とても / もうすぐ） 静かに なりますよ。',
    'Ban ngày nhộn nhịp nhưng ban đêm trở nên rất yên tĩnh.',
    ['とても', '特に', 'もうすぐ', 'なかなか'],
    0,
    'Hội thoại SGK chuẩn trên hình 4: 夜は とても 静かに なりますよ.'
  ],
  [
    19,
    'choice',
    '（なかなか / だんだん / もうすぐ） 上手に なりません。',
    'Mãi mà không giỏi lên được.',
    ['なかなか', 'だんだん', 'もうすぐ', 'ぜひ'],
    0,
    'Phủ định 「～ません」 thể hiện sự sốt ruột/khó đạt dùng なかなか.'
  ],
  [
    20,
    'conjugation',
    '英語が わかる？ ―ううん、（　）。',
    'Đưa câu trả lời sang Thể thông thường (普通形):',
    ['わからない', 'わかりません', 'わからなかった', 'わからないです'],
    0,
    'Hội thoại thân mật (ううん): わかります → わからない.'
  ],
  [
    20,
    'conjugation',
    '山田さんに 会った？ ―ううん、（　）。',
    'Đã gặp anh Yamada chưa? — Chưa, không gặp.',
    ['会わなかった', '会いませんでした', '会わない', '会った'],
    0,
    'Quá khứ phủ định thể thông thường: 会いませんでした → 会わなかった.'
  ],
  [
    20,
    'conjugation',
    'きのうは 休みだった？ ―ううん、（　）。',
    'Hôm qua có nghỉ không? — Không, không phải ngày nghỉ.',
    ['休みじゃ なかった', '休みじゃ ありません', '休みなかった', '休みじゃ ない'],
    0,
    'Danh từ quá khứ phủ định thể thông thường: ～じゃ なかった.'
  ],
  [
    20,
    'conjugation',
    '天気は よかった？ ―ううん、あまり （　）。',
    'Thời tiết có đẹp không? — Không, không đẹp lắm.',
    ['よくなかった', 'いいじゃなかった', 'よくない', 'よかった'],
    0,
    'い tính từ いい → よくない → quá khứ phủ định là よくなかった!'
  ],
  [
    20,
    'conjugation',
    'パスポートを 持って 行かなければ ならない？ ―ううん、（　）。',
    'Phải mang theo hộ chiếu à? — Không, không cần mang theo đâu.',
    [
      '持って 行かなくても いい',
      '持って 行かなければ ならない',
      '持って 行かなくて',
      '持って 行かない'
    ],
    0,
    '～なくてもいいです bỏ です thành ～なくてもいい.'
  ],
  [
    20,
    'conjugation',
    '変換 Thể thông thường của 「待って いませんでした」 là gì?',
    'Đổi câu lịch sự sang Thể thông thường:',
    ['待っていなかった', '待っていない', '待たなかった', '待った'],
    0,
    'いませんでした → いなかった (待っていなかった).'
  ],
  [
    20,
    'conjugation',
    'Đổi sang thể thông thường: 「修理します」 / 「要ります」 / 「あります」:',
    'Chọn cặp thể từ điển + thể ない chuẩn:',
    [
      '修理する / 要らない / ない',
      '修理した / 要る / ある',
      '修理する / 要る / ある',
      '修理しない / 要らない / あらない'
    ],
    2,
    'Cả 3 là hiện tại khẳng định → Thể từ điển: 修理する・要る・ある (nếu phủ định thì ありません→ない!).'
  ],
  [
    20,
    'qa',
    '誕生日に 何を （　）？ ―何も もらわなかった。',
    'Hoàn thành câu hỏi thân mật:',
    ['もらった', 'もらいますか', 'もらわない', 'もらう'],
    0,
    'Trả lời quá khứ 「もらわなかった」 nên hỏi quá khứ thân mật 「もらった？」.'
  ],
  [
    21,
    'qa',
    'ここは （　） が ちょっと 不便です。',
    'Chọn danh từ phù hợp với 「不便です」:',
    ['交通', '物価', 'デザイン', 'ニュース'],
    0,
    'Giao thông bất tiện: 交通が 不便です.'
  ],
  [
    21,
    'conjugation',
    '松本さんは 何時ごろ 来ますか。―10時ごろ （　） と 思います。',
    'Chắc anh Matsumoto đến lúc khoảng 10 giờ.',
    ['来る', '来ます', '来た', '来て'],
    0,
    'Trước と思います luôn dùng Thể thông thường (普通形): 来ます → 来る.'
  ],
  [
    21,
    'conjugation',
    '図書館は きょう 休みですか。―いいえ、（　） と 思います。',
    'Không, tôi nghĩ hôm nay thư viện không nghỉ đâu.',
    ['休みじゃ ない', '休みじゃ ありません', '休みない', '休みだ'],
    0,
    'Danh từ phủ định trước と思います dùng 休みじゃない (KHÔNG có だ).'
  ],
  [
    21,
    'conjugation',
    '部長は もう これを 読みましたか。―ええ、もう （　） と 思います。',
    'Vâng, tôi nghĩ trưởng phòng đã đọc cái này rồi.',
    ['読んだ', '読みます', '読む', '読んで'],
    0,
    'Quá khứ khẳng định trước と思います dùng Vた: 読んだ.'
  ],
  [
    21,
    'conjugation',
    '試験は 難しかったですか。―いいえ、そんなに （　） と 思います。',
    'Không, tôi nghĩ kỳ thi không khó đến thế đâu.',
    ['難しくなかった', '難しいじゃなかった', '難しくない', '難しかった'],
    0,
    'Thì quá khứ giữ ở vế trước と思います: 難しくなかったと思います.'
  ],
  [
    21,
    'conjugation',
    'Ｅ：レポートを 書かなければ なりません。→ Ｔường thuật lại câu nói của E:',
    'Chuyển sang câu gián tiếp với と言いました:',
    [
      'Ｅさんは レポートを 書かなければ ならないと 言いました。',
      'Ｅさんは レポートを 書かなければ なりませんと 言いました。',
      'Ｅさんは レポートを 書くと 言いました。',
      'Ｅさんは レポートを 書いたと 言いました。'
    ],
    0,
    'Chuyển なりません sang thể thông thường ならない + と言いました.'
  ],
  [
    21,
    'choice',
    'タワポンさんは （ぜひ / きっと / ずっと） 大学に 入ることが できると 思います。',
    'Chọn phó từ nhấn mạnh suy đoán chắc chắn với ～と思います:',
    ['きっと', 'ぜひ', 'ずっと', 'そんなに'],
    0,
    '「きっと ～と思います」 = chắc chắn là... (ぜひ dùng với câu yêu cầu/mong muốn).'
  ],
  [
    21,
    'conjugation',
    'カリナさんは （　） でしょう？ ―ええ、留学生です。',
    'Xác nhận thông tin với ～でしょう？:',
    ['留学生', '留学生だ', '留学生な', '留学生です'],
    0,
    'Danh từ / tính từ な trước でしょう KHÔNG dùng だ: 留学生でしょう？.'
  ]
];
