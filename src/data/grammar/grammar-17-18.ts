import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L17: readonly GrammarPoint[] = [
  {
    id: 'g17-1',
    pattern: 'Cách chia Thể ない (Vない) của 3 nhóm động từ',
    meaningVi: 'Biến đổi từ thể ます sang thể phủ định ngắn Vない',
    explanationVi:
      'Nhóm I: đổi âm trước ます từ cột い sang cột あ + ない (riêng い → わ + ない như かいます → かわない). Nhóm II: bỏ ます + ない (たべます → たべない). Nhóm III: します → しない, きます → こない.',
    examples: [
      {
        ja: '書きます → 書かない / 買います → 買わない / 来ます → 来ない / します → しない',
        kana: 'かきます → かかない / かいます → かわない / きます → こない / します → しない',
        vi: 'Lưu ý âm い ở cuối nhóm I đổi thành わ (không phải あ).'
      }
    ]
  },
  {
    id: 'g17-2',
    pattern: 'Vないで ください',
    meaningVi: 'Xin đừng làm V',
    explanationVi:
      'Yêu cầu hoặc khuyên bảo người nghe không thực hiện một hành động nào đó một cách lịch sự.',
    examples: [
      {
        ja: 'ここで 写真を 撮らないで ください。',
        kana: 'ここで しゃしんを とらないで ください。',
        vi: 'Xin đừng chụp ảnh ở đây.'
      },
      {
        ja: '心配しないで ください。',
        kana: 'しんぱいしないで ください。',
        vi: 'Xin đừng lo lắng.'
      }
    ]
  },
  {
    id: 'g17-3',
    pattern: 'Vなければ なりません',
    meaningVi: 'Phải làm V (Nghĩa vụ, bắt buộc)',
    explanationVi:
      'Lấy Vない bỏ い cộng với ければ なりません, diễn tả việc bắt buộc phải làm bất chấp ý muốn chủ quan (nội quy, trách nhiệm, tình huống). Quá khứ dùng 〜なければ なりませんでした.',
    examples: [
      {
        ja: '毎日 薬を 飲まなければ なりません。',
        kana: 'まいにち くすりを のまなければ なりません。',
        vi: 'Mỗi ngày tôi phải uống thuốc.'
      },
      {
        ja: 'きょうは 早く 帰らなければ なりません。',
        kana: 'きょうは はやく かえらなければ なりません。',
        vi: 'Hôm nay tôi phải về sớm.'
      }
    ]
  },
  {
    id: 'g17-4',
    pattern: 'Vなくても いいです',
    meaningVi: 'Không cần phải làm V cũng được',
    explanationVi:
      'Lấy Vない bỏ い cộng với くても いいです, diễn tả sự không bắt buộc. Đây là cách trả lời phủ định tự nhiên cho câu hỏi Vなければ なりませんか.',
    examples: [
      {
        ja: 'あした 来なくても いいです。',
        kana: 'あした こなくても いいです。',
        vi: 'Ngày mai bạn không cần đến cũng được.'
      },
      {
        ja: '靴を 脱がなければ なりませんか。― いいえ、脱がなくても いいです。',
        kana: 'くつを ぬがなければ なりませんか。― いいえ、ぬがなくても いいです。',
        vi: 'Có phải cởi giày không ạ? — Không, không cần cởi cũng được.'
      }
    ]
  },
  {
    id: 'g17-5',
    pattern: 'Chủ đề hóa tân ngữ (N は 〜)',
    meaningVi: 'Đưa tân ngữ lên đầu câu làm chủ đề',
    explanationVi:
      'Thay trợ từ を bằng は để nhấn mạnh hoặc đưa đối tượng lên làm chủ đề câu (thường đứng trước trong câu trả lời hoặc câu khuyên bảo như 荷物は ここに 置いて ください).',
    examples: [
      {
        ja: '保険証は 受付で 見せて ください。',
        kana: 'ほけんしょうは うけつけで みせて ください。',
        vi: 'Thẻ bảo hiểm thì xin hãy xuất trình ở quầy tiếp tân.'
      }
    ]
  },
  {
    id: 'g17-6',
    pattern: 'N (thời điểm) までに V',
    meaningVi: 'Làm V chậm nhất là trước thời hạn N',
    explanationVi:
      'Chỉ hạn chót phải hoàn tất hành động trước thời điểm N (khác với まで chỉ một hành động duy trì liên tục tới mốc N).',
    examples: [
      {
        ja: 'レポートは 金曜日までに 出さなければ なりません。',
        kana: 'れぽーとは きんようびまでに ださなければ なりません。',
        vi: 'Báo cáo phải nộp chậm nhất là trước thứ Sáu.'
      }
    ]
  }
];

export const GRAMMAR_L18: readonly GrammarPoint[] = [
  {
    id: 'g18-1',
    pattern: 'Thể nguyên dạng / Thể từ điển (Vる)',
    meaningVi: 'Cách chuyển động từ sang thể nguyên mẫu tra từ điển',
    explanationVi:
      'Nhóm I: đổi âm trước ます từ cột い sang cột う (かきます → かく). Nhóm II: bỏ ます + る (たべます → たべる). Nhóm III: します → する, きます → くる.',
    examples: [
      {
        ja: '読みます → 読む / 見ます → 見る / 来ます → 来る / します → する',
        kana: 'よみます → よむ / みます → みる / きます → くる / します → する',
        vi: 'Thể từ điển là dạng gốc đứng cuối trong từ điển tiếng Nhật.'
      }
    ]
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
      }
    ]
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
      }
    ]
  },
  {
    id: 'g18-4',
    pattern: 'V1る / Nの / Khoảng thời gian + 前に、V2',
    meaningVi: 'Trước khi làm V1 / Trước N / Cách đây [khoảng thời gian]',
    explanationVi:
      'Diễn tả hành động V2 xảy ra trước mốc V1 hoặc danh từ N. Lưu ý V1 LUÔN chia ở thể nguyên dạng Vる bất kể V2 là hiện tại hay quá khứ; với danh từ dùng Nの 前に; với khoảng thời gian (3年前に) không cần の.',
    examples: [
      {
        ja: '寝る 前に、日記を 書きます。',
        kana: 'ねる まえに、にっきを かきます。',
        vi: 'Trước khi đi ngủ, tôi viết nhật ký.'
      },
      {
        ja: '食事の 前に、手を 洗います。/ 3年前に 日本へ 来ました。',
        kana: 'しょくじの まえに、てを あらいます。/ さんねんまえに にほんへ きました。',
        vi: 'Trước bữa ăn tôi rửa tay. / Tôi đến Nhật cách đây 3 năm.'
      }
    ]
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
      }
    ]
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
      }
    ]
  }
];
