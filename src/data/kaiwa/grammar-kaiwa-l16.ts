import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';
import { CURATED_GRAMMAR_KAIWA_L16_B } from './grammar-kaiwa-l16-part2';

const CURATED_GRAMMAR_KAIWA_L16_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g16-1': buildKaiwaEntry({
    grammarId: 'g16-1',
    lessonId: 16,
    situationVi: 'Kể chuỗi hoạt động cuối tuần và tối nay',
    turns: [
      [
        '山田',
        'A',
        'ミラーさん、きのう 何を しましたか。',
        'みらーさん、きのう なにを しましたか。',
        'Anh Miller, hôm qua anh làm gì thế?'
      ],
      [
        'ミラー',
        'B',
        '友達に 会って、映画を 見て、一緒に 食事しました。',
        'ともだちに あって、えいがを みて、いっしょに しょくじしました。',
        'Tôi gặp bạn, xem phim rồi ăn cơm cùng nhau.',
        '会って、映画を 見て'
      ],
      [
        '山田',
        'A',
        '楽しそうですね。今日は これから どう しますか。',
        'たのしそうですね。きょうは これから どう しますか。',
        'Nghe vui nhỉ. Giờ xong việc anh tính làm gì?'
      ],
      [
        'ミラー',
        'B',
        '家へ 帰って、シャワーを 浴びて、ゆっくり 寝ます。',
        'いえへ かえって、しゃわーを あびて、ゆっくり ねます。',
        'Tôi về nhà, tắm vòi sen rồi ngủ thoải mái.',
        '帰って、シャワーを 浴びて'
      ]
    ],
    substitutions: [
      '朝 起きて、ジョギングして、シャワーを 浴びます',
      '京都へ 行って、お寺を 見て、写真を 撮ります',
      '電車に 乗って、新聞を 読んで、会社へ 行きます'
    ],
    replyJa: 'きのうの 夜、うちへ 帰って 何を しましたか。',
    replyVi: 'Tối qua sau khi về nhà bạn đã làm những gì?',
    ideas: [
      [
        'ごはん→シャワー→寝る',
        'ごはんを 食べて、シャワーを 浴びて、寝ました。',
        'ごはんを たべて、しゃわーを あびて、ねました。',
        'Tôi ăn cơm, tắm rồi đi ngủ.'
      ],
      [
        '勉強→音楽→寝る',
        '勉強して、音楽を 聞いて、寝ました。',
        'べんきょうして、おんがくを きいて、ねました。',
        'Tôi học bài, nghe nhạc rồi đi ngủ.'
      ]
    ],
    tipVi: 'Các hành động nối bằng thể て; thì quá khứ/hiện tại quyết định ở động từ cuối cùng.'
  }),
  'g16-2': buildKaiwaEntry({
    grammarId: 'g16-2',
    lessonId: 16,
    situationVi: 'Nhận xét về khách sạn và thành phố vừa đi du lịch',
    turns: [
      [
        'カリナ',
        'A',
        '京都の ホテルは どうでしたか。',
        'きょうとの ほてるは どうでしたか。',
        'Khách sạn ở Kyoto thế nào?'
      ],
      [
        'サントス',
        'B',
        '部屋が 広くて、駅からも 近くて、とても よかったです。',
        'へやが ひろくて、えきからも ちかくて、とても よかったです。',
        'Phòng rộng, lại gần ga nữa nên rất ổn.',
        '広くて、駅からも 近くて'
      ],
      [
        'カリナ',
        'A',
        'それは いいですね。奈良にも 行きましたか。',
        'それは いいですね。ならにも いきましたか。',
        'Thích thật. Anh có ghé Nara không?'
      ],
      [
        'サントス',
        'B',
        'ええ。奈良は 静かで、きれいな 町でしたよ。',
        'ええ。ならは しずかで、きれいな まちでしたよ。',
        'Có. Nara là thành phố yên tĩnh và đẹp lắm.',
        '静かで、きれいな'
      ]
    ],
    substitutions: ['若くて、元気です', 'インドネシア人で、学生です', '頭が よくて、親切です'],
    replyJa: 'あなたの 住んで いる 町は どんな 町ですか。',
    replyVi: 'Thành phố bạn đang sống là nơi như thế nào?',
    ideas: [
      [
        'にぎやか＋便利',
        'にぎやかで、便利な 町です。',
        'にぎやかで、べんりな まちです。',
        'Là thành phố nhộn nhịp và tiện lợi.'
      ],
      [
        '大きい＋きれい',
        '大きくて、きれいな 町です。',
        'おおきくて、きれいな まちです。',
        'Là thành phố lớn và đẹp.'
      ]
    ],
    tipVi:
      'Tính từ い → くて (riêng いい → よくて); tính từ な/N → で khi hai vế cùng chiều ý nghĩa.'
  }),
  'g16-3': buildKaiwaEntry({
    grammarId: 'g16-3',
    lessonId: 16,
    situationVi: 'Hẹn giờ đi ăn tối sau khi hoàn thành công việc',
    turns: [
      [
        '佐藤',
        'A',
        '田中さん、今日 一緒に 食事に 行きませんか。',
        'たなかさん、きょう いっしょに しょくじに いきませんか。',
        'Anh Tanaka, hôm nay cùng đi ăn tối không?'
      ],
      [
        '田中',
        'B',
        'いいですね！でも、この 仕事が 終わってから 行きます。',
        'いいですね！でも、この しごとが おわってから いきます。',
        'Được đấy! Nhưng xong việc này rồi tôi mới đi được.',
        '終わってから'
      ],
      [
        '佐藤',
        'A',
        '分かりました。何時ごろ 終わりますか。',
        'わかりました。なんじごろ おわりますか。',
        'Tôi hiểu rồi. Khoảng mấy giờ thì xong thế?'
      ],
      [
        '田中',
        'B',
        '6時ごろです。終わってから 電話しますね。',
        'ろくじごろです。おわってから でんわしますね。',
        'Khoảng 6 giờ. Xong rồi tôi gọi cho anh nhé.',
        '終わってから'
      ]
    ],
    substitutions: [
      '昼ごはんを 食べてから、行きます',
      'よく 考えてから、決めます',
      '国へ 帰ってから、働きます'
    ],
    replyJa: '今晩 寝る 前に、何を してから 寝ますか。',
    replyVi: 'Tối nay bạn làm xong việc gì rồi mới đi ngủ?',
    ideas: [
      [
        'シャワーを 浴びる',
        'シャワーを 浴びてから、寝ます。',
        'しゃわーを あびてから、ねます。',
        'Tắm xong rồi tôi mới đi ngủ.'
      ],
      [
        '日記を 書く',
        '日記を 書いてから、寝ます。',
        'にっきを かいてから、ねます。',
        'Viết nhật ký xong rồi mới đi ngủ.'
      ]
    ],
    tipVi: 'V1てから、V2 nhấn mạnh V1 phải kết thúc trọn vẹn rồi mới làm V2 (chỉ nối 2 hành động).'
  })
};

export const CURATED_GRAMMAR_KAIWA_L16: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L16_A,
  ...CURATED_GRAMMAR_KAIWA_L16_B
};
