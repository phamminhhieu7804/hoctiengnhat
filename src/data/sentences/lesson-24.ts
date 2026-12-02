import { buildLessonSentences } from './sentence-helper';

export const LESSON_24_SENTENCES = buildLessonSentences(24, [
  {
    o: 1,
    tag: 'くれます (Tặng cho mình)',
    vi: 'Chị Sato đã tặng hoa cho tôi.',
    hint: 'さとうさんは わたしに はなを くれました。',
    ja: '佐藤さんは私に花をくれました。',
    kana: 'さとうさんはわたしにはなをくれました。',
    exp: 'Người khác cho TÔI -> dùng くれます (không dùng あげます).'
  },
  {
    o: 2,
    tag: 'くれます (Cho gia đình mình)',
    vi: 'Anh Miller đã cho em trai tôi cái áo sơ mi.',
    hint: 'ミラーさんは おとうとに シャツを くれました。',
    ja: 'ミラーさんは弟にシャツをくれました。',
    kana: 'みらーさんはおとうとにしゃつをくれました。',
    exp: 'Người ngoài cho người nhà mình cũng dùng くれます.'
  },
  {
    o: 3,
    tag: 'Vて あげます',
    vi: 'Tôi đã sửa xe đạp giúp em trai.',
    hint: 'わたしは おとうとに じてんしゃを なおして あげました。',
    ja: '私は弟に自転車を直してあげました。',
    kana: 'わたしはおとうとにじてんしゃをなおしてあげました。',
    exp: 'Làm gì giúp người dưới/bằng vai -> Vてあげます.'
  },
  {
    o: 4,
    tag: 'Vて あげます',
    vi: 'Tôi đã giải thích tiếng Nhật cho bạn.',
    hint: 'わたしは ともだちに にほんごを せつめいして あげました。',
    ja: '私は友達に日本語を説明してあげました。',
    kana: 'わたしはともだちににほんごをせつめいしてあげました。',
    exp: '説明します -> 説明してあげました.'
  },
  {
    o: 5,
    tag: 'Vて もらいます',
    vi: 'Tôi đã được anh Yamada dạy cho chữ Kanji.',
    hint: 'わたしは やまださんに かんじを おしえて もらいました。',
    ja: '私は山田さんに漢字を教えてもらいました。',
    kana: 'わたしはやまださんにかんじをおしえてもらいました。',
    exp: 'Nhờ/được ai làm giúp -> Vてもらいます (người làm gắn に).'
  },
  {
    o: 6,
    tag: 'Vて もらいます',
    vi: 'Tôi đã được anh Santos chụp ảnh giúp.',
    hint: 'わたしは サントスさんに しゃしんを とって もらいました。',
    ja: '私はサントスさんに写真を撮ってもらいました。',
    kana: 'わたしはさんとすさんにしゃしんをとってもらいました。',
    exp: '撮ります -> 撮ってもらいました.'
  },
  {
    o: 7,
    tag: 'Vて もらいます',
    vi: 'Tôi đã được anh Miller tiễn đến tận nhà ga.',
    hint: 'わたしは ミラーさんに えきまで おくって もらいました。',
    ja: '私はミラーさんに駅まで送ってもらいました。',
    kana: 'わたしはみらーさんにえきまでおくってもらいました。',
    exp: '送ります = tiễn/đưa.'
  },
  {
    o: 8,
    tag: 'Vて くれます',
    vi: 'Cô giáo đã chỉ lỗi sai giúp tôi.',
    hint: 'せんせいが まちがいを おしえて くれました。',
    ja: '先生が間違いを教えてくれました。',
    kana: 'せんせいがまちがいをおしえてくれました。',
    exp: 'Thầy cô làm giúp mình -> くれました.'
  },
  {
    o: 9,
    tag: 'Vて くれます',
    vi: 'Bạn bè đã giúp tôi chuyển nhà.',
    hint: 'ともだちが ひっこしを てつだって くれました。',
    ja: '友達が引っ越しを手伝ってくれました。',
    kana: 'ともだちがひっこしをてつだってくれました。',
    exp: '手伝います -> 手伝ってくれました.'
  },
  {
    o: 10,
    tag: 'Vて くれます',
    vi: 'Mẹ đã gửi bánh kẹo cho tôi.',
    hint: 'ははが おかしを おくって くれました。',
    ja: '母がお菓子を送ってくれました。',
    kana: 'ははがおかしをおくってくれました。',
    exp: 'お菓子 = bánh kẹo.'
  },
  {
    o: 11,
    tag: '連れて行きます',
    vi: 'Anh Tanaka đã dẫn tôi đi tham quan chùa.',
    hint: 'たなかさんが おてらへ つれて いって くれました。',
    ja: '田中さんがお寺へ連れて行ってくれました。',
    kana: 'たなかさんがおてらへつれていってくれました。',
    exp: '連れて行きます = dẫn đi theo.'
  },
  {
    o: 12,
    tag: '案内します',
    vi: 'Tôi đã dẫn bạn đi tham quan thành phố Hà Nội.',
    hint: 'わたしは ともだちを ハノイへ あんないして あげました。',
    ja: '私は友達をハノイへ案内してあげました。',
    kana: 'わたしはともだちをはのいへあんないしてあげました。',
    exp: '案内します = hướng dẫn tham quan.'
  },
  {
    o: 13,
    tag: '紹介します',
    vi: 'Chị Kimura đã giới thiệu bạn cho tôi.',
    hint: 'きむらさんが ともだちを しょうかいして くれました。',
    ja: '木村さんが友達を紹介してくれました。',
    kana: 'きむらさんがともだちをしょうかいしてくれました。',
    exp: '紹介します = giới thiệu.'
  },
  {
    o: 14,
    tag: 'Chuẩn bị',
    vi: 'Tôi đã chuẩn bị tiệc sinh nhật giúp em gái.',
    hint: 'いもうとに たんじょうびの じゅんびを して あげました。',
    ja: '妹に誕生日の準備をしてあげました。',
    kana: 'いもうとにたんじょうびのじゅんびをしてあげました。',
    exp: '準備をします = chuẩn bị.'
  },
  {
    o: 15,
    tag: 'Tránh nhầm ～ましょうか',
    vi: 'Để tôi pha trà giúp anh nhé? (Lịch sự)',
    hint: 'おちゃを いれましょうか。',
    ja: 'お茶を入れましょうか。',
    kana: 'おちゃをいれましょうか。',
    exp: 'Dùng ～ましょうか thay vì ～てあげましょうか với người ngoài/trên.'
  }
]);
