import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L18: readonly GrammarPoint[] = [
  {
    id: 'g18-1',
    pattern: 'Thể nguyên dạng / Thể từ điển (Vる)',
    meaningVi: 'Cách chuyển động từ sang thể nguyên mẫu tra từ điển',
    explanationVi:
      '• Công dụng: Thể từ điển (Vる) là dạng gốc dùng để tra từ điển và lắp vào mẫu Vることができます (có thể), 趣味はVること (sở thích), Vる前に (trước khi).\n• Nhóm I (đổi chữ đứng trước ます từ cột い sang cột う cùng hàng): き → く (書きます→かく); ぎ → ぐ (泳ぎます→およぐ); し → す (話します→はなす); ち → つ (待ちます→まつ); み/び/に → む/ぶ/ぬ (飲みます→のむ); り → る (帰ります→かえる); い → う (買います→かう).\n• Nhóm II: Chỉ cần bỏ ます rồi gắn る (VD: 食べます → たべる; ngoại lệ cột い: 見ます → みる, 借ります → かりる, できます → できる).\n• Nhóm III: します → する (VD: 運転します → うんてんする); きます(来ます) → くる (đọc là くる).',
    examples: [
      {
        ja: '読みます → 読む / 買います → 買う / 待ちます → 待つ',
        kana: 'よみます → よむ / かいます → かう / まちます → まつ',
        vi: 'Nhóm I đổi cột い sang cột う (ち → つ).'
      },
      {
        ja: '見ます → 見る / 食べます → 食べる / 覚えます → 覚える',
        kana: 'みます → みる / たべます → たべる / おぼえます → おぼえる',
        vi: 'Nhóm II bỏ ます + る.'
      },
      {
        ja: '来ます（きます） → 来る（くる） / します → する',
        kana: 'きます → くる / します → する',
        vi: 'Nhóm III là くる và する.'
      }
    ],
    drill: {
      promptJa: 'Thể từ điển đúng của 「運転します」「泳ぎます」「借ります」 lần lượt là:',
      promptVi: 'Luyện chuyển cả 3 nhóm về thể từ điển Vる.',
      options: [
        'うんてんする / およぐ / かりる',
        'うんてんしる / およぐ / かる',
        'うんてんする / およぎる / かりる',
        'うんてんす / およぐ / かりる'
      ],
      correctIndex: 0,
      hintVi: 'Nhóm III 運転します → 運転する; Nhóm I 泳ぎます → 泳ぐ; Nhóm II 借ります → 借りる.'
    }
  },
  {
    id: 'g18-2',
    pattern: 'N / Vる こと が できます',
    meaningVi: 'Có thể làm N / Có thể làm V',
    explanationVi:
      'Biểu thị năng lực cá nhân (biết bơi, nói được ngoại ngữ) hoặc điều kiện khách quan cho phép (đổi tiền ở ngân hàng, trả bằng thẻ). Vる được danh từ hóa bằng こと.',
    examples: [
      {
        ja: 'ミラーさんは 漢字を 読む こと が できます。',
        kana: 'みらーさんは かんじを よむ こと が できます。',
        vi: 'Anh Miller có thể đọc được chữ Hán.'
      },
      {
        ja: 'カードで 払う こと が できますか。',
        kana: 'かーどで はらう こと が できますか。',
        vi: 'Có thể thanh toán bằng thẻ được không?'
      },
      {
        ja: 'わたしは ピアノを 弾く こと が できます。',
        kana: 'わたしは ぴあのを ひく こと が できます。',
        vi: 'Tôi có thể chơi đàn piano.'
      }
    ],
    drill: {
      promptJa: 'サントスさんは 日本語で 手紙を （　） が できます。',
      promptVi: 'Anh Santos có thể viết thư bằng tiếng Nhật.',
      options: ['書いて こと', '書く こと', '書きます こと', '書いた こと'],
      correctIndex: 1,
      hintVi: 'Trước ことが できます bắt buộc dùng thể từ điển Vる (書くこと).'
    }
  },
  {
    id: 'g18-3',
    pattern: 'わたしの 趣味は N / Vること です',
    meaningVi: 'Sở thích của tôi là N / là việc làm V',
    explanationVi:
      'Danh từ hóa động từ bằng Vること để giới thiệu sở thích một cách cụ thể (chụp ảnh, sưu tầm tem, nghe nhạc...).',
    examples: [
      {
        ja: 'わたしの 趣味は 写真を 撮る こと です。',
        kana: 'わたしの しゅみは しゃしんを とる こと です。',
        vi: 'Sở thích của tôi là chụp ảnh.'
      },
      {
        ja: 'わたしの 趣味は 古い 切手を 集める こと です。',
        kana: 'わたしの しゅみは ふるい きってを あつめる こと です。',
        vi: 'Sở thích của tôi là sưu tầm tem cũ.'
      },
      {
        ja: '趣味は 旅行です。いろいろな 国へ 行きたいです。',
        kana: 'しゅみは りょこうです。いろいろな くにへ いきたいです。',
        vi: 'Sở thích của tôi là du lịch. Tôi muốn đi nhiều nước khác nhau.'
      }
    ],
    drill: {
      promptJa: 'ミラーさんの 趣味は 映画を （　）です。',
      promptVi: 'Sở thích của anh Miller là xem phim.',
      options: ['見ること', '見るもの', '見てこと', '見ましたこと'],
      correctIndex: 0,
      hintVi: 'Danh từ hóa cụm động từ làm vị ngữ sở thích dùng V(từ điển) + こと.'
    }
  },
  {
    id: 'g18-4',
    pattern: 'V1る / Nの / Khoảng thời gian + 前に、V2',
    meaningVi: 'Trước khi làm V1 / Trước N / Cách đây [khoảng thời gian]',
    explanationVi:
      'Diễn tả hành động V2 xảy ra trước mốc V1 hoặc danh từ N. V1 LUÔN chia ở thể nguyên dạng Vる bất kể V2 là hiện tại hay quá khứ; với danh từ dùng Nの 前に; với khoảng thời gian không cần の.',
    examples: [
      {
        ja: '寝る 前に、日記を 書きます。',
        kana: 'ねる まえに、にっきを かきます。',
        vi: 'Trước khi đi ngủ, tôi viết nhật ký.'
      },
      {
        ja: '日本へ 来る 前に、日本語を 勉強しました。',
        kana: 'にほんへ くる まえに、にほんごを べんきょうしました。',
        vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.'
      },
      {
        ja: '食事の 前に、手を 洗います。/ 3年前に 結婚しました。',
        kana: 'しょくじの まえに、てを あらいます。/ さんねんまえに けっこんしました。',
        vi: 'Trước bữa ăn tôi rửa tay. / Tôi đã kết hôn cách đây 3 năm.'
      }
    ],
    drill: {
      promptJa: 'きのう 寝る（　）、歯を みがきました。',
      promptVi: 'Hôm qua trước khi đi ngủ, tôi đã đánh răng.',
      options: ['まえに / 寝る', '寝て / まえに', '寝た / まえに', '寝ます / まえに'],
      correctIndex: 0,
      hintVi:
        'Dù hành động chính đã xảy ra ở quá khứ, động từ trước 前に luôn chia ở thể từ điển Vる.'
    }
  },
  {
    id: 'g18-5',
    pattern: 'なかなか (+ Thể phủ định)',
    meaningVi: 'Mãi mà không / Khó mà... như mong đợi',
    explanationVi:
      'Phó từ なかなか đi kèm động từ phủ định để diễn đạt sự việc không diễn ra dễ dàng hay nhanh chóng như người nói kỳ vọng.',
    examples: [
      {
        ja: '日本では なかなか 馬を 見る ことが できません。',
        kana: 'にほんでは なかなか うまを みる ことが できません。',
        vi: 'Ở Nhật Bản khó mà thấy được ngựa.'
      },
      {
        ja: '漢字を なかなか 覚える ことが できません。',
        kana: 'かんじを なかなか おぼえる ことが できません。',
        vi: 'Chữ Hán mãi mà tôi không thể nhớ được.'
      },
      {
        ja: 'バスが なかなか 来ませんね。',
        kana: 'ばすが なかなか きませんね。',
        vi: 'Xe buýt mãi mà chưa đến nhỉ.'
      }
    ],
    drill: {
      promptJa: '日本語の 新聞は 難しいですから、（　） 読む ことが できません。',
      promptVi: 'Báo tiếng Nhật khó nên mãi tôi vẫn khó mà đọc được.',
      options: ['ぜひ', 'なかなか', 'いちばん', 'もう'],
      correctIndex: 1,
      hintVi: 'Đi với thể phủ định để diễn tả điều gì mãi khó thực hiện dùng なかなか.'
    }
  },
  {
    id: 'g18-6',
    pattern: 'ぜひ',
    meaningVi: 'Nhất định / Rất mong muốn',
    explanationVi:
      'Phó từ nhấn mạnh nguyện vọng thiết tha của người nói (thường đi với 〜たいです) hoặc lời mời nhiệt tình (〜てください).',
    examples: [
      {
        ja: 'ぜひ 北海道へ 行きたいです。',
        kana: 'ぜひ ほっかいどうへ いきたいです。',
        vi: 'Tôi nhất định muốn đi Hokkaido.'
      },
      {
        ja: 'いつか ぜひ 日本の お祭りを 見たいです。',
        kana: 'いつか ぜひ にほんの おまつりを みたいです。',
        vi: 'Một ngày nào đó tôi nhất định muốn xem lễ hội Nhật Bản.'
      },
      {
        ja: '暇な とき、ぜひ うちへ 遊びに 来て ください。',
        kana: 'ひまな とき、ぜひ うちへ あそびに きて ください。',
        vi: 'Khi nào rảnh, nhất định hãy đến nhà tôi chơi nhé.'
      }
    ],
    drill: {
      promptJa: 'Phó từ 「ぜひ」 thường kết hợp với mẫu câu nào sau đây?',
      promptVi: 'Nhận biết cách dùng tự nhiên của ぜひ.',
      options: [
        '〜ません / 〜じゃありません',
        '〜たいです / 〜て ください',
        '〜でした / 〜かったです',
        '〜ながら / 〜あまり'
      ],
      correctIndex: 1,
      hintVi: 'ぜひ bày tỏ mong muốn/nhờ mời thiết tha nên đi với 〜たいです hoặc 〜てください.'
    }
  }
];
