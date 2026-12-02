import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L04: readonly GrammarPoint[] = [
  {
    id: 'g4-1',
    pattern: '今 〜時 〜分 です',
    meaningVi: 'Bây giờ là ... giờ ... phút',
    explanationVi:
      'Diễn tả thời điểm hiện tại. Cần nhớ biến âm giờ (4時 よじ, 7時 しちじ, 9時 くじ) và biến âm phút (1,3,4,6,8,10 phút đọc っぷん; 2,5,7,9 phút đọc ふん). Dùng 午前 (sáng) / 午後 (chiều) trước số giờ.',
    examples: [
      {
        ja: '今 午前 8時 10分（じゅっぷん）です。',
        kana: 'いま ごぜん はちじ じゅっぷんです。',
        vi: 'Bây giờ là 8 giờ 10 phút sáng.'
      },
      {
        ja: 'ニューヨークは 今 午後 9時（くじ） 半です。',
        kana: 'にゅーよーくは いま ごご くじ はんです。',
        vi: 'New York bây giờ là 9 giờ rưỡi tối.'
      },
      {
        ja: '東京は 今 何時（なんじ）ですか。― 4時 15分です。',
        kana: 'とうきょうは いま なんじですか。― よじ じゅうごふんです。',
        vi: 'Tokyo bây giờ là mấy giờ? — Là 4 giờ 15 phút.'
      }
    ],
    drill: {
      promptJa: 'Cách đọc đúng của 「7時 4分」 là:',
      promptVi: 'Lưu ý âm đặc biệt của 7 giờ và 4 phút.',
      options: ['ななじ よんふん', 'しちじ よんぷん', 'しちじ よふん', 'ななじ しのぷん'],
      correctIndex: 1,
      hintVi: '7 giờ đọc しちじ; 4 phút đọc よんぷん.'
    }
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
      },
      {
        ja: '今朝 6時に 起きました。あしたも 6時に 起きます。',
        kana: 'けさ ろくじに おきました。あしたも ろくじに おきます。',
        vi: 'Sáng nay tôi dậy lúc 6 giờ. Ngày mai tôi cũng sẽ dậy lúc 6 giờ.'
      }
    ],
    drill: {
      promptJa: 'おととい 働き（　）。休みでしたから。',
      promptVi: 'Hôm kia tôi đã không làm việc. Vì là ngày nghỉ.',
      options: ['ます', 'ません', 'ました', 'ませんでした'],
      correctIndex: 3,
      hintVi:
        'おととい (hôm kia) là mốc quá khứ, vế sau giải thích lý do nghỉ -> dùng ませんでした.'
    }
  },
  {
    id: 'g4-3',
    pattern: 'N (thời gian) に V',
    meaningVi: 'Làm V vào lúc N',
    explanationVi:
      'Trợ từ に gắn sau danh từ chỉ thời điểm có con số cụ thể (〜時, 〜月, thứ có thể có/không に). Không dùng に sau danh từ thời gian tương đối như きょう, あした, まいにち, こんしゅう.',
    examples: [
      {
        ja: '毎朝 6時半に 起きます。',
        kana: 'まいあさ ろくじはんに おきます。',
        vi: 'Mỗi sáng tôi dậy lúc 6 giờ rưỡi.'
      },
      {
        ja: '夜 11時に 寝ます。',
        kana: 'よる じゅういちじに ねます。',
        vi: 'Buổi tối tôi ngủ lúc 11 giờ.'
      },
      {
        ja: 'あした 働きます。（Không dùng あしたに）',
        kana: 'あした はたらきます。',
        vi: 'Ngày mai tôi làm việc.'
      }
    ],
    drill: {
      promptJa: 'Chọn câu ĐÚNG ngữ pháp về thời gian:',
      promptVi: 'Phân biệt khi nào dùng và không dùng trợ từ に.',
      options: [
        'きょうに 9時に 働きます。',
        'あしたに 勉強します。',
        'きょう 8時に 起きました。',
        'まいあさに 7時 起きます。'
      ],
      correctIndex: 2,
      hintVi: 'Không gắn に sau きょう・あした・まいあさ; chỉ gắn sau số giờ 8時に.'
    }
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
        ja: '銀行は 9時から 3時まで 働きます。',
        kana: 'ぎんこうは くじから さんじまで はたらきます。',
        vi: 'Ngân hàng làm việc từ 9 giờ đến 3 giờ.'
      },
      {
        ja: '大阪から 東京まで 3時間かかります。',
        kana: 'おおさかから とうきょうまで さんじかんかかります。',
        vi: 'Từ Osaka đến Tokyo mất 3 tiếng.'
      }
    ],
    drill: {
      promptJa: '図書館は 午前 9時（　）午後 5時（　）です。',
      promptVi: 'Thư viện mở từ 9 giờ sáng đến 5 giờ chiều.',
      options: ['に / まで', 'から / まで', 'まで / から', 'と / に'],
      correctIndex: 1,
      hintVi: 'Cặp giới hạn mốc bắt đầu — kết thúc là から ... まで.'
    }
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
      },
      {
        ja: '朝 パンと 卵を 食べます。',
        kana: 'あさ ぱんと たまごを たべます。',
        vi: 'Buổi sáng tôi ăn bánh mì và trứng.'
      },
      {
        ja: '鉛筆と 消しゴムを 買いました。',
        kana: 'えんぴつと けしごむを かいました。',
        vi: 'Tôi đã mua bút chì và cục tẩy.'
      }
    ],
    drill: {
      promptJa: 'デパートの 休みは 水曜日（　）木曜日です。',
      promptVi: 'Ngày nghỉ của trung tâm thương mại là thứ Tư và thứ Năm.',
      options: ['や', 'と', 'の', 'は'],
      correctIndex: 1,
      hintVi: 'Nối 2 danh từ liệt kê đầy đủ dùng trợ từ と.'
    }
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
      },
      {
        ja: '番号は 871の 6813ですね。― はい、そうです。',
        kana: 'ばんごうは はちなないちの ろくはちいちさんですね。― はい、そうです。',
        vi: 'Số điện thoại là 871-6813 phải không nhỉ? — Vâng, đúng rồi ạ.'
      },
      {
        ja: 'きょうは いい 天気ですね。',
        kana: 'きょうは いい てんきですね。',
        vi: 'Hôm nay thời tiết đẹp quá nhỉ.'
      }
    ],
    drill: {
      promptJa: '毎晩 12時まで 働きます。― それは 大変です（　）。',
      promptVi: 'Tối nào tôi cũng làm tới 12 giờ. — Thế thì vất vả quá nhỉ.',
      options: ['よ', 'ね', 'か', 'に'],
      correctIndex: 1,
      hintVi: 'Bày tỏ sự đồng cảm với lời chia sẻ của người nghe dùng 〜ね.'
    }
  }
];
