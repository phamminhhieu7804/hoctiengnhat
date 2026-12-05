import type { JlptTrapDrill } from '../../types/curriculum';
import { buildStarList, buildTrapList } from './trap-drills-helper';

const TRAPS_S2 = buildTrapList([
  [
    'td-14-g2',
    14,
    'Bẫy Nhóm II cột い trước ます',
    'Trong các động từ cột い trước ます dưới đây, nhóm nào là NGOẠI LỆ Nhóm II (chia て giữ gốc)?',
    'Nhận diện ngoại lệ cột い trước ます của Bài 14 & N5',
    [
      'おきます・みます・います・かります・お[降]ります',
      'ききます・かきます・いそぎます・まちます',
      'はなします・かします・けします・すわります',
      'かいます・あいます・てつだいます・たちます'
    ],
    0,
    'Nhóm II ngoại lệ cột い: 起きます・見ます・います・借ります・できます・浴びます・降[お]ります・着[き]ます・足ります.'
  ],
  [
    'td-14-g3',
    14,
    'Bẫy Nhóm III không có chữ Hán & Katakana',
    'Mẹo chia động từ KHÔNG có chữ Hán: từ nào thuộc NHÓM III (kể cả đi với Katakana)?',
    'Mẹo nhận diện Nhóm III (≥3 Hiragana trước します / Katakana + をします)',
    [
      'けします (tắt) — 1 chữ Kana trước します',
      'はなします (nói) — 2 chữ Kana trước します',
      'コピーします・テニスをします・さんぽします',
      'だします (nộp/gửi) — 1 chữ Kana trước します'
    ],
    2,
    'Ghi nhớ: không chữ Hán có ≥3 chữ Hiragana trước します (さんぽします) hoặc Katakana+(を)します là Nhóm III; 1–2 chữ Kana (けします, はなします) là Nhóm I.'
  ],
  [
    'td-14-ni',
    14,
    'Bẫy Đứng/Ngồi/Đỗ xe dùng に',
    'この いす（　　）すわっても いいですか。',
    'Tôi ngồi vào chiếc ghế này có được không?',
    ['を', 'で', 'に', 'へ'],
    2,
    'Đứng đâu, ngồi đâu, vào đâu, đỗ xe đâu → nơi kết thúc/bám vị trí tĩnh phải dùng に (いすに すわります・まえに たちます・まえに とめます).'
  ],
  [
    'td-14-ga',
    14,
    'Bẫy Tự nhiên dùng が vs 電車を 降ります',
    'あっ、あめ（　　）ふっていますよ。かさを もって いきませんか。',
    'Ôi, trời đang mưa kìa!',
    ['を', 'が', 'に', 'で'],
    1,
    'Hiện tượng tự nhiên dùng が (あめが ふります Nhóm I → ふって). Phân biệt với 電車を おります (xuống xe: Nhóm II cột い + trợ từ を).'
  ],
  [
    'td-15',
    15,
    'Bẫy Hỏi nghề nghiệp・cư trú & 知っています',
    'ミラーさんの 電話番号を 知っていますか。 — いいえ、（　　）。',
    'Bạn có biết số điện thoại của anh Miller không? — Không, tôi không biết.',
    ['知っていません', '知りません', '知りませんでした', '知らないでいます'],
    1,
    'Cực bẫy JLPT: Khẳng định dùng 知っています, nhưng PHỦ ĐỊNH luôn dùng 知りません (KHÔNG dùng 知っていません).'
  ],
  [
    'td-16',
    16,
    'Bẫy Trợ từ 電車に 乗ります vs 電車を 降ります',
    'つぎの 駅で 電車（　　）おりて、地下鉄（　　）のりかえます。',
    'Xuống tàu điện ở ga tiếp theo rồi chuyển sang tàu điện ngầm.',
    ['に / を', 'を / に', 'で / に', 'を / で'],
    1,
    'Xuống phương tiện dùng を (電車を おります - Nhóm II ngoại lệ), chuyển/lên phương tiện mới dùng に (地下鉄に のりかえます).'
  ],
  [
    'td-17',
    17,
    'Bẫy Không phải làm (~なくてもいい) vs Cấm (~てはいけない)',
    'あしたは にちようび ですから、会社へ（　　）。',
    'Ngày mai là Chủ nhật nên không cần phải đến công ty cũng được.',
    [
      'いかないで ください',
      'いかなくても いいです',
      'いっては いけません',
      'いかなければ なりません'
    ],
    1,
    'Không cần thiết/không bắt buộc dùng Vない bỏ い + くても いいです.'
  ],
  [
    'td-18',
    18,
    'Bẫy Trước danh từ dùng の + まえに',
    '（　　）まえに、手を あらいます。',
    'Trước bữa ăn tôi rửa tay.',
    ['しょくじ', 'しょくじの', 'しょくじする', 'しょくじな'],
    1,
    'Danh từ + の + まえに (hoặc V辞書形 + まえに). Không nối thẳng danh từ bỏ の!'
  ],
  [
    'td-19',
    19,
    'Bẫy 〜たり〜たり + します',
    'にちようびは そうじを（　　）、せんたくを（　　）します。',
    'Chủ nhật tôi lúc thì dọn dẹp, lúc thì giặt giũ.',
    ['し / し', 'したり / したり', 'して / して', 'した / した'],
    1,
    'Thể た + り … Thể た + り します (し chia thành した → したり).'
  ],
  [
    'td-20',
    20,
    'Bẫy Thể thông thường Tính từ な & Danh từ',
    '「きのう テストは どうだった？」「ぜんぜん（　　）よ。」',
    '"Bài kiểm tra hôm qua thế nào?" "Chẳng dễ chút nào đâu."',
    ['かんたんだ', 'かんたんじゃ なかった', 'かんたんく なかった', 'かんたんない'],
    1,
    'Phủ định quá khứ thể thường của Danh từ & Tính từ な: じゃ なかった (KHÔNG có ない).'
  ],
  [
    'td-21',
    21,
    'Bẫy と思います trước danh từ/tính từ な',
    '日本は 物価が 高いが、とても（　　）と 思います。',
    'Tôi nghĩ Nhật Bản tuy vật giá cao nhưng rất an toàn/tiện lợi.',
    ['べんり', 'べんりだ', 'べんりな', 'べんりです'],
    1,
    'Thể thông thường của N/Aな trước と 思います BẮT BUỘC thêm だ (べんりだ と 思います).'
  ],
  [
    'td-22',
    22,
    'Bẫy Chủ ngữ mệnh đề bổ nghĩa dùng が',
    'これは ミラーさん（　　）つくった ケーキです。',
    'Đây là chiếc bánh mà anh Miller đã làm.',
    ['は', 'が (hoặc の)', 'を', 'へ'],
    1,
    'Chủ ngữ nằm TRONG mệnh đề bổ nghĩa cho danh từ dùng が (hoặc の), KHÔNG dùng は.'
  ],
  [
    'td-23',
    23,
    'Bẫy 辞書形 とき vs た とき',
    'くにへ（　　）とき、おみやげを かいます (mua trước khi về).',
    'Trước lúc lên đường về nước, tôi mua quà.',
    ['かえる', 'かえった', 'かえって', 'かえらない'],
    0,
    'Chưa làm hành động chính (mua quà ở Nhật trước khi về) dùng V辞書形 とき (かえる とき); đến nơi rồi mới làm dùng かえった とき.'
  ],
  [
    'td-24',
    24,
    'Bẫy くれます vs あげます vs もらいます',
    'すずきさんは わたしに コンサートの チケットを（　　）。',
    'Chị Suzuki đã tặng vé buổi hòa nhạc cho tôi.',
    ['あげました', 'くれました', 'もらいました', 'おしえました'],
    1,
    'Người ngoài (Suzuki) tặng cho TÔI (わたしに) chỉ được dùng くれます (không dùng あげます).'
  ],
  [
    'td-25',
    25,
    'Bẫy 〜ても (Cho dù) của Tính từ い・Danh từ',
    'どんなに（　　）、あきらめません。',
    'Cho dù có bận rộn thế nào đi nữa tôi cũng không bỏ cuộc.',
    ['いそがしいても', 'いそがしくても', 'いそがしでも', 'いそがしくて'],
    1,
    'Tính từ い bỏ い thêm くても (いそがしくても); Danh từ / Aな + でも.'
  ]
]);

