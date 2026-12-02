import { buildLessonSentences } from './sentence-helper';

export const LESSON_16_SENTENCES = buildLessonSentences(16, [
  {
    o: 1,
    tag: 'V1て、V2 (Trình tự)',
    vi: 'Sáng tôi dậy, đánh răng rồi ăn sáng.',
    hint: 'あさ おきて、はを みがいて、あさごはんを たべます。',
    ja: '朝起きて、歯を磨いて、朝ごはんを食べます。',
    kana: 'あさおきて、はをみがいて、あさごはんをたべます。',
    exp: 'Chuỗi hành động liên tiếp nối bằng thể て.'
  },
  {
    o: 2,
    tag: 'V1てから、V2',
    vi: 'Sau khi làm xong bài tập tôi mới đi ngủ.',
    hint: 'しゅくだいを してから、ねます。',
    ja: '宿題をしてから、寝ます。',
    kana: 'しゅくだいをしてから、ねます。',
    exp: 'V1てから V2 nhấn mạnh xong V1 rồi mới làm V2.'
  },
  {
    o: 3,
    tag: 'V1てから、V2',
    vi: 'Sau khi ăn cơm xong tôi đi uống trà.',
    hint: 'ごはんを たべてから、おちゃを のみに いきます。',
    ja: 'ご飯を食べてから、お茶を飲みに行きます。',
    kana: 'ごはんをたべてから、おちゃをのみにいきます。',
    exp: '食べてから = sau khi ăn.'
  },
  {
    o: 4,
    tag: '電車に乗ります (に)',
    vi: 'Tôi lên tàu ở ga Osaka.',
    hint: 'おおさかえきで でんしゃに のります。',
    ja: '大阪駅で電車に乗ります。',
    kana: 'おおさかえきででんしゃにのります。',
    exp: 'Lên phương tiện dùng に 乗ります.'
  },
  {
    o: 5,
    tag: '電車を降ります (を)',
    vi: 'Tôi xuống tàu ở ga Kyoto.',
    hint: 'きょうとえきで でんしゃを おります。',
    ja: '京都駅で電車を降ります。',
    kana: 'きょうとえきででんしゃをおります。',
    exp: 'Xuống phương tiện dùng を 降ります.'
  },
  {
    o: 6,
    tag: 'Nối tính từ い (くて)',
    vi: 'Căn phòng này sáng sủa và rộng rãi.',
    hint: 'この へやは あかるくて、ひろいです。',
    ja: 'この部屋は明るくて、広いです。',
    kana: 'このへやはあかるくて、ひろいです。',
    exp: 'Tính từ い bỏ い thêm くて.'
  },
  {
    o: 7,
    tag: 'Nối いい -> よくて',
    vi: 'Anh ấy vừa thông minh vừa đẹp trai.',
    hint: 'かれは あたまが よくて、ハンサムです。',
    ja: '彼は頭がよくて、ハンサムです。',
    kana: 'かれはあたまがよくて、はんさむです。',
    exp: 'いい nối câu thành よくて.'
  },
  {
    o: 8,
    tag: 'Nối tính từ な (で)',
    vi: 'Chị Karina xinh đẹp và tốt bụng.',
    hint: 'カリナさんは きれいで、しんせつです。',
    ja: 'カリナさんはきれいで、親切です。',
    kana: 'かりなさんはきれいで、しんせつです。',
    exp: 'きれい là tính từ な nên nối bằng で.'
  },
  {
    o: 9,
    tag: 'Nối danh từ (で)',
    vi: 'Anh Miller là người Mỹ và là nhân viên IMC.',
    hint: 'ミラーさんは アメリカじんで、IMCの しゃいんです。',
    ja: 'ミラーさんはアメリカ人で、IMCの社員です。',
    kana: 'みらーさんはあめりかじんで、いーえむしーのしゃいんです。',
    exp: 'Danh từ nối câu bằng で.'
  },
  {
    o: 10,
    tag: 'N1は N2が A',
    vi: 'Thành phố Nara thức ăn ngon và yên tĩnh.',
    hint: 'ならは たべものが おいしくて、しずかです。',
    ja: '奈良は食べ物がおいしくて、静かです。',
    kana: 'ならはたべものがおいしくて、しずかです。',
    exp: 'Miêu tả bộ phận/khía cạnh của chủ đề dùng N1は N2が.'
  },
  {
    o: 11,
    tag: 'N1は N2が A',
    vi: 'Anh Maria có mái tóc dài.',
    hint: 'マリアさんは かみが ながいです。',
    ja: 'マリアさんは髪が長いです。',
    kana: 'まりあさんはかみがながいです。',
    exp: 'Đặc điểm ngoại hình dùng Nが.'
  },
  {
    o: 12,
    tag: 'どうやって',
    vi: 'Đi đến sân bay bằng cách nào vậy?',
    hint: 'くうこうまで どうやって いきますか。',
    ja: '空港までどうやって行きますか。',
    kana: 'くうこうまでどうやっていきますか。',
    exp: 'Hỏi phương thức/cách làm dùng どうやって.'
  },
  {
    o: 13,
    tag: 'どの N (Từ 3 trở lên)',
    vi: 'Cặp của anh Santos là cái nào thế?',
    hint: 'サントスさんの かばんは どれですか。',
    ja: 'サントスさんのかばんはどれですか。',
    kana: 'さんとすさんのかばんはどれですか。',
    exp: 'どれ dùng cho 3 đối tượng trở lên.'
  },
  {
    o: 14,
    tag: 'V1て V2て',
    vi: 'Hôm qua tôi tắm vòi sen rồi đi ngủ.',
    hint: 'きのう シャワーを あびて、ねました。',
    ja: '昨日シャワーを浴びて、寝ました。',
    kana: 'きのうしゃわーをあびて、ねました。',
    exp: '浴びます -> 浴びて.'
  },
  {
    o: 15,
    tag: 'ATM rút tiền',
    vi: 'Cho thẻ vào rồi nhấn mã PIN.',
    hint: 'カードを いれて、あんしょうばんごうを おします。',
    ja: 'カードを入れて、暗証番号を押します。',
    kana: 'かーどをいれて、あんしょうばんごうをおします。',
    exp: '入れます -> 入れて.'
  }
]);
