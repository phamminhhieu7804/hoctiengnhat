import { buildLessonSentences } from './sentence-helper';

export const LESSON_21_SENTENCES = buildLessonSentences(21, [
  {
    o: 1,
    tag: 'と思います (Động từ)',
    vi: 'Tôi nghĩ ngày mai trời sẽ mưa.',
    hint: 'あした あめが ふると おもいます。',
    ja: '明日雨が降ると思います。',
    kana: 'あしたあめがふるとおもいます。',
    exp: 'Thể thông thường + と思います.'
  },
  {
    o: 2,
    tag: 'と思います (Phủ định bên trong)',
    vi: 'Tôi nghĩ anh Miller sẽ không đến.',
    hint: 'ミラーさんは こないと おもいます。',
    ja: 'ミラーさんは来ないと思います。',
    kana: 'みらーさんはこないとおもいます。',
    exp: 'Dự đoán phủ định chia ở vế trước と.'
  },
  {
    o: 3,
    tag: 'と思います (Tính từ い)',
    vi: 'Tôi nghĩ vật giá ở Nhật Bản đắt.',
    hint: 'にほんの ぶっかは たかいと おもいます。',
    ja: '日本の物価は高いと思います。',
    kana: 'にほんのぶっかはたかいとおもいます。',
    exp: 'Tính từ い giữ nguyên trước と.'
  },
  {
    o: 4,
    tag: 'と思います (Danh từ/A-な có だ)',
    vi: 'Tôi nghĩ giao thông ở Tokyo rất tiện lợi.',
    hint: 'とうきょうの こうつうは べんりだと おもいます。',
    ja: '東京の交通は便利だと思います。',
    kana: 'とうきょうのこうつうはべんりだとおもいます。',
    exp: 'Danh từ/A-な BẮT BUỘC có だ trước と!'
  },
  {
    o: 5,
    tag: 'と思います (Danh từ + だ)',
    vi: 'Tôi nghĩ đây là cơ hội tốt.',
    hint: 'これは いい チャンスだと おもいます。',
    ja: 'これはいいチャンスだと思います。',
    kana: 'これはいいちゃんすだとおもいます。',
    exp: 'Danh từ + だ + と思います.'
  },
  {
    o: 6,
    tag: 'Hỏi ý kiến',
    vi: 'Bạn nghĩ sao về nước Nhật?',
    hint: 'にほんに ついて どう おもいますか。',
    ja: '日本についてどう思いますか。',
    kana: 'にほんについてどうおもいますか。',
    exp: '～について どう思いますか = nghĩ sao về...'
  },
  {
    o: 7,
    tag: 'Đồng tình',
    vi: 'Vâng, tôi cũng nghĩ như vậy.',
    hint: 'ええ、わたしも そう おもいます。',
    ja: 'ええ、私もそう思います。',
    kana: 'ええ、わたしもそうおもいます。',
    exp: 'そう思います (không thêm と sau そう).'
  },
  {
    o: 8,
    tag: 'と言いました (Trích dẫn)',
    vi: 'Anh Yamada đã nói là tuần sau sẽ đi công tác.',
    hint: 'やまださんは らいしゅう しゅっちょうすると いいました。',
    ja: '山田さんは来週出張すると言いました。',
    kana: 'やまださんはらいしゅうしゅっちょうするといいました。',
    exp: 'Gián tiếp: Thể thông thường + と言いました.'
  },
  {
    o: 9,
    tag: 'と言いました (Nguyên văn)',
    vi: 'Trước khi ngủ hãy nói "Chúc ngủ ngon".',
    hint: 'ねる まえに、「おやすみなさい」と いいます。',
    ja: '寝る前に、「おやすみなさい」と言います。',
    kana: 'ねるまえに、「おやすみなさい」といいます。',
    exp: 'Trích dẫn nguyên văn đặt trong dấu 「」.'
  },
  {
    o: 10,
    tag: '～でしょう？',
    vi: 'Ngày mai là ngày nghỉ phải không nhỉ?',
    hint: 'あしたは やすみでしょう？',
    ja: '明日は休みでしょう？',
    kana: 'あしたはやすみでしょう？',
    exp: 'Xác nhận sự đồng tình; N/A-な bỏ だ trước でしょう？.'
  },
  {
    o: 11,
    tag: '～でしょう？ (Tính từ い)',
    vi: 'Mùa hè ở Nhật nóng lắm phải không nhỉ?',
    hint: 'にほんの なつは あついでしょう？',
    ja: '日本の夏は暑いでしょう？',
    kana: 'にほんのなつはあついでしょう？',
    exp: '暑い + でしょう？.'
  },
  {
    o: 12,
    tag: 'Phát biểu ý kiến',
    vi: 'Tôi đã phát biểu ý kiến của mình tại cuộc họp.',
    hint: 'かいぎで わたしの いけんを いいました。',
    ja: '会議で私の意見を言いました。',
    kana: 'かいぎでわたしのいけんをいいました。',
    exp: 'Nơi diễn ra cuộc họp dùng で.'
  },
  {
    o: 13,
    tag: 'Có ích',
    vi: 'Từ điển này rất hữu ích cho việc học.',
    hint: 'この じしょは べんきょうに やくにたちます。',
    ja: 'この辞書は勉強に役に立ちます。',
    kana: 'このじしょはべんきょうにやくにたちます。',
    exp: '役に立ちます = có ích.'
  },
  {
    o: 14,
    tag: 'Thắng thua',
    vi: 'Tôi nghĩ đội Nhật sẽ thắng.',
    hint: 'にほんが かつと おもいます。',
    ja: '日本が勝つと思います。',
    kana: 'にほんがかつとおもいます。',
    exp: '勝ちます -> 勝つ.'
  },
  {
    o: 15,
    tag: 'Bất tiện',
    vi: 'Không có ô tô thì hơi bất tiện nhỉ.',
    hint: 'くるまが ないと すこし ふべんでしょう。',
    ja: '車がないと少し不便でしょう。',
    kana: 'くるまがないとすこしふべんでしょう。',
    exp: '不便 = bất tiện.'
  }
]);