const STARS_S2 = buildStarList([
  [
    'st-14',
    14,
    'いま ＿＿ ＿＿ ★ ＿＿ ふっています。',
    'Ngoài cửa sổ lúc này trời đang mưa to.',
    ['まどの', 'そとで', 'つよい', 'あめが'],
    2,
    'Địa điểm そとで + cụm danh từ hiện tượng tự nhiên (つよい あめ) + が ふっています'
  ],
  [
    'st-15',
    15,
    'この ＿＿ ＿＿ ★ ＿＿ いけません。',
    'Ở trong lớp học này cấm hút thuốc.',
    ['きょうしつ', 'の なかで', 'たばこを', 'すっては'],
    2,
    'Nơi chốn + たばこを すっては いけません'
  ],
  [
    'st-16',
    16,
    'しごとが ＿＿ ＿＿ ★ ＿＿ かえります。',
    'Sau khi xong việc tôi tắm vòi sen rồi mới về.',
    ['おわって', 'から、シャワーを', 'あびて', 'うちへ'],
    1,
    'V1て から + V2て + うちへ かえります'
  ],
  [
    'st-17',
    17,
    'ねつが ＿＿ ＿＿ ★ ＿＿ なりません。',
    'Vì bị sốt nên hôm nay tôi phải uống thuốc.',
    ['ありますから', 'きょうは', 'くすりを', 'のまなければ'],
    2,
    'Nguyên nhân から + thời gian + tân ngữ を + のまなければ なりません'
  ],
  [
    'st-18',
    18,
    'わたしは ＿＿ ＿＿ ★ ＿＿ できます。',
    'Tôi có thể nói một chút tiếng Nhật.',
    ['にほんごを', 'すこし', 'はなす', 'ことが'],
    2,
    'V辞書形 (はなす) + ことが できます'
  ],
  [
    'st-19',
    19,
    '冬休みに ＿＿ ＿＿ ★ ＿＿ したいです。',
    'Kỳ nghỉ đông tôi muốn đi trượt tuyết và tắm suối nước nóng.',
    ['スキーを', 'したり', 'おんせんに', 'はいったり'],
    2,
    'Vたり Vたり したいです'
  ],
  [
    'st-20',
    20,
    'あした ＿＿ ＿＿ ★ ＿＿ いかない？',
    'Ngày mai không đi ăn tối cùng tôi sao?',
    ['わたしと', 'おいしい', 'ごはんを', 'たべに'],
    2,
    'Cùng ai đó + cơm ngon + đi để ăn (たべに)'
  ],
  [
    'st-21',
    21,
    'あしたは ＿＿ ＿＿ ★ ＿＿ 思います。',
    'Tôi nghĩ ngày mai trời sẽ không mưa đâu.',
    ['あめが', 'ふらない', 'でしょう', 'と'],
    2,
    'Thể thường dự đoán (ふらない でしょう) + と 思います'
  ],
  [
    'st-22',
    22,
    'めがねを かけて ＿＿ ＿＿ ★ ＿＿ 先生です。',
    'Người đang nói chuyện cùng chúng tôi ở đằng kia là thầy giáo.',
    ['あそこで', 'わたしたちに', 'はなして', 'いる人は'],
    2,
    'Mệnh đề bổ nghĩa chia thể thông thường đặt trực tiếp trước danh từ 「いる人は」'
  ],
  [
    'st-23',
    23,
    'ボタンを ＿＿ ＿＿ ★ ＿＿ でます。',
    'Hễ bấm nút này thì tiền thừa sẽ ra.',
    ['おすと', 'すぐ', 'おつり', 'が'],
    2,
    'V辞書形 + と (điều kiện tất yếu) + kết quả'
  ],
  [
    'st-24',
    24,
    'わたしは ＿＿ ＿＿ ★ ＿＿ もらいました。',
    'Tôi đã nhờ anh Sato sửa giúp chiếc xe đạp.',
    ['さとうさんに', 'じてんしゃを', 'しゅうり', 'して'],
    2,
    'Người giúp に + vật を + Vて もらいました'
  ],
  [
    'st-25',
    25,
    'やすみが ＿＿ ＿＿ ★ ＿＿ いきたいです。',
    'Nếu có kỳ nghỉ dài tôi muốn đi du lịch châu Á.',
    ['とれたら', 'かぞくと', 'アジアへ', 'りょこうに'],
    2,
    'Điều kiện Vたら + đi cùng ai + địa điểm へ mục đích に'
  ]
]);

export const TRAP_DRILLS_S2: readonly JlptTrapDrill[] = [...TRAPS_S2, ...STARS_S2];
