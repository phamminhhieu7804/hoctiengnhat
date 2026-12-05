import type { JlptTrapDrill } from '../../types/curriculum';
import { buildStarList, buildTrapList } from './trap-drills-helper';

const TRAPS_S1 = buildTrapList([
  [
    'td-01',
    1,
    'Bẫy Danh từ + も / の',
    'ミラーさんは かいしゃいんです。グプタさん（　　）かいしゃいんです。',
    'Anh Miller là nhân viên công ty. Anh Gupta cũng là nhân viên công ty.',
    ['は', 'も', 'の', 'か'],
    1,
    'Chủ ngữ thứ hai có cùng thuộc tính dùng trợ từ も (cũng), thay thế hoàn toàn cho は.'
  ],
  [
    'td-02',
    2,
    'Bẫy この + N vs これ',
    '（　　）じしょは わたしのです。',
    'Quyển từ điển này là của tôi.',
    ['これ', 'この', 'それ', 'あれ'],
    1,
    'Trước danh từ bắt buộc dùng この/その/あの, KHÔNG dùng これ/それ/あれ.'
  ],
  [
    'td-03',
    3,
    'Bẫy おくに vs くに',
    'テレーザちゃんの おくには（　　）ですか。',
    'Đất nước của bé Teresa là ở đâu?',
    ['だれ', 'どこ', 'なに', 'いくら'],
    1,
    'Hỏi tên đất nước/quê quán/công ty trong Minna Bài 3 luôn dùng 「どこですか」 (không dùng 何).'
  ],
  [
    'td-04',
    4,
    'Bẫy に cho giờ cụ thể vs 休み',
    'きのう（　　）１０じに ねました。',
    'Hôm qua tôi đã ngủ lúc 10 giờ.',
    ['に', 'は / không dùng に', 'で', 'へ'],
    1,
    'Mốc thời gian tương đối (きょう・きのう・まいにち) KHÔNG thêm trợ từ に.'
  ],
  [
    'td-05',
    5,
    'Bẫy Ngày 4・Ngày 8 + Đếm người',
    'なんがつ（　　）に 日本へ きましたか。 — ４がつ ようかに きました。',
    'Bạn đã đến Nhật ngày mấy tháng mấy?',
    ['なんにち', 'なんじ', 'なんようび', 'いくつ'],
    0,
    'Phân biệt 4日 (よっか - mùng 4) và 8日 (ようか - mùng 8); hỏi ngày dùng なんにち.'
  ],
  [
    'td-06',
    6,
    'Bẫy なん vs なに trước động từ',
    'あした ともだちと（　　）を しますか。',
    'Ngày mai bạn sẽ làm gì với bạn bè?',
    ['なん', 'なに', 'だれ', 'どこ'],
    1,
    'Trước trợ từ を luôn đọc là なに (なにを しますか), chỉ đọc なん trước て/で/の/từ đếm.'
  ],
  [
    'td-07',
    7,
    'Bẫy Tặng nhận: 先生 に もらいます vs 先生 が くれます',
    'わたしは せんせい（　　）にほんごの ほんを もらいました。',
    'Tôi đã nhận sách tiếng Nhật từ thầy giáo.',
    ['に (hoặc から)', 'を', 'へ', 'が'],
    0,
    'Động từ nhận (もらいます) đánh dấu NGƯỜI CHO bằng に hoặc から.'
  ],
  [
    'td-08',
    8,
    'Bẫy Tính từ な bổ nghĩa cho N',
    'これは とても（　　）てちょう ですね。',
    'Đây là quyển sổ tay rất tiện lợi nhỉ.',
    ['べんり', 'べんりな', 'べんりの', 'べんりく'],
    1,
    'べんり là tính từ đuôi な (nhóm 2): trước danh từ giữ nguyên な → べんりな てちょう.'
  ],
  [
    'td-09',
    9,
    'Bẫy すき・わかります đi với が',
    'わたしは やさい（　　）きらいです。',
    'Tôi ghét rau củ.',
    ['を', 'が', 'に', 'で'],
    1,
    'Động từ/tính từ năng lực & cảm xúc (わかります・すき・きらい・じょうず) dùng が, KHÔNG dùng を.'
  ],
  [
    'td-10',
    10,
    'Bẫy います vs あります',
    'きょうしつの そとに いぬが（　　）。',
    'Bên ngoài lớp học có một con chó.',
    ['あります', 'います', 'です', 'いきます'],
    1,
    'Con chó (động vật sống tự di chuyển) dùng います, không dùng あります.'
  ],
  [
    'td-11',
    11,
    'Bẫy Đếm vật・người・thư từ',
    'つくえの うえに みかんが（　　）あります。',
    'Trên bàn có 4 quả quýt.',
    ['よんつ', 'よっつ', 'しつ', 'よにん'],
    1,
    'Đếm đồ vật nói chung từ 1–10: ひとつ・ふたつ・みっつ・よっつ (4 cái = よっつ).'
  ],
  [
    'td-12',
    12,
    'Bẫy Quá khứ Tính từ い & いい',
    'きのうの パーティーは とても（　　）。',
    'Bữa tiệc hôm qua đã rất vui / tốt.',
    ['いかったです', 'よかったです', 'いいでした', 'よくでした'],
    1,
    'いい chia quá khứ thành よかった (KHÔNG bao giờ chia いかった).'
  ],
  [
    'td-13',
    13,
    'Bẫy Mục đích Vます + に いきます',
    'こうべへ インドりょうりを（　　）いきます。',
    'Tôi đi Kobe để ăn món Ấn Độ.',
    ['たべてに', 'たべに', 'たべるに', 'たべをに'],
    1,
    'Cấu trúc mục đích: Động từ bỏ ます + に + いきます/きます/かえります → たべに いきます.'
  ]
]);

