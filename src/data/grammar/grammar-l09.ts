import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L09: readonly GrammarPoint[] = [
  {
    id: 'g9-1',
    pattern: 'N が あります / わかります',
    meaningVi: 'Có N / Hiểu N',
    explanationVi:
      'Các động từ chỉ trạng thái sở hữu (あります) và năng lực nhận thức (わかります) sử dụng trợ từ が để đánh dấu đối tượng thay vì trợ từ を.',
    examples: [
      {
        ja: 'わたしは 日本語が わかります。',
        kana: 'わたしは にほんごが わかります。',
        vi: 'Tôi hiểu tiếng Nhật.'
      },
      {
        ja: 'きょう 用事が ありますから、早く 帰ります。',
        kana: 'きょう ようじが ありますから、はやく かえります。',
        vi: 'Hôm nay tôi có việc bận nên về sớm.'
      },
      {
        ja: 'わたしは お金が あまり ありません。',
        kana: 'わたしは おかねが あまり ありません。',
        vi: 'Tôi không có nhiều tiền lắm.'
      }
    ],
    drill: {
      promptJa: 'ミラーさんは ひらがなと カタカナ（　） わかります。',
      promptVi: 'Anh Miller hiểu được chữ Hiragana và Katakana.',
      options: ['を', 'が', 'に', 'で'],
      correctIndex: 1,
      hintVi: 'Động từ わかります (hiểu) và あります (có) luôn đi với trợ từ が.'
    }
  },
  {
    id: 'g9-2',
    pattern: 'N が 好きです / 嫌いです / 上手です / 下手です',
    meaningVi: 'Thích / Ghét / Giỏi / Kém N',
    explanationVi:
      'Những tính từ diễn tả sở thích (好き・嫌い) và năng lực (上手・下手) đều đi với trợ từ が ở đối tượng được đánh giá.',
    examples: [
      {
        ja: 'わたしは イタリア料理が 好きです。',
        kana: 'わたしは いたりありょうりが すきです。',
        vi: 'Tôi thích món ăn Ý.'
      },
      {
        ja: 'カリナさんは 絵が 上手です。',
        kana: 'かりなさんは えが じょうずです。',
        vi: 'Chị Karina vẽ tranh giỏi.'
      },
      {
        ja: 'わたしは 歌が 下手ですが、カラオケが 好きです。',
        kana: 'わたしは うたが へたですが、からおけが すきです。',
        vi: 'Tôi hát dở nhưng thích đi karaoke.'
      }
    ],
    drill: {
      promptJa: 'ワンさんは 野球（　） とても 上手です。',
      promptVi: 'Anh Wang chơi bóng chày rất giỏi.',
      options: ['を', 'で', 'が', 'に'],
      correctIndex: 2,
      hintVi: 'Các tính từ chỉ sở thích/năng lực (好き・嫌い・上手・下手) luôn gắn が.'
    }
  },
  {
    id: 'g9-3',
    pattern: 'どんな N (Hỏi tên cụ thể trong nhóm)',
    meaningVi: 'N loại nào / cụ thể là N nào',
    explanationVi:
      'Ngoài hỏi tính chất bằng tính từ (Bài 8), どんな N còn dùng khi muốn người nghe nêu ra tên cụ thể của một sự vật thuộc phạm trù rộng (thích môn thể thao nào, thích nhạc gì).',
    examples: [
      {
        ja: 'どんな スポーツが 好きですか。― サッカーが 好きです。',
        kana: 'どんな すぽーつが すきですか。― さっかーが すきです。',
        vi: 'Bạn thích môn thể thao nào? — Tôi thích bóng đá.'
      },
      {
        ja: 'どんな 音楽を よく 聞きますか。― クラシックを 聞きます。',
        kana: 'どんな おんがくを よく ききますか。― くらしっくを ききます。',
        vi: 'Bạn hay nghe loại nhạc nào? — Tôi nghe nhạc cổ điển.'
      },
      {
        ja: 'どんな 映画が 好きですか。― アクション映画が 好きです。',
        kana: 'どんな えいがが すきですか。― あくしょんえいがが すきです。',
        vi: 'Bạn thích loại phim nào? — Tôi thích phim hành động.'
      }
    ],
    drill: {
      promptJa: '（　） 日本料理が 好きですか。― てんぷらが 好きです。',
      promptVi: 'Bạn thích món Nhật nào? — Tôi thích món Tempura.',
      options: ['どう', 'どんな', 'いくら', 'いくつ'],
      correctIndex: 1,
      hintVi: 'Hỏi loại cụ thể thuộc một phạm trù (món Nhật, thể thao, nhạc) dùng どんな + N.'
    }
  },
  {
    id: 'g9-4',
    pattern: 'Phó từ chỉ mức độ & số lượng',
    meaningVi: 'よく / だいたい / たくさん / 少し / あまり / 全然',
    explanationVi:
      'Mức độ: よく (rõ/nhiều), だいたい (đại khái), 少し (một ít), あまり (+ phủ định: không mấy), 全然 (+ phủ định: hoàn toàn không). Số lượng: たくさん (nhiều), 少し (ít), あまり / 全然 (+ phủ định).',
    examples: [
      {
        ja: '漢字が あまり わかりません。',
        kana: 'かんじが あまり わかりません。',
        vi: 'Tôi không hiểu chữ Hán lắm.'
      },
      {
        ja: 'お金が 全然 ありません。',
        kana: 'おかねが ぜんぜん ありません。',
        vi: 'Tôi hoàn toàn không có tiền.'
      },
      {
        ja: '英語が だいたい わかります。',
        kana: 'えいごが だいたい わかります。',
        vi: 'Tôi hiểu đại khái tiếng Anh.'
      }
    ],
    drill: {
      promptJa: 'わたしは フランス語が 全然 （　）。',
      promptVi: 'Tôi hoàn toàn không hiểu tiếng Pháp.',
      options: ['わかります', 'わかりました', 'わかりません', 'すきです'],
      correctIndex: 2,
      hintVi: 'Phó từ 全然 (hoàn toàn không) và あまり bắt buộc đi với động/tính từ phủ định.'
    }
  },
  {
    id: 'g9-5',
    pattern: 'Mệnh đề 1 から、Mệnh đề 2',
    meaningVi: 'Vì Mệnh đề 1 nên Mệnh đề 2',
    explanationVi:
      'Trợ từ nối から đặt cuối mệnh đề 1 để giải thích nguyên nhân dẫn đến kết quả hoặc hành động ở mệnh đề 2. Nếu chỉ trả lời riêng lý do thì kết thúc bằng 〜から です.',
    examples: [
      {
        ja: '時間が ありませんから、新聞を 読みません。',
        kana: 'じかんが ありませんから、しんぶんを よみません。',
        vi: 'Vì không có thời gian nên tôi không đọc báo.'
      },
      {
        ja: 'あした 試験が ありますから、今晩 勉強します。',
        kana: 'あした しけんが ありますから、こんばん べんきょうします。',
        vi: 'Vì ngày mai có kỳ thi nên tối nay tôi học bài.'
      },
      {
        ja: '寒いから、コーヒーを 飲みます。',
        kana: 'さむいから、こーひーを のみます。',
        vi: 'Vì trời lạnh nên tôi uống cà phê.'
      }
    ],
    drill: {
      promptJa: '熱が あります（　）、きょう 会社を 休みます。',
      promptVi: 'Vì bị sốt nên hôm nay tôi xin nghỉ làm.',
      options: ['が', 'から', 'まで', 'に'],
      correctIndex: 1,
      hintVi: 'Đặt から ngay sau vế nguyên nhân để nối sang vế kết quả.'
    }
  },
  {
    id: 'g9-6',
    pattern: 'どうして 〜か',
    meaningVi: 'Tại sao lại ...? (Hỏi lý do)',
    explanationVi:
      'Nghi vấn từ どうして dùng ở đầu câu để hỏi nguyên nhân. Câu trả lời luôn kết thúc bằng から (hoặc から です).',
    examples: [
      {
        ja: 'どうして きのう 早く 帰りましたか。― 用事が ありましたから。',
        kana: 'どうして きのう はやく かえりましたか。― ようじが ありましたから。',
        vi: 'Tại sao hôm qua bạn về sớm? — Vì tôi có việc bận.'
      },
      {
        ja: 'どうして 日本語を 勉強しますか。― 日本の 会社で 働きたいから。',
        kana: 'どうして にほんごを べんきょうしますか。― にほんの かいしゃで はたらきたいから。',
        vi: 'Tại sao bạn học tiếng Nhật? — Vì tôi muốn làm việc ở công ty Nhật.'
      },
      {
        ja: 'どうして コンサートへ 行きませんか。― 時間が ありませんから。',
        kana: 'どうして こんさーとへ いきませんか。― じかんが ありませんから。',
        vi: 'Tại sao bạn không đi xem hòa nhạc? — Vì không có thời gian.'
      }
    ],
    drill: {
      promptJa: '（　）きのう パーティーに 来ませんでしたか。― ちょっと 病気でしたから。',
      promptVi: 'Tại sao hôm qua anh không đến bữa tiệc? — Vì tôi hơi ốm.',
      options: ['どう', 'どうして', 'どちら', 'どれ'],
      correctIndex: 1,
      hintVi: 'Hỏi lý do/nguyên nhân luôn dùng nghi vấn từ どうして.'
    }
  }
];
