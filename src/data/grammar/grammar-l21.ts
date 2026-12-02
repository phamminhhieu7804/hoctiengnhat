import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L21: readonly GrammarPoint[] = [
  {
    id: 'g21-1',
    pattern: '[Thể thông thường] と 思います',
    meaningVi: 'Tôi nghĩ rằng... (Phỏng đoán hoặc nêu ý kiến)',
    explanationVi:
      'Đặt mệnh đề ở thể thông thường trước と 思います để nêu suy đoán (あした雨が降ると思います) hoặc quan điểm cá nhân (ミラーさんは来ないと思います — phủ định đặt ở vế trước).',
    examples: [
      {
        ja: 'あした 雨が 降ると 思います。',
        kana: 'あした あめが ふると おもいます。',
        vi: 'Tôi nghĩ ngày mai trời sẽ mưa.'
      },
      {
        ja: '日本は 物価が 高いと 思いますか。― はい、そう 思います。',
        kana: 'にほんは ぶっかが たかいと おもいますか。― はい、そう おもいます。',
        vi: 'Bạn có nghĩ Nhật Bản vật giá đắt đỏ không? — Vâng, tôi nghĩ vậy.'
      },
      {
        ja: 'サントスさんは きょう 来ないと 思います。',
        kana: 'さんとすさんは きょう こないと おもいます。',
        vi: 'Tôi nghĩ hôm nay anh Santos sẽ không đến.'
      }
    ],
    drill: {
      promptJa: '日本は とても 安全（　） 思います。',
      promptVi: 'Tôi nghĩ Nhật Bản rất an toàn.',
      options: ['と', 'だと', 'なと', 'をと'],
      correctIndex: 1,
      hintVi: '安全 là tính từ な nên trước と 思います phải giữ だ ở thể thông thường: 安全だと.'
    }
  },
  {
    id: 'g21-2',
    pattern: '“Câu” / [Thể thông thường] と 言います',
    meaningVi: 'Nói rằng... (Trích dẫn trực tiếp & gián tiếp)',
    explanationVi:
      'Trích dẫn trực tiếp giữ nguyên câu gốc trong ngoặc kép 「〜」 + と 言いました. Trích dẫn gián tiếp chuyển mệnh đề nội dung về thể thông thường + と 言いました.',
    examples: [
      {
        ja: '寝る 前に「おやすみなさい」と 言います。',
        kana: 'ねる まえに「おやすみなさい」と いいます。',
        vi: 'Trước khi đi ngủ thì nói "Chúc ngủ ngon".'
      },
      {
        ja: 'ミラーさんは 来週 東京へ 出張すると 言いました。',
        kana: 'みらーさんは らいしゅう とうきょうへ しゅっちょうすると いいました。',
        vi: 'Anh Miller nói rằng tuần sau anh ấy sẽ đi công tác Tokyo.'
      },
      {
        ja: '先生は あした 休みだと 言いました。',
        kana: 'せんせいは あした やすみだと いいました。',
        vi: 'Thầy giáo nói rằng ngày mai được nghỉ.'
      }
    ],
    drill: {
      promptJa: 'Anh Yamada đã nói rằng tuần sau anh ấy bận:',
      promptVi: 'Chọn câu trích dẫn gián tiếp ĐÚNG.',
      options: [
        '山田さんは 来週 忙しいと 言いました。',
        '山田さんは 来週 忙しいだと 言いました。',
        '山田さんは 来週 忙しいですと 言いました。',
        '山田さんは 来週 忙しくと 言いました。'
      ],
      correctIndex: 0,
      hintVi: '忙しい là tính từ đuôi い nên thể thông thường đứng thẳng trước と, KHÔNG thêm だ.'
    }
  },
  {
    id: 'g21-3',
    pattern: '[Thể thông thường (N/Aな bỏ だ)] でしょう？',
    meaningVi: '... phải không nhỉ? (Xác nhận sự đồng tình)',
    explanationVi:
      'Dùng khi người nói khá chắc chắn về điều mình nói và lên giọng cuối câu でしょう để xác nhận sự đồng ý của người nghe. Lưu ý Danh từ và Tính từ な phải BỎ だ trước でしょう.',
    examples: [
      {
        ja: 'あした パーティーに 行くでしょう？ ― ええ、行きます。',
        kana: 'あした ぱーてぃーに いくでしょう？ ― ええ、いきます。',
        vi: 'Ngày mai cậu sẽ đi bữa tiệc đúng không? — Ừ, tôi có đi.'
      },
      {
        ja: '北海道は 寒かったでしょう？ ― ええ、とても 寒かったです。',
        kana: 'ほっかいどうは さむかったでしょう？ ― ええ、とても さむかったです。',
        vi: 'Ở Hokkaido chắc lạnh lắm nhỉ? — Vâng, rất lạnh.'
      },
      {
        ja: 'この 町は 静かでしょう？（Bỏ だ của 静かだ）',
        kana: 'この まちは しずかでしょう？',
        vi: 'Thị trấn này yên tĩnh đúng không nhỉ?'
      }
    ],
    drill: {
      promptJa: 'ミラーさんは アメリカ人（　）？ ― はい、そうです。',
      promptVi: 'Anh Miller là người Mỹ phải không nhỉ? — Vâng, đúng rồi.',
      options: ['だでしょう', 'でしょう', 'なでしょう', 'とでしょう'],
      correctIndex: 1,
      hintVi: 'Trước でしょう bắt buộc bỏ だ của danh từ và tính từ な.'
    }
  },
  {
    id: 'g21-4',
    pattern: 'N1 (địa điểm) で N2 (sự kiện) が あります',
    meaningVi: 'Sự kiện N2 được tổ chức / diễn ra tại N1',
    explanationVi:
      'Khi chủ ngữ N2 là danh từ chỉ sự kiện (tiệc, lễ hội, hòa nhạc, động đất, hỏa hoạn...), あります mang nghĩa "diễn ra/tổ chức", và địa điểm diễn ra đi kèm trợ từ で thay vì に.',
    examples: [
      {
        ja: '東京で 日本と ブラジルの サッカーの 試合が あります。',
        kana: 'とうきょうで にほんと ぶらじるの さっかーの しあいが あります。',
        vi: 'Tại Tokyo có diễn ra trận đấu bóng đá giữa Nhật Bản và Brazil.'
      },
      {
        ja: '来週 学校で 盆踊り（ぼんおどり）が あります。',
        kana: 'らいしゅう がっこうで ぼんおどりが あります。',
        vi: 'Tuần sau ở trường có lễ hội múa Bon.'
      },
      {
        ja: 'きのうの 夜 神戸で 火事が ありました。',
        kana: 'きのうの よる こうべで かじが ありました。',
        vi: 'Tối hôm qua ở Kobe đã xảy ra một vụ hỏa hoạn.'
      }
    ],
    drill: {
      promptJa: '今週の 土曜日 市民ホール（　） コンサートが あります。',
      promptVi: 'Thứ Bảy tuần này tại hội trường thành phố có buổi hòa nhạc.',
      options: ['に', 'で', 'を', 'へ'],
      correctIndex: 1,
      hintVi:
        'Khi あります mang nghĩa "tổ chức / diễn ra" sự kiện (hòa nhạc, lễ hội, trận đấu), dùng trợ từ で.'
    }
  },
  {
    id: 'g21-5',
    pattern: 'N (tình huống / dịp) で',
    meaningVi: 'Trong dịp / Với tình huống N',
    explanationVi:
      'Trợ từ で biểu thị bối cảnh hoặc sự việc xảy ra (tai nạn, bận công việc, hội nghị) khiến người nói làm gì hoặc vắng mặt.',
    examples: [
      {
        ja: 'きのうは 急な 仕事で パーティーに 行けませんでした。',
        kana: 'きのうは きゅうな しごとで ぱーてぃーに いけませんでした。',
        vi: 'Hôm qua vì công việc đột xuất nên tôi đã không thể đến bữa tiệc.'
      },
      {
        ja: '会議で 東京へ 出張します。',
        kana: 'かいぎで とうきょうへ しゅっちょうします。',
        vi: 'Tôi đi công tác Tokyo để họp (nhân dịp hội nghị).'
      },
      {
        ja: '交通の 事故で 電車が 止まりました。',
        kana: 'こうつうの じこで でんしゃが とまりました。',
        vi: 'Vì tai nạn giao thông nên tàu điện đã dừng.'
      }
    ],
    drill: {
      promptJa: '先週 会社の 出張（　） 大阪へ 行きました。',
      promptVi: 'Tuần trước tôi đi Osaka nhân chuyến công tác của công ty.',
      options: ['を', 'で', 'へ', 'が'],
      correctIndex: 1,
      hintVi: 'Dùng で chỉ hoàn cảnh, lý do sự việc (chuyến công tác, tai nạn, cuộc họp).'
    }
  },
  {
    id: 'g21-6',
    pattern: 'N でも V',
    meaningVi: 'Làm thử V một thứ gì đó như N (Gợi ý nhẹ nhàng)',
    explanationVi:
      'Trợ từ でも (thay thế cho を) đưa ra một ví dụ nhẹ nhàng để gợi ý hoặc mời mọc (uống chút trà, đi đâu đó đổi gió) mà không áp đặt.',
    examples: [
      {
        ja: 'ちょっと ビールでも 飲みませんか。',
        kana: 'ちょっと びーるでも のみませんか。',
        vi: 'Chúng ta uống chút bia hay gì đó nhé?'
      },
      {
        ja: '疲れたから、喫茶店で コーヒーでも 飲みましょう。',
        kana: 'つかれたから、きっさてんで こーひーでも のみましょう。',
        vi: 'Mệt rồi nên chúng ta vào quán uống cà phê hay gì đó đi.'
      },
      {
        ja: '日曜日に 映画でも 見に 行きませんか。',
        kana: 'にちようびに えいがでも みに いきませんか。',
        vi: 'Chủ Nhật đi xem phim hay làm gì đó không?'
      }
    ],
    drill: {
      promptJa: 'Mời đồng nghiệp đi uống trà giải lao một cách nhẹ nhàng:',
      promptVi: 'Dùng trợ từ でも để nêu ví dụ gợi ý không ép buộc.',
      options: [
        'ちょっと お茶でも 飲みませんか。',
        'ちょっと お茶しか 飲みませんか。',
        'ちょっと お茶も 飲みませんでしたか。',
        'ちょっと お茶だけ 飲まなければなりません。'
      ],
      correctIndex: 0,
      hintVi: 'N でも V mang sắc thái "làm V một món gì đó như N nhé?" rất tự nhiên.'
    }
  },
  {
    id: 'g21-7',
    pattern: 'Vないと……',
    meaningVi: 'Phải làm V thôi (Rút gọn của Vなければ なりません)',
    explanationVi:
      'Cách nói thân mật rút gọn phần sau của Vないと いけません / Vなければ なりません trong giao tiếp hàng ngày khi tự nhủ hoặc báo sắp phải rời đi.',
    examples: [
      {
        ja: 'もう 帰らないと……。',
        kana: 'もう かえらないと……。',
        vi: 'Tôi phải về bây giờ đây...'
      },
      {
        ja: 'あした 試験だから、勉強しないと……。',
        kana: 'あした しけんだから、べんきょうしないと……。',
        vi: 'Mai thi rồi nên phải học bài thôi...'
      },
      {
        ja: 'もう 9時だね。そろそろ 行かないと……。',
        kana: 'もう くじだね。そろそろ いかないと……。',
        vi: '9 giờ rồi nhỉ. Sắp phải đi thôi...'
      }
    ],
    drill: {
      promptJa: 'Khi nói chuyện với bạn bè: "Muộn rồi, mình phải về ngay đây..." là:',
      promptVi: 'Dạng rút gọn thân mật của Vなければ なりません.',
      options: ['もう 帰らないと……。', 'もう 帰ると……。', 'もう 帰っても……。', 'もう 帰ったと……。'],
      correctIndex: 0,
      hintVi: 'V(thể ない) + と…… dùng khi báo hiệu phải làm ngay một việc bắt buộc.'
    }
  }
];