const STARS_S1 = buildStarList([
  [
    'st-01',
    1,
    'ミラーさんは ＿＿ ＿＿ ★ ＿＿ ありません。',
    'Anh Miller không phải là sinh viên đại học Sakura.',
    ['さくら', 'だいがくの', 'がくせい', 'では'],
    2,
    'Danh từ sở hữu nối với の + phủ định では ありません'
  ],
  [
    'st-02',
    2,
    'これは ＿＿ ＿＿ ★ ＿＿ です。',
    'Đây là quyển tạp chí về ô tô.',
    ['ともだちから', 'もらった', 'くるまの', 'ざっし'],
    2,
    'くるまの ざっし = tạp chí về ô tô'
  ],
  [
    'st-03',
    3,
    'すみませんが、＿＿ ＿＿ ★ ＿＿ なんがいですか。',
    'Xin lỗi, quầy giày ở tầng mấy vậy ạ?',
    ['あたらしい', 'くつの', 'うりば', 'は'],
    2,
    'Tính từ/Sở hữu bổ nghĩa trước danh từ 「くつの うりば は なんがいですか」'
  ],
  [
    'st-04',
    4,
    'まいばん ＿＿ ＿＿ ★ ＿＿ ねます。',
    'Mỗi tối tôi học từ 8 giờ đến 10 giờ rồi ngủ.',
    ['８じから', '１０じまで', 'べんきょうして', 'から'],
    2,
    'Thời gian 〜から 〜まで đặt trước động từ'
  ],
  [
    'st-05',
    5,
    'せんしゅう ＿＿ ＿＿ ★ ＿＿ いきました。',
    'Tuần trước tôi đã đi Osaka cùng với gia đình bằng Shinkansen.',
    ['かぞくと', 'しんかんせんで', 'おおさか', 'へ'],
    2,
    'かぞくと + phương tiện で + địa điểm へ いきました'
  ],
  [
    'st-06',
    6,
    'どようびに ＿＿ ＿＿ ★ ＿＿ みませんか。',
    'Thứ Bảy cùng đi xem phim với tôi ở Kyoto không?',
    ['いっしょに', 'きょうとで', 'えいが', 'を'],
    2,
    'いっしょに + địa điểm で + tân ngữ を みませんか'
  ],
  [
    'st-07',
    7,
    'わたしは ＿＿ ＿＿ ★ ＿＿ かきます。',
    'Tôi viết báo cáo bằng tiếng Nhật trên máy tính.',
    ['パソコンで', 'にほんごで', 'レポート', 'を'],
    2,
    'Công cụ パソコンで + ngôn ngữ にほんごで + レポートを かきます'
  ],
  [
    'st-08',
    8,
    'ふじさんは ＿＿ ＿＿ ★ ＿＿ やまです。',
    'Núi Phú Sĩ là ngọn núi nổi tiếng và cao nhất Nhật Bản.',
    ['たかくて', 'ゆうめいな', '日本の', 'きれいな'],
    1,
    'Tính từ い nối bằng て (たかくて) + tính từ な giữ な trước danh từ'
  ],
  [
    'st-09',
    9,
    'きのう ＿＿ ＿＿ ★ ＿＿ きませんでした。',
    'Hôm qua vì đau đầu nên tôi đã không đến công ty.',
    ['あたまが', 'いたかった', 'から、かいしゃへ', 'きょうは'],
    1,
    'Nguyên nhân いたかった から đặt trước kết quả'
  ],
  [
    'st-10',
    10,
    'ぎんこうは ＿＿ ＿＿ ★ ＿＿ あります。',
    'Ngân hàng nằm ở bên cạnh bưu điện.',
    ['ゆうびん', 'きょく', 'の', 'となりに'],
    2,
    'Danh từ 1 の Danh từ 2 vị trí に あります'
  ],
  [
    'st-11',
    11,
    'この ＿＿ ＿＿ ★ ＿＿ かかります。',
    'Từ nhà ga này đến công ty mất khoảng 30 phút bằng xe buýt.',
    ['えきから', 'バスで', '３０ぷん', 'ぐらい'],
    2,
    'Xuất phát から + phương tiện で + thời lượng ぐらい'
  ],
  [
    'st-12',
    12,
    'りょこうの ＿＿ ＿＿ ★ ＿＿ たのしかったです。',
    'Chuyến du lịch Hokkaido năm ngoái vui hơn tôi nghĩ.',
    ['なかで', 'ほっかいどう', 'が', 'いちばん'],
    2,
    'Trong số ~ で + N が いちばん ~'
  ],
  [
    'st-13',
    13,
    'ひろい ＿＿ ＿＿ ★ ＿＿ あそびに いきます。',
    'Tôi đi công viên rộng để tản bộ.',
    ['こうえん', 'へ', 'さんぽ', 'に'],
    2,
    'こうえん へ さんぽ に いきます'
  ]
]);

export const TRAP_DRILLS_S1: readonly JlptTrapDrill[] = [...TRAPS_S1, ...STARS_S1];
