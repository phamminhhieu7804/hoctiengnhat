import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L03: readonly GrammarPoint[] = [
  {
    id: 'g3-1',
    pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
    meaningVi: 'Đây / Đó / Kia (Địa điểm & Phương hướng)',
    explanationVi:
      'ここ・そこ・あそこ là đại từ chỉ địa điểm (nơi đây, nơi đó, nơi kia). こちら・そちら・あちら vừa chỉ phương hướng, vừa là cách nói lịch sự hơn thay cho ここ・そこ・あそこ.',
    examples: [
      {
        ja: 'ここは 受付です。',
        kana: 'ここは うけつけです。',
        vi: 'Đây là quầy lễ tân.'
      },
      {
        ja: 'エレベーターは あちらです。',
        kana: 'えれべーたーは あちらです。',
        vi: 'Thang máy ở phía đằng kia ạ.'
      }
    ]
  },
  {
    id: 'g3-2',
    pattern: 'N は [Địa điểm] です',
    meaningVi: 'N ở tại [Địa điểm]',
    explanationVi:
      'Dùng để diễn tả vị trí của người, vật hoặc địa điểm (cửa hàng, nhà vệ sinh, văn phòng...) đang nằm ở đâu.',
    examples: [
      {
        ja: 'お手洗いは あそこです。',
        kana: 'おてあらいは あそこです。',
        vi: 'Nhà vệ sinh ở đằng kia.'
      },
      {
        ja: '電話は 2階です。',
        kana: 'でんわは にかいです。',
        vi: 'Điện thoại ở tầng 2.'
      }
    ]
  },
  {
    id: 'g3-3',
    pattern: 'どこ / どちら',
    meaningVi: 'Ở đâu / Phía nào (Lịch sự)',
    explanationVi:
      'どこ hỏi địa điểm thông thường; どちら hỏi phương hướng hoặc địa điểm theo cách lịch sự, đồng thời còn dùng hỏi tên đất nước, công ty, trường học.',
    examples: [
      {
        ja: 'お国は どちらですか。― アメリカです。',
        kana: 'おくには どちらですか。― あめりかです。',
        vi: 'Đất nước của anh là ở đâu? — Là nước Mỹ.'
      },
      {
        ja: '会社は どちらですか。― パワー電気です。',
        kana: 'かいしゃは どちらですか。― ぱわーでんきです。',
        vi: 'Công ty của anh là công ty nào? — Là Điện lực Power.'
      }
    ]
  },
  {
    id: 'g3-4',
    pattern: 'N1(nước/hãng) の N2',
    meaningVi: 'N2 sản xuất tại / của hãng N1',
    explanationVi:
      'N1 là tên quốc gia hoặc tên nhà sản xuất, N2 là tên sản phẩm/hàng hóa. Câu hỏi cho thành phần N1 dùng nghi vấn từ どこ.',
    examples: [
      {
        ja: 'これは どこの コンピューターですか。― 日本の コンピューターです。',
        kana: 'これは どこの こんぴゅーたーですか。― にほんの こんぴゅーたーです。',
        vi: 'Đây là máy tính của nước/hãng nào? — Là máy tính của Nhật Bản.'
      }
    ]
  },
  {
    id: 'g3-5',
    pattern: 'Hệ thống chỉ thị từ こ・そ・あ・ど',
    meaningVi: 'Bảng quy chiếu 4 nhóm chỉ thị',
    explanationVi:
      'Hệ thống nhất quán trong tiếng Nhật: こ (gần người nói), そ (gần người nghe), あ (xa cả hai), ど (nghi vấn). Chia đều cho Vật (これ/それ/あれ/どれ), Bổ nghĩa (+N: この/その/あの/どの), Địa điểm (ここ/そこ/あそこ/どこ), Phương hướng-Lịch sự (こちら/そちら/あちら/どちら).',
    examples: [
      {
        ja: 'どれが あなたの かばんですか。',
        kana: 'どれが あなたの かばんですか。',
        vi: 'Cái nào là cặp của bạn?'
      }
    ]
  },
  {
    id: 'g3-6',
    pattern: 'Biến âm tầng (〜階), tiền (〜円) & お国',
    meaningVi: 'Lưu ý đọc số đếm và danh từ lịch sự',
    explanationVi:
      'Lưu ý biến âm đặc biệt: 1階 (いっかい), 3階 (さんがい), 6階 (ろっかい), 8階 (はっかい), 10階 (じゅっかい), 何階 (なんがい). Số tiền đọc tròn: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3000 (さんぜん), 8000 (はっせん). お国 dùng khi hỏi lịch sự quê hương người nghe.',
    examples: [
      {
        ja: 'ネクタイ売り場は 3階です。この ワインは 2,800円です。',
        kana: 'ねくたいうりばは さんがいです。この わいんは にせんはっぴゃくえんです。',
        vi: 'Quầy cà vạt ở tầng 3. Chai rượu vang này giá 2.800 yên.'
      }
    ]
  }
];

