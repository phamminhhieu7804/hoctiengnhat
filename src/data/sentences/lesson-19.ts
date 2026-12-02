import { buildLessonSentences } from './sentence-helper';

export const LESSON_19_SENTENCES = buildLessonSentences(19, [
  {
    o: 1,
    tag: 'Vた ことが あります',
    vi: 'Tôi đã từng leo núi Phú Sĩ.',
    hint: 'わたしは ふじさんに のぼった ことが あります。',
    ja: '私は富士山に登ったことがあります。',
    kana: 'わたしはふじさんにのぼったことがあります。',
    exp: 'Trải nghiệm từng làm ít nhất một lần: Vた ことがあります.'
  },
  {
    o: 2,
    tag: 'Vた ことが あります',
    vi: 'Bạn đã từng xem đấu vật Sumo chưa?',
    hint: 'すもうを みた ことが ありますか。',
    ja: '相撲を見たことがありますか。',
    kana: 'すもうをみたことがありますか。',
    exp: '見ます -> 見た + ことがありますか.'
  },
  {
    o: 3,
    tag: 'Vた ことが ありません',
    vi: 'Tôi chưa từng ăn món Natto lần nào cả.',
    hint: 'なっとうを いちども たべた ことが ありません。',
    ja: '納豆を一度も食べたことがありません。',
    kana: 'なっとうをいちどもたべたことがありません。',
    exp: '一度も + Vたことがありません = chưa từng dù chỉ 1 lần.'
  },
  {
    o: 4,
    tag: 'Vた ことが あります',
    vi: 'Tôi đã từng trọ ở khách sạn kiểu Nhật (Ryokan).',
    hint: 'りょかんに とまった ことが あります。',
    ja: '旅館に泊まったことがあります。',
    kana: 'りょかんにとまったことがあります。',
    exp: '泊まります -> 泊まった.'
  },
  {
    o: 5,
    tag: 'Vたり、Vたり します',
    vi: 'Ngày nghỉ tôi dọn dẹp phòng rồi giặt giũ.',
    hint: 'やすみの ひは へやを そうじしたり、せんたくしたり します。',
    ja: '休みの日は部屋を掃除したり、洗濯したりします。',
    kana: 'やすみのひはへやをそうじしたり、せんたくしたりします。',
    exp: 'Liệt kê hành động tiêu biểu dùng VたりVたりします.'
  },
  {
    o: 6,
    tag: 'Vたり、Vたり します',
    vi: 'Hôm qua tôi đã uống rượu và hát karaoke.',
    hint: 'きのう おさけを のんだり、カラオケで うたったり しました。',
    ja: '昨日お酒を飲んだり、カラオケで歌ったりしました。',
    kana: 'きのうおさけをのんだり、からおけでうたったりしました。',
    exp: 'Thì quá khứ chia ở động từ cuối しました.'
  },
  {
    o: 7,
    tag: 'A-く なります',
    vi: 'Trời đã ấm dần lên rồi.',
    hint: 'だんだん あたたかく なりました。',
    ja: 'だんだん暖かくなりました。',
    kana: 'だんだんあたたかくなりました。',
    exp: 'Tính từ い bỏ い + く なります.'
  },
  {
    o: 8,
    tag: 'A-く なります (いい)',
    vi: 'Tiếng Nhật của anh đã giỏi lên nhiều rồi nhỉ.',
    hint: 'にほんごが じょうずに なりましたね。',
    ja: '日本語が上手になりましたね。',
    kana: 'にほんごがじょうずになりましたね。',
    exp: '上手 (tính từ な) + に なります.'
  },
  {
    o: 9,
    tag: 'N に なります',
    vi: 'Em trai tôi năm sau sẽ trở thành giáo viên.',
    hint: 'おとうとは らいねん きょうしに なります。',
    ja: '弟は来年教師になります。',
    kana: 'おとうとはらいねんきょうしになります。',
    exp: 'Danh từ + に なります.'
  },
  {
    o: 10,
    tag: 'N に なります (Thời gian)',
    vi: 'Đã đến 5 giờ rồi.',
    hint: 'もう ５じに なりました。',
    ja: 'もう５時になりました。',
    kana: 'もうごじになりました。',
    exp: 'Chuyển sang mốc thời gian/mùa cũng dùng に なります.'
  },
  {
    o: 11,
    tag: 'A-く なります',
    vi: 'Cơ thể tôi đã khỏe hơn rất nhiều.',
    hint: 'からだの ちょうしが ずいぶん よく なりました。',
    ja: '体の調子がずいぶん良くなりました。',
    kana: 'からだのちょうしがずいぶんよくなりました。',
    exp: 'いい -> よく なります.'
  },
  {
    o: 12,
    tag: 'Vたり したいです',
    vi: 'Mùa hè tôi muốn đi bơi và leo núi.',
    hint: 'なつやすみは およいだり、やまに のぼったり したいです。',
    ja: '夏休みは泳いだり、山に登ったりしたいです。',
    kana: 'なつやすみはおよいだり、やまにのぼったりしたいです。',
    exp: 'Có thể kết thúc たり bằng したいです.'
  },
  {
    o: 13,
    tag: 'Vた ことが あります',
    vi: 'Tôi đã từng làm rơi ví tiền.',
    hint: 'さいふを なくした ことが あります。',
    ja: '財布をなくしたことがあります。',
    kana: 'さいふをなくしたことがあります。',
    exp: 'なくします -> なくした.'
  },
  {
    o: 14,
    tag: 'Thể た',
    vi: 'Vì buồn ngủ nên tôi đi ngủ sớm.',
    hint: 'ねむいですから、はやく ねます。',
    ja: '眠いですから、早く寝ます。',
    kana: 'ねむいですから、はやくねます。',
    exp: '眠い là tính từ đuôi い.'
  },
  {
    o: 15,
    tag: 'Đừng quá sức',
    vi: 'Xin đừng làm việc quá sức.',
    hint: 'むりを しないで ください。',
    ja: '無理をしないでください。',
    kana: 'むりをしないでください。',
    exp: '無理をします -> 無理をしないでください.'
  }
]);
