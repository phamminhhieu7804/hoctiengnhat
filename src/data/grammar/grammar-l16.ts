import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L16: readonly GrammarPoint[] = [
  {
    id: 'g16-1',
    pattern: 'V1て、V2て、V3',
    meaningVi: 'Làm V1 rồi V2 rồi V3 (Liệt kê hành động theo trình tự)',
    explanationVi:
      'Dùng thể て để nối hai hay nhiều động từ diễn ra liên tiếp theo trình tự thời gian. Thời (quá khứ/hiện tại) của cả câu được quyết định bởi động từ cuối cùng.',
    examples: [
      {
        ja: '朝 起きて、ジョギングを して、シャワーを 浴びます。',
        kana: 'あさ おきて、じょぎんぐを して、しゃわーを あびます。',
        vi: 'Sáng tôi thức dậy, chạy bộ rồi đi tắm vòi hoa sen.'
      },
      {
        ja: 'きのう 友達に 会って、映画を 見て、食事しました。',
        kana: 'きのう ともだちに あって、えいがを みて、しょくじしました。',
        vi: 'Hôm qua tôi gặp bạn, xem phim rồi đi ăn cơm.'
      },
      {
        ja: '京都へ 行って、お寺を 見て、写真を 撮りたいです。',
        kana: 'きょうとへ いって、おてらを みて、しゃしんを とりたいです。',
        vi: 'Tôi muốn đi Kyoto, thăm chùa rồi chụp ảnh.'
      }
    ],
    drill: {
      promptJa: '毎朝 電車に （　）、新聞を （　）、会社へ 行きます。',
      promptVi: 'Mỗi sáng tôi lên tàu điện, đọc báo rồi đến công ty.',
      options: ['乗って / 読んで', '乗りて / 読みて', '乗んで / 読って', '乗って / 読って'],
      correctIndex: 0,
      hintVi: '乗ります (đuôi り) → 乗って; 読みます (đuôi み) → 読んで.'
    }
  },
  {
    id: 'g16-2',
    pattern: 'Aい(くて) / Aな・N(で) + Vế sau',
    meaningVi: 'Nối các tính từ hoặc danh từ cùng mạch ý',
    explanationVi:
      '• Tính từ đuôi い: Bỏ い cuối rồi đổi thành くて (VD: 広い → 広くて; ngoại lệ いい → よくて).\n• Tính từ đuôi な: Bỏ な rồi gắn で (VD: 静かな → 静かで).\n• Danh từ: Gắn trực tiếp で sau danh từ (VD: 学生 → 学生で).\n• Lưu ý: Chỉ dùng cách nối này khi hai vế cùng chiều ý nghĩa (nếu hai vế đối lập dùng 〜が).',
    examples: [
      {
        ja: '奈良は 静かで、きれいな 町です。',
        kana: 'ならは しずかで、きれいな まちです。',
        vi: 'Nara là một thành phố yên tĩnh và đẹp.'
      },
      {
        ja: 'ミラーさんは 若くて、元気です。',
        kana: 'みらーさんは わかくて、げんきです。',
        vi: 'Anh Miller trẻ trung và khỏe khoắn.'
      },
      {
        ja: 'カリナさんは インドネシア人で、富士大学の 学生です。',
        kana: 'かりなさんは いんどねしあじんで、ふじだいがくの がくせいです。',
        vi: 'Chị Karina là người Indonesia và là sinh viên Đại học Fuji.'
      }
    ],
    drill: {
      promptJa: 'この ホテルは 部屋が （　）、交通も 便利です。',
      promptVi: 'Khách sạn này phòng rộng mà giao thông cũng thuận tiện.',
      options: ['広いで', '広くて', '広いな', '広くで'],
      correctIndex: 1,
      hintVi: '広い là tính từ đuôi い nên nối sang vế sau phải đổi い thành くて (広くて).'
    }
  },
  {
    id: 'g16-3',
    pattern: 'V1てから、V2',
    meaningVi: 'Sau khi làm V1 xong thì làm V2',
    explanationVi:
      'Nhấn mạnh hành động V1 kết thúc trọn vẹn mới bắt đầu V2. Chỉ dùng nối tối đa 2 hành động (không nối liên tiếp 3 động từ như Vて, Vて). Thời câu phụ thuộc vào V2.',
    examples: [
      {
        ja: '仕事が 終わってから、飲みに行きます。',
        kana: 'しごとが おわってから、のみにいきます。',
        vi: 'Sau khi xong việc, tôi sẽ đi uống.'
      },
      {
        ja: '昼ごはんを 食べてから、図書館へ 行きました。',
        kana: 'ひるごはんを たべてから、としょかんへ いきました。',
        vi: 'Sau khi ăn trưa xong, tôi đã đi thư viện.'
      },
      {
        ja: 'よく 考えてから、決めます。',
        kana: 'よく かんがえてから、きめます。',
        vi: 'Sau khi suy nghĩ kỹ rồi tôi mới quyết định.'
      }
    ],
    drill: {
      promptJa: '国へ （　）、日本語を 教える 仕事を したいです。',
      promptVi: 'Sau khi về nước, tôi muốn làm công việc dạy tiếng Nhật.',
      options: ['帰るから', '帰ってから', '帰ったから', '帰りでから'],
      correctIndex: 1,
      hintVi: 'Mẫu "Sau khi xong V1 mới làm V2" dùng V1(thể て) + から.'
    }
  },
  {
    id: 'g16-4',
    pattern: 'N1 は N2 が A',
    meaningVi: 'N1 có bộ phận/đặc điểm N2 mang tính chất A',
    explanationVi:
      'Dùng miêu tả đặc trưng cụ thể N2 (tóc, mắt, món ăn, khí hậu...) thuộc về chủ đề lớn N1 (con người, thành phố, động vật...).',
    examples: [
      {
        ja: 'マリアさんは 髪が 長いです。',
        kana: 'まりあさんは かみが ながいです。',
        vi: 'Chị Maria có mái tóc dài.'
      },
      {
        ja: '大阪は 食べ物が おいしいです。',
        kana: 'おおさかは たべものが おいしいです。',
        vi: 'Osaka có đồ ăn ngon.'
      },
      {
        ja: '象（ぞう）は 鼻が 長いです。',
        kana: 'ぞうは はなが ながいです。',
        vi: 'Con voi có cái vòi (mũi) dài.'
      }
    ],
    drill: {
      promptJa: 'ワンさんは 背（　） 高くて、頭が いいです。',
      promptVi: 'Anh Wang vừa cao vừa thông minh.',
      options: ['を', 'は', 'が', 'に'],
      correctIndex: 2,
      hintVi: 'Bộ phận/đặc điểm miêu tả của chủ thể N1 dùng cấu trúc N1 は N2 が A.'
    }
  },
  {
    id: 'g16-5',
    pattern: 'N (điểm xuất phát) を V (出ます / 降ります)',
    meaningVi: 'Ra khỏi / Xuống khỏi N',
    explanationVi:
      'Với các động từ di chuyển rời khỏi một không gian hay phương tiện như 出ます (ra khỏi), 降ります (xuống xe/tàu), điểm xuất phát rời đi gắn trợ từ を.',
    examples: [
      {
        ja: '毎朝 7時に うちを 出ます。',
        kana: 'まいあさ しちじに うちを でます。',
        vi: 'Mỗi sáng tôi ra khỏi nhà lúc 7 giờ.'
      },
      {
        ja: '京都駅で 新幹線を 降りました。',
        kana: 'きょうとえきで しんかんせんを おりました。',
        vi: 'Tôi đã xuống tàu Shinkansen tại ga Kyoto.'
      },
      {
        ja: '来年 大学を 出ます（卒業します）。',
        kana: 'らいねん だいがくを でます。',
        vi: 'Sang năm tôi sẽ ra trường đại học.'
      }
    ],
    drill: {
      promptJa: '電車（　） 乗って、大阪駅で 電車（　） 降ります。',
      promptVi: 'Lên tàu điện rồi xuống tàu ở ga Osaka.',
      options: ['を / に', 'に / を', 'で / から', 'へ / で'],
      correctIndex: 1,
      hintVi:
        'Lên phương tiện dùng 乗ります (trợ từ に), xuống phương tiện dùng 降ります (trợ từ を).'
    }
  },
  {
    id: 'g16-6',
    pattern: 'どうやって & どれ / どの N',
    meaningVi: 'Làm bằng cách nào / Chọn cái nào từ 3 đối tượng trở lên',
    explanationVi:
      'どうやって hỏi cách thức, phương pháp thực hiện một việc (rút tiền, đi đến đâu). どれ / どの N dùng hỏi lựa chọn từ ba đối tượng trở lên (phân biệt với どちら chỉ hỏi 2 lựa chọn).',
    examples: [
      {
        ja: '大学まで どうやって 行きますか。― バスに 乗って、駅で 降ります。',
        kana: 'だいがくまで どうやって いきますか。― ばすに のって、えきで おります。',
        vi: 'Đến trường đại học đi bằng cách nào? — Lên xe buýt rồi xuống ở nhà ga.'
      },
      {
        ja: 'お金の おろし方を 忘れました。どうやって おろしますか。',
        kana: 'おかねの おろしかたを わすれました。どうやって おろしますか。',
        vi: 'Tôi quên cách rút tiền rồi. Rút bằng cách nào vậy ạ?'
      },
      {
        ja: 'ミラーさんの かばんは どれですか。― あの 黒い かばんです。',
        kana: 'みらーさんの かばんは どれですか。― あの くろい かばんです。',
        vi: 'Cặp của anh Miller là cái nào? — Là cái màu đen kia.'
      }
    ],
    drill: {
      promptJa: 'A: 漢字の 読み方を 調べたいんですが。 B: そうですね、この 辞書で…',
      promptVi: 'Hỏi: "Tra bằng cách nào vậy ạ?" trong tiếng Nhật nói là:',
      options: [
        'どれ 調べますか。',
        'どうやって 調べますか。',
        'どちら 調べますか。',
        'どこ 調べますか。'
      ],
      correctIndex: 1,
      hintVi: 'Hỏi cách thức / quy trình thực hiện động tác dùng どうやって.'
    }
  }
];