export const GRAMMAR_L04: readonly GrammarPoint[] = [
  {
    id: 'g4-1',
    pattern: '今 〜時 〜分 です',
    meaningVi: 'Bây giờ là ... giờ ... phút',
    explanationVi:
      'Diễn tả thời điểm hiện tại. Cần nhớ biến âm giờ (4時 よじ, 7時 しちじ, 9時 くじ) và biến âm phút (1,3,4,6,8,10 phút đọc ぷん; 2,5,7,9 phút đọc ふん). Dùng 午前 (sáng) / 午後 (chiều) trước số giờ.',
    examples: [
      {
        ja: '今 午前 8時 10分です。',
        kana: 'いま ごぜん はちじ じゅっぷんです。',
        vi: 'Bây giờ là 8 giờ 10 phút sáng.'
      },
      {
        ja: '東京は 今 何時ですか。',
        kana: 'とうきょうは いま なんじですか。',
        vi: 'Tokyo bây giờ là mấy giờ?'
      }
    ]
  },
  {
    id: 'g4-2',
    pattern: 'Vます / Vません / Vました / Vませんでした',
    meaningVi: '4 dạng chia thời, thể của động từ lịch sự',
    explanationVi:
      'Vます dùng cho thói quen hiện tại hoặc việc sẽ làm ở tương lai; Vません là phủ định hiện tại/tương lai; Vました là quá khứ đã xảy ra; Vませんでした là phủ định quá khứ.',
    examples: [
      {
        ja: 'わたしは 毎日 勉強します。',
        kana: 'わたしは まいにち べんきょうします。',
        vi: 'Tôi học bài mỗi ngày.'
      },
      {
        ja: 'きのう 勉強しませんでした。',
        kana: 'きのう べんきょうしませんでした。',
        vi: 'Hôm qua tôi đã không học bài.'
      }
    ]
  },
  {
    id: 'g4-3',
    pattern: 'N (thời gian) に V',
    meaningVi: 'Làm V vào lúc N',
    explanationVi:
      'Trợ từ に gắn sau danh từ chỉ thời điểm có con số cụ thể (〜時, 〜月, thứ trong tuần có thể có/không に). Không dùng に sau danh từ chỉ thời gian tương đối như きょう, あした, きのう, まいにち, こんしゅう.',
    examples: [
      {
        ja: '毎朝 6時に 起きます。',
        kana: 'まいあさ ろくじに おきます。',
        vi: 'Mỗi sáng tôi dậy lúc 6 giờ.'
      },
      {
        ja: 'あした 働きます。（Không dùng あしたに）',
        kana: 'あした はたらきます。',
        vi: 'Ngày mai tôi làm việc.'
      }
    ]
  },
  {
    id: 'g4-4',
    pattern: 'N1 から N2 まで',
    meaningVi: 'Từ N1 đến N2 (Thời gian / Địa điểm)',
    explanationVi:
      'から chỉ điểm bắt đầu, まで chỉ điểm kết thúc (dùng cho cả thời gian và khoảng cách địa điểm). Có thể dùng riêng lẻ から hoặc まで tùy ngữ cảnh.',
    examples: [
      {
        ja: '昼休みは 12時から 1時までです。',
        kana: 'ひるやすみは じゅうにじから いちじまでです。',
        vi: 'Giờ nghỉ trưa từ 12 giờ đến 1 giờ.'
      },
      {
        ja: '銀行は 9時から 働きます。',
        kana: 'ぎんこうは くじから はたらきます。',
        vi: 'Ngân hàng làm việc từ 9 giờ.'
      }
    ]
  },
  {
    id: 'g4-5',
    pattern: 'N1 と N2',
    meaningVi: 'N1 và N2',
    explanationVi:
      'Trợ từ と nối hai danh từ ngang hàng với nhau (chỉ dùng nối danh từ, không dùng nối hai mệnh đề hay hai câu).',
    examples: [
      {
        ja: '銀行の 休みは 土曜日と 日曜日です。',
        kana: 'ぎんこうの やすみは どようびと にちようびです。',
        vi: 'Ngày nghỉ của ngân hàng là thứ Bảy và Chủ Nhật.'
      }
    ]
  },
  {
    id: 'g4-6',
    pattern: '〜ね',
    meaningVi: 'Nhỉ / Đấy nhỉ (Xác nhận hoặc cảm thông)',
    explanationVi:
      'Trợ từ cuối câu 〜ね biểu thị sự đồng cảm của người nói với người nghe hoặc xác nhận lại một thông tin mà hai bên cùng biết.',
    examples: [
      {
        ja: '毎日 10時まで 勉強します。― 大変ですね。',
        kana: 'まいにち じゅうじまで べんきょうします。― たいへんですね。',
        vi: 'Ngày nào tôi cũng học tới 10 giờ. — Vất vả quá nhỉ.'
      }
    ]
  }
];
