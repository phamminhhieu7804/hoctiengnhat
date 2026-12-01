import { buildLessonSentences } from './sentence-helper';

export const LESSON_09_SENTENCES = buildLessonSentences(9, [
  {
    o: 1,
    tag: 'N が 好きです',
    vi: 'Tôi thích món ăn Nhật Bản.',
    hint: 'にほん の りょうり が すき です。',
    ja: '私は日本の料理が好きです。',
    kana: 'わたしはにほんのりょうりがすきです。',
    alt: ['日本の料理が好きです'],
    exp: 'Tính từ 好き/嫌い/上手/下手 dùng trợ từ が đánh dấu đối tượng.'
  },
  {
    o: 2,
    tag: 'N が 嫌いです',
    vi: 'Tôi không thích thể thao lắm.',
    hint: 'スポーツ は あまり すき じゃありません / きらい です。',
    ja: '私はスポーツが嫌いです。',
    kana: 'わたしはスポーツがきらいです。',
    alt: ['スポーツが嫌いです', 'スポーツはあまり好きじゃありません'],
    exp: '嫌いです (ghét) đi với trợ từ が.'
  },
  {
    o: 3,
    tag: 'N が 上手です',
    vi: 'Chị Sato hát (bài hát) rất hay/giỏi.',
    hint: 'さとうさん は うた が じょうず です。',
    ja: '佐藤さんは歌が上手です。',
    kana: 'さとうさんはうたがじょうずです。',
    alt: ['佐藤さんは歌がとても上手です'],
    exp: 'Năng lực giỏi về môn/lĩnh vực nào dùng N が 上手です.'
  },
  {
    o: 4,
    tag: 'N が 下手です',
    vi: 'Tôi vẽ tranh kém.',
    hint: 'わたし は え が へた です。',
    ja: '私は絵が下手です。',
    kana: 'わたしはえがへたです。',
    alt: ['絵が下手です'],
    exp: '下手 (へた) là kém, đi với trợ từ が (không dùng cho người trên).'
  },
  {
    o: 5,
    tag: 'N が わかります',
    vi: 'Tôi hiểu đại khái tiếng Nhật.',
    hint: 'にほんご が だいたい わかります。',
    ja: '日本語がだいたいわかります。',
    kana: 'にほんごがだいたいわかります。',
    alt: ['私は日本語がだいたいわかります'],
    exp: 'Động từ わかります (hiểu) đi với trợ từ が; だいたい = đại khái.'
  },
  {
    o: 6,
    tag: 'よく / 少し / 全然',
    vi: 'Tôi hoàn toàn không hiểu chữ Hán.',
    hint: 'かんじ が ぜんぜん わかりません。',
    ja: '漢字が全然わかりません。',
    kana: 'かんじがぜんぜんわかりません。',
    alt: ['私は漢字が全然わかりません'],
    exp: '全然 (ぜんぜん) luôn đi với thể phủ định để nhấn mạnh "hoàn toàn không".'
  },
  {
    o: 7,
    tag: 'よく / たくさん',
    vi: 'Tôi hiểu rõ chữ Hiragana và Katakana.',
    hint: 'ひらがな と かたかな が よく わかります。',
    ja: 'ひらがなとカタカナがよくわかります。',
    kana: 'ひらがなとかたかながよくわかります。',
    alt: ['ひらがなとかたかながよくわかります'],
    exp: 'よく đi với động từ わかります mang nghĩa hiểu rõ.'
  },
  {
    o: 8,
    tag: 'N が あります (Sở hữu)',
    vi: 'Tôi có một ít tiền lẻ.',
    hint: 'こまかい おかね が すこし あります。',
    ja: '細かいお金が少しあります。',
    kana: 'こまかいおかねがすこしあります。',
    alt: ['私は細かいお金が少しあります'],
    exp: 'Trạng thái sở hữu vật/thời gian dùng N が あります.'
  },
  {
    o: 9,
    tag: 'N が あります (Sở hữu)',
    vi: 'Hôm nay tôi có việc bận nên về sớm.',
    hint: 'きょう は ようじ が あります から、はやく かえります。',
    ja: '今日は用事がありますから、早く帰ります。',
    kana: 'きょうはようじがありますから、はやくかえります。',
    alt: ['きょう用事がありますから早く帰ります'],
    exp: 'Mệnh đề nguyên nhân + から、+ kết quả.'
  },
  {
    o: 10,
    tag: '〜から、〜 (Vì... nên...)',
    vi: 'Vì không có thời gian nên tôi không đọc báo.',
    hint: 'じかん が ありません から、しんぶん を よみません。',
    ja: '時間がありませんから、新聞を読みません。',
    kana: 'じかんがありませんから、しんぶんをよみません。',
    alt: ['時間がないから新聞を読みません'],
    exp: 'から đứng sau mệnh đề nguyên nhân.'
  },
  {
    o: 11,
    tag: 'どうして〜か',
    vi: 'Tại sao hôm qua bạn đã không đi hòa nhạc? — Vì có cuộc hẹn với bạn.',
    hint: 'どうして きのう コンサート へ いきませんでしたか。ともだち と やくそく が ありました から。',
    ja: 'どうして昨日コンサートへ行きませんでしたか。友達と約束がありましたから。',
    kana: 'どうしてきのうコンサートへいきませんでしたか。ともだちとやくそくがありましたから。',
    alt: ['どうしてきのうコンサートに行きませんでしたか友達と約束がありましたから'],
    exp: 'Câu hỏi lý do dùng どうして; khi trả lời thêm から ở cuối câu.'
  },
  {
    o: 12,
    tag: 'Sở thích âm nhạc',
    vi: 'Tôi thích nhạc cổ điển và nhạc jazz.',
    hint: 'クラシック と ジャズ が すき です。',
    ja: 'クラシックとジャズが好きです。',
    kana: 'クラシックとジャズが好きです。',
    alt: ['クラシックとジャズがすきです', '私はクラシックとジャズが好きです'],
    exp: 'Dùng と liệt kê hai danh từ thích.'
  },
  {
    o: 13,
    tag: 'Sở thích & Du lịch',
    vi: 'Chồng tôi (nói với người khác) thích bóng chày và du lịch.',
    hint: 'おっと/しゅじん は やきゅう と りょこう が すき です。',
    ja: '主人は野球と旅行が好きです。',
    kana: 'しゅじんはやきゅうとりょこうがすきです。',
    alt: ['夫は野球と旅行が好きです'],
    exp: 'Nói về chồng mình với người ngoài dùng 主人 (しゅじん) hoặc 夫 (おっと).'
  },
  {
    o: 14,
    tag: 'Gia đình người khác',
    vi: 'Vợ của anh Yamada thích Kabuki phải không?',
    hint: 'やまださん の おくさん は かぶき が すき ですか。',
    ja: '山田さんの奥さんは歌舞伎が好きですか。',
    kana: 'やまださんのおくさんはかぶきがすきですか。',
    alt: [],
    exp: 'Vợ người khác gọi tôn kính là 奥さん.'
  },
  {
    o: 15,
    tag: 'アルバイト / たくさん',
    vi: 'Tôi không có nhiều tiền nên làm thêm.',
    hint: 'おかね が たくさん ありません から、アルバイト を します。',
    ja: 'お金がたくさんありませんから、アルバイトをします。',
    kana: 'おかねがたくさんありませんから、アルバイトをします。',
    alt: [],
    exp: 'アルバイトをします là đi làm thêm.'
  }
]);
