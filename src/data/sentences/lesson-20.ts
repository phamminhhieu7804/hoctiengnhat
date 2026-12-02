import { buildLessonSentences } from './sentence-helper';

export const LESSON_20_SENTENCES = buildLessonSentences(20, [
  {
    o: 1,
    tag: 'Thể thông thường (Động từ)',
    vi: 'Ngày mai cậu có đến Tokyo không? (Thân mật)',
    hint: 'あした とうきょうへ いく？',
    ja: '明日東京へ行く？',
    kana: 'あしたとうきょうへいく？',
    exp: 'Câu hỏi thể thông thường bỏ か, dùng thể từ điển.'
  },
  {
    o: 2,
    tag: 'Trả lời thân mật',
    vi: 'Ừ, tớ đi. / Không, tớ không đi.',
    hint: 'うん、いく。／ううん、いかない。',
    ja: 'うん、行く。',
    kana: 'うん、いく。',
    alt: ['ううん、行かない。'],
    exp: 'うん = vâng/ừ; ううん = không.'
  },
  {
    o: 3,
    tag: 'Thể thông thường quá khứ',
    vi: 'Hôm qua cậu có xem tivi không?',
    hint: 'きのう テレビを みた？',
    ja: '昨日テレビを見た？',
    kana: 'きのうてれびをみた？',
    exp: '見ました -> 見た.'
  },
  {
    o: 4,
    tag: 'Thể thông thường quá khứ phủ định',
    vi: 'Không, hôm qua tớ không làm gì cả.',
    hint: 'ううん、きのう なにも しなかった。',
    ja: 'ううん、昨日何もしなかった。',
    kana: 'ううん、きのうなにもしなかった。',
    exp: 'しませんでした -> しなかった.'
  },
  {
    o: 5,
    tag: 'Tính từ い (Bỏ です)',
    vi: 'Bài thi hôm qua khó lắm không?',
    hint: 'きのうの しけん、むずかしかった？',
    ja: '昨日の試験、難しかった？',
    kana: 'きのうのしけん、むずかしかった？',
    exp: 'Tính từ い chỉ cần bỏ です.'
  },
  {
    o: 6,
    tag: 'Tính từ い phủ định',
    vi: 'Không, chẳng đắt lắm đâu.',
    hint: 'ううん、あまり たかくない。',
    ja: 'ううん、あまり高くない。',
    kana: 'ううん、あまりたかくない。',
    exp: '高くないです -> 高くない.'
  },
  {
    o: 7,
    tag: 'Tính từ な (Hỏi bỏ だ)',
    vi: 'Tuần sau cậu có rảnh không?',
    hint: 'らいしゅう ひま？',
    ja: '来週暇？',
    kana: 'らいしゅうひま？',
    exp: 'Khi hỏi bằng N hoặc A-な ở thể thông thường thì BỎ だ!'
  },
  {
    o: 8,
    tag: 'Tính từ な (Khẳng định có だ)',
    vi: 'Ừ, rảnh đấy.',
    hint: 'うん、ひまだよ。',
    ja: 'うん、暇だよ。',
    kana: 'うん、ひまだよ。',
    exp: 'Câu trần thuật N/A-な thay です bằng だ (+ よ).'
  },
  {
    o: 9,
    tag: 'Danh từ quá khứ',
    vi: 'Hôm kia trời mưa à?',
    hint: 'おととい あめだった？',
    ja: '一昨日雨だった？',
    kana: 'おとといあめだった？',
    exp: 'でした -> だった.'
  },
  {
    o: 10,
    tag: 'Danh từ quá khứ phủ định',
    vi: 'Không, hôm kia không phải là ngày nghỉ.',
    hint: 'ううん、おとといは やすみじゃなかった。',
    ja: 'ううん、一昨日は休みじゃなかった。',
    kana: 'ううん、おとといはやすみじゃなかった。',
    exp: 'じゃありませんでした -> じゃなかった.'
  },
  {
    o: 11,
    tag: 'Nhóm I 要ります',
    vi: 'Cậu có cần từ điển không?',
    hint: 'じしょ、いる？',
    ja: '辞書、要る？',
    kana: 'じしょ、いる？',
    exp: '要ります (cần) là nhóm I -> 要る.'
  },
  {
    o: 12,
    tag: 'Tìm hiểu',
    vi: 'Bây giờ tớ đang tra cứu từ mới.',
    hint: 'いま あたらしい ことばを しらべて いる。',
    ja: '今新しい言葉を調べている。',
    kana: 'いまあたらしいことばをしらべている。',
    exp: '調べています -> 調べている.'
  },
  {
    o: 13,
    tag: 'Sửa chữa',
    vi: 'Tớ phải đi sửa cái xe đạp.',
    hint: 'じてんしゃを しゅうりしなければ ならない。',
    ja: '自転車を修理しなければならない。',
    kana: 'じてんしゃをしゅうりしなければならない。',
    exp: 'なりません -> ならない.'
  },
  {
    o: 14,
    tag: 'Thể thông thường của muốn',
    vi: 'Cậu có muốn uống bia không?',
    hint: 'ビール、のみたい？',
    ja: 'ビール、飲みたい？',
    kana: 'びーる、のみたい？',
    exp: '飲みたいです -> 飲みたい.'
  },
  {
    o: 15,
    tag: 'Nếu cậu thích',
    vi: 'Nếu được thì cùng đi với bọn mình nhé.',
    hint: 'よかったら、いっしょに いかない？',
    ja: 'よかったら、一緒に行かない？',
    kana: 'よかったら、いっしょにいかない？',
    exp: 'よかったら = nếu tiện/nếu thích.'
  }
]);
