import type { GrammarWbTuple } from './grammar-wb-helper';

export const GRAMMAR_WB_P2: readonly GrammarWbTuple[] = [
  [
    4,
    'particle',
    '美術館（　） 休みは 月曜日（　） 木曜日です。',
    'Ngày nghỉ của bảo tàng mỹ thuật là thứ Hai và thứ Năm.',
    ['の / と', 'は / と', 'の / や', 'に / と'],
    0,
    'Sở hữu dùng の; liệt kê hai thứ cố định dùng danh từ と danh từ.'
  ],
  [
    4,
    'particle',
    '銀行は 3時（　） 終わります。',
    'Ngân hàng đóng cửa lúc 3 giờ.',
    ['は', 'に', 'で', 'を'],
    1,
    'Mốc thời gian cụ thể xảy ra hành động dùng trợ từ に.'
  ],
  [
    4,
    'particle',
    'きのうの 晩 8時（　） 10時（　） 勉強しました。',
    'Tối hôm qua tôi học từ 8 giờ đến 10 giờ.',
    ['から / まで', 'に / まで', 'から / に', 'は / まで'],
    0,
    'Khung thời gian bắt đầu〜kết thúc dùng ～から ～まで.'
  ],
  [
    4,
    'particle',
    '毎晩（　） 11時半（　） 寝ます。',
    'Mỗi tối tôi đi ngủ lúc 11 rưỡi.',
    ['× / に', 'に / に', 'は / ×', 'から / に'],
    0,
    '毎晩 (mỗi tối) KHÔNG dùng に; mốc giờ 11時半 có に.'
  ],
  [
    4,
    'qa',
    'やまと美術館の 休みは ［　］ ですか。―水曜日です。',
    'Điền từ hỏi thứ trong tuần:',
    ['何曜日', '何時', '何日', 'いつ'],
    0,
    'Trả lời 水曜日 nên hỏi là 何曜日ですか.'
  ],
  [
    4,
    'qa',
    'おととい 休みましたか。―いいえ、（　）。',
    'Hoàn thành câu trả lời phủ định quá khứ:',
    ['休みません', '休みませんでした', '休みます', '休みました'],
    1,
    'おととい là quá khứ nên phủ định dùng ～ませんでした.'
  ],
  [
    4,
    'conjugation',
    '7:15 đọc bằng tiếng Nhật như thế nào?',
    'Chọn cách đọc giờ phút chính xác:',
    ['しちじじゅうごふん', 'ななじじゅうごふん', 'しちじじゅうごぷん', 'ななじゅうごふん'],
    0,
    '7 giờ đọc しちじ, 15 phút đọc じゅうごふん.'
  ],
  [
    4,
    'conjugation',
    '8:45 đọc bằng tiếng Nhật như thế nào?',
    'Chọn cách đọc giờ phút chính xác:',
    [
      'はちじよんじゅうごふん',
      'はちじしじゅうごふん',
      'はっじよんじゅうごふん',
      'はちじよんじゅうごぷん'
    ],
    0,
    '8 giờ = はちじ, 45 phút = よんじゅうごふん.'
  ],
  [
    5,
    'particle',
    'いつ（　） 日本（　） 来ましたか。―3月25日（　） 来ました。',
    'Bạn đến Nhật khi nào? — Đến vào ngày 25/3.',
    ['× / へ / に', 'に / へ / に', '× / で / に', 'に / に / ×'],
    0,
    'Sau いつ KHÔNG thêm に; phương hướng dùng へ; ngày cụ thể dùng に.'
  ],
  [
    5,
    'particle',
    '日曜日 どこ（　） 行きましたか。―どこ（　） 行きませんでした。',
    'Chủ nhật bạn có đi đâu không? — Không đi đâu cả.',
    ['へ / も', 'に / へ', 'へ / は', 'で / も'],
    0,
    'Nghi vấn từ + も + động từ phủ định diễn tả "không ... đâu cả".'
  ],
  [
    5,
    'particle',
    '電車（　） カリナさん（　） うち（　） 行きました。一人で（　） 行きましたか。―友達（　） 行きました。',
    'Đi tới nhà Karina bằng tàu điện, đi cùng bạn:',
    [
      'で / の / へ / × / と',
      'に / の / へ / に / と',
      'で / の / へ / で / と',
      'で / の / で / × / に'
    ],
    0,
    'Phương tiện dùng で; 一人で đã có sẵn で nên không thêm; đi cùng người dùng と.'
  ],
  [
    5,
    'qa',
    '神戸まで ［　］ ですか。―570円です。',
    'Đến Kobe hết bao nhiêu tiền?',
    ['いくら', '何時', 'いつ', 'だれ'],
    0,
    'Hỏi giá vé dùng いくら.'
  ],
  [
    5,
    'qa',
    '［　］ で 行きますか。―電車で 行きます。',
    'Đi bằng phương tiện gì?',
    ['何', 'どこ', 'いつ', 'だれ'],
    0,
    'Hỏi phương tiện dùng 何で (なんで).'
  ],
  [
    5,
    'order',
    'わたし / あした / 佐藤さん / 大阪 / 行きます',
    'Hoàn thành câu "Ngày mai tôi đi Osaka cùng anh Sato":',
    [
      'わたしは あした 佐藤さんと 大阪へ 行きます。',
      'わたしは あした 大阪と 佐藤さんへ 行きます。',
      'あした わたしに 佐藤さんと 大阪で 行きます。',
      'わたしは あした 佐藤さんに 大阪へ 行きます。'
    ],
    0,
    'Đi cùng ai dùng と; địa điểm đích dùng へ.'
  ],
  [
    5,
    'order',
    'きのうの 晩 / 駅 / 歩いて / うち / 帰ります',
    'Hoàn thành câu quá khứ "Tối qua tôi đi bộ từ ga về nhà":',
    [
      'きのうの 晩 駅から 歩いて うちへ 帰りました。',
      'きのうの 晩 駅へ 歩いて うちから 帰りました。',
      'きのうの 晩 駅で 歩いて うちに 帰ります。',
      'きのうの 晩 駅から 歩いて うちへ 帰ります。'
    ],
    0,
    'Điểm xuất phát dùng から, điểm đến dùng へ, quá khứ chia 帰りました.'
  ],
  [
    5,
    'choice',
    '3月3日 đọc chuẩn là gì?',
    'Chọn cách đọc ngày 3 tháng 3:',
    ['さんがつみっか', 'さんがつさんにち', 'さんがつよっか', 'みっかがつのさん'],
    0,
    'Mùng 3 là みっか (không đọc さんにち).'
  ],
  [
    6,
    'particle',
    'わたしは 毎朝 パン（　） 卵（　） 食べます。',
    'Mỗi sáng tôi ăn bánh mì và trứng.',
    ['と / を', 'を / と', 'も / を', 'と / が'],
    0,
    'Nối hai danh từ làm tân ngữ dùng と rồi kết thúc bằng を.'
  ],
  [
    6,
    'particle',
    'どこ（　） お花見（　） しますか。―大学（　） 庭です。',
    'Ngắm hoa ở đâu? — Ở sân trường đại học.',
    ['で / を / の', 'に / を / の', 'で / が / の', 'へ / を / に'],
    0,
    'Nơi diễn ra hành động dùng で; trực thuộc địa điểm dùng の.'
  ],
  [
    6,
    'particle',
    'けさ 何（　） 食べませんでした。',
    'Sáng nay tôi chẳng ăn gì cả.',
    ['も', 'を', 'が', 'は'],
    0,
    '何も + phủ định = không ăn gì cả (không dùng を).'
  ],
  [
    6,
    'particle',
    'きょう 3時（　） 教室（　） 日本語（　） 先生（　） 会います。',
    'Hôm nay 3 giờ gặp cô giáo tiếng Nhật ở phòng học.',
    ['に / で / の / に', 'に / に / の / を', 'で / で / の / に', 'に / で / を / に'],
    0,
    'Nơi xảy ra hành động dùng で; gặp ai đó dùng 人に 会います.'
  ],
  [
    6,
    'qa',
    'たばこを 吸いますか。―いいえ、（　）。',
    'Hoàn thành câu trả lời phủ định:',
    ['吸います', '吸いません', '吸いませんでした', '吸いました'],
    1,
    'Hỏi thói quen hiện tại → trả lời hiện tại phủ định: 吸いません.'
  ],
  [
    6,
    'qa',
    'いっしょに テニスを しませんか。―ええ、（　）。',
    'Đáp lại lời mời một cách lịch sự:',
    ['します', 'しましょう', 'しません', 'しました'],
    1,
    'Đáp lại lời rủ ～ませんか dùng ～ましょう (cùng làm nhé!).'
  ],
  [
    6,
    'qa',
    'Ａ：［　］ で 新聞を 読みますか。―Ｂ：会社で 読みます。',
    'Điền từ nghi vấn phù hợp:',
    ['どこ', 'いつ', 'なに', 'だれ'],
    0,
    'Trả lời 会社で (tại công ty) → hỏi địa điểm どこで.'
  ],
  [
    6,
    'qa',
    'Ａ：［　］ と 見ますか。―Ｂ：家族と 見ます。',
    'Điền từ hỏi "cùng với ai":',
    ['だれ', 'なん', 'どこ', 'いつ'],
    0,
    'Trả lời 家族と → hỏi だれと 見ますか.'
  ]
];
