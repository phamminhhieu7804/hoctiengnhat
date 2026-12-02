import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L05: readonly GrammarPoint[] = [
  {
    id: 'g5-1',
    pattern: '[Địa điểm] へ 行きます / 来ます / 帰ります',
    meaningVi: 'Đi / Đến / Về [Địa điểm]',
    explanationVi:
      'Khi dùng động từ chỉ phương hướng di chuyển (行きます, 来ます, 帰ります), trợ từ へ (đọc là e) đặt sau danh từ chỉ địa điểm đích đến.',
    examples: [
      {
        ja: '来週 京都へ 行きます。',
        kana: 'らいしゅう きょうとへ いきます。',
        vi: 'Tuần sau tôi đi Kyoto.'
      },
      {
        ja: '3月に 日本へ 来ました。',
        kana: 'さんがつに にほんへ きました。',
        vi: 'Tôi đã đến Nhật Bản vào tháng 3.'
      },
      {
        ja: '7時に うちへ 帰ります。',
        kana: 'しちじに うちへ かえります。',
        vi: 'Tôi về nhà lúc 7 giờ.'
      }
    ],
    drill: {
      promptJa: 'あした スーパー（　）行きます。',
      promptVi: 'Ngày mai tôi đi siêu thị.',
      options: ['で', 'を', 'へ', 'と'],
      correctIndex: 2,
      hintVi: 'Trước động từ di chuyển 行きます・来ます・帰ります, địa điểm đích dùng trợ từ へ.'
    }
  },
  {
    id: 'g5-2',
    pattern: 'どこ[へ]も 行きません / 行きませんでした',
    meaningVi: 'Không đi đâu cả (Phủ định hoàn toàn)',
    explanationVi:
      'Khi kết hợp nghi vấn từ (どこ, だれ, なに) với trợ từ も và động từ ở thể phủ định sẽ mang nghĩa phủ định hoàn toàn. Chú ý へ có thể lược bỏ trước も.',
    examples: [
      {
        ja: 'きのう どこへも 行きませんでした。',
        kana: 'きのう どこへも いきませんでした。',
        vi: 'Hôm qua tôi đã không đi đâu cả.'
      },
      {
        ja: '日曜日 どこも 行きません。うちで 休みます。',
        kana: 'にちようび どこも いきません。うちで やすみます。',
        vi: 'Chủ Nhật tôi không đi đâu cả. Tôi nghỉ ở nhà.'
      },
      {
        ja: '今朝 何も 食べませんでした。',
        kana: 'けさ なにも たべませんでした。',
        vi: 'Sáng nay tôi đã không ăn gì cả.'
      }
    ],
    drill: {
      promptJa: '先週の 日曜日 どこ（　）行きませんでした。',
      promptVi: 'Chủ Nhật tuần trước tôi không đi đâu cả.',
      options: ['へか', 'へも', 'を', 'に'],
      correctIndex: 1,
      hintVi: 'Nghi vấn từ + [へ]も + Phủ định mang nghĩa "không ... đâu cả".'
    }
  },
  {
    id: 'g5-3',
    pattern: '[Phương tiện] で 行きます / 来ます / 帰ります',
    meaningVi: 'Đi lại bằng phương tiện gì',
    explanationVi:
      'Trợ từ で đứng sau danh từ chỉ phương tiện giao thông (tàu điện, xe buýt, taxi...). Riêng đi bộ dùng 歩いて (あるいて) và tuyệt đối KHÔNG gắn trợ từ で.',
    examples: [
      {
        ja: '毎日 電車で 会社へ 行きます。',
        kana: 'まいにち でんしゃで かいしゃへ いきます。',
        vi: 'Mỗi ngày tôi đi đến công ty bằng tàu điện.'
      },
      {
        ja: 'タクシーで うちへ 帰りました。',
        kana: 'たくしーで うちへ かえりました。',
        vi: 'Tôi đã về nhà bằng taxi.'
      },
      {
        ja: '駅から 歩いて 帰ります。（Không dùng 歩いてで）',
        kana: 'えきから あるいて かえります。',
        vi: 'Tôi đi bộ từ nhà ga về nhà.'
      }
    ],
    drill: {
      promptJa: 'Chọn câu diễn tả "Tôi đi bộ đến trường" ĐÚNG:',
      promptVi: 'Lưu ý ngoại lệ với 歩いて.',
      options: [
        '歩いてで 学校へ 行きます。',
        '歩いて 学校へ 行きます。',
        '自転車 歩いて 行きます。',
        '歩いてに 学校へ 行きます。'
      ],
      correctIndex: 1,
      hintVi: '歩いて là dạng động từ nên đứng thẳng trước động từ chính, không thêm で.'
    }
  },
  {
    id: 'g5-4',
    pattern: '[Người / Động vật] と V',
    meaningVi: 'Làm V cùng với ai',
    explanationVi:
      'Trợ từ と đánh dấu người cùng thực hiện hành động. Trường hợp làm một mình dùng phó từ 一人で (ひとりで) và không dùng trợ từ と.',
    examples: [
      {
        ja: '家族と 日本へ 来ました。',
        kana: 'かぞくと にほんへ きました。',
        vi: 'Tôi đã đến Nhật cùng với gia đình.'
      },
      {
        ja: '友達と デパートへ 行きました。',
        kana: 'ともだちと でぱーとへ いきました。',
        vi: 'Tôi đã đi trung tâm thương mại với bạn.'
      },
      {
        ja: '一人で 東京へ 行きます。（Không dùng 一人でと）',
        kana: 'ひとりで とうきょうへ いきます。',
        vi: 'Tôi đi Tokyo một mình.'
      }
    ],
    drill: {
      promptJa: '日曜日 彼女（　）映画館へ 行きます。',
      promptVi: 'Chủ Nhật tôi đi rạp chiếu phim cùng bạn gái.',
      options: ['で', 'と', 'へ', 'を'],
      correctIndex: 1,
      hintVi: 'Làm hành động cùng với người nào dùng trợ từ と.'
    }
  },
  {
    id: 'g5-5',
    pattern: 'いつ',
    meaningVi: 'Khi nào (Hỏi thời gian)',
    explanationVi:
      'Nghi vấn từ いつ dùng để hỏi thời gian chung chung (ngày, tháng, năm, mốc thời gian). Sau いつ KHÔNG bao giờ thêm trợ từ に.',
    examples: [
      {
        ja: 'いつ 日本へ 来ましたか。― 3月25日に 来ました。',
        kana: 'いつ にほんへ きましたか。― さんがつにじゅうごにちに きました。',
        vi: 'Bạn đến Nhật khi nào? — Tôi đến vào ngày 25 tháng 3.'
      },
      {
        ja: 'いつ 国へ 帰りますか。― 来年 帰ります。',
        kana: 'いつ くにへ かえりますか。― らいねん かえります。',
        vi: 'Khi nào bạn về nước? — Năm sau tôi về.'
      },
      {
        ja: '誕生日は いつですか。― 7月 14日（じゅうよっか）です。',
        kana: 'たんじょうびは いつですか。― しちがつ じゅうよっかです。',
        vi: 'Sinh nhật của bạn là khi nào? — Ngày 14 tháng 7.'
      }
    ],
    drill: {
      promptJa: '（　）広島へ 行きますか。― 来月 行きます。',
      promptVi: 'Khi nào bạn đi Hiroshima? — Tháng sau tôi đi.',
      options: ['いつに', 'いつ', 'なんじに', 'どこ'],
      correctIndex: 1,
      hintVi: 'いつ đứng độc lập hỏi thời gian chung, không bao giờ gắn に thành いつに.'
    }
  },
  {
    id: 'g5-6',
    pattern: '〜よ',
    meaningVi: 'Đấy / Đâu nhé (Nhấn mạnh thông tin mới)',
    explanationVi:
      'Trợ từ 〜よ ở cuối câu dùng khi người nói muốn thông báo cho người nghe biết một điều họ chưa biết hoặc nhấn mạnh sự khẳng định của bản thân.',
    examples: [
      {
        ja: 'この 電車は 甲子園へ 行きますか。― いいえ、次の 普通ですよ。',
        kana: 'この でんしゃは こうしえんへ いきますか。― いいえ、つぎの ふつうですよ。',
        vi: 'Tàu này đi Koshien phải không? — Không, tàu thường chuyến sau cơ đấy.'
      },
      {
        ja: 'あした テストが ありますよ。',
        kana: 'あした てすとが ありますよ。',
        vi: 'Ngày mai có bài kiểm tra đấy nhé.'
      },
      {
        ja: 'この ケーキは とても おいしいですよ。',
        kana: 'この けーきは とても おいしいですよ。',
        vi: 'Cái bánh này ngon lắm đấy!'
      }
    ],
    drill: {
      promptJa: 'すみません、甲子園は 2番線ですか。― いいえ、5番線です（　）。',
      promptVi: 'Xin lỗi, đi Koshien ở sân ga số 2 à? — Không, sân ga số 5 cơ đấy.',
      options: ['ね', 'よ', 'か', 'も'],
      correctIndex: 1,
      hintVi: 'Cung cấp thông tin mới cho người nghe chưa biết dùng trợ từ 〜よ.'
    }
  },
  {
    id: 'g5-7',
    pattern: 'そうですね',
    meaningVi: 'Đúng vậy nhỉ (Tán thành với người nói)',
    explanationVi:
      'Dùng trong hội thoại để bày tỏ sự đồng tình, hưởng ứng với nhận xét hoặc cảm xúc của đối phương (khác với そうですか tiếp nhận thông tin mới).',
    examples: [
      {
        ja: 'あしたは 日曜日ですね。― そうですね。',
        kana: 'あしたは にちようびですね。― そうですね。',
        vi: 'Ngày mai là Chủ Nhật rồi nhỉ. — Đúng vậy nhỉ.'
      },
      {
        ja: 'きょうは 暑いですね。― ええ、そうですね。',
        kana: 'きょうは あついですね。― ええ、そうですね。',
        vi: 'Hôm nay nóng quá nhỉ. — Ừ, đúng vậy nhỉ.'
      },
      {
        ja: '日本語は おもしろいですね。― はい、そうですね。',
        kana: 'にほんごは おもしろいですね。― はい、そうですね。',
        vi: 'Tiếng Nhật thú vị nhỉ. — Vâng, đúng thế nhỉ.'
      }
    ],
    drill: {
      promptJa: 'きょうは 寒いですね。― ええ、（　）。',
      promptVi: 'Hôm nay lạnh quá nhỉ. — Ừ, đúng vậy nhỉ.',
      options: ['そうですか', 'そうですね', 'ちがいます', 'わかります'],
      correctIndex: 1,
      hintVi: 'Đồng tình với nhận xét đuôi 〜ですね của người đối diện dùng そうですね.'
    }
  }
];
