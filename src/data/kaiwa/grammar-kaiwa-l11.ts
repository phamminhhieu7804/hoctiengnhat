import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L11: Readonly<Record<string, GrammarKaiwaData>> = {
  'g11-1': makeKaiwa({
    id: 'g11-1',
    lessonId: 11,
    situationVi: 'Mua hoa quả và bánh mì bằng cách đếm thuần Nhật',
    turns: [
      [
        '店員',
        'A',
        'いらっしゃいませ。りんごは いくつ ですか。',
        'いらっしゃいませ。りんごは いくつ ですか。',
        'Kính chào quý khách. Anh lấy mấy quả táo?',
        'いくつ'
      ],
      [
        'ミラー',
        'B',
        'りんごを 4つ ください。',
        'りんごを よっつ ください。',
        'Cho tôi 4 quả táo ạ.',
        '4つ'
      ],
      [
        '店員',
        'A',
        'はい、4つですね。みかんも いかがですか。',
        'はい、よっつですね。みかんも いかがですか。',
        'Vâng, 4 quả ạ. Quýt anh có lấy không?'
      ],
      [
        'ミラー',
        'B',
        'じゃあ、みかんを 6つと サンドイッチを 2つ ください。',
        'じゃあ、みかんを むっつと さんどいっちを ふたつ ください。',
        'Vậy cho tôi 6 quả quýt và 2 cái bánh mì kẹp.',
        '6つ'
      ]
    ],
    substitutions: ['みかんを 1つ', '卵を 5つ', 'ケーキを 3つ'],
    promptJa: 'りんごを いくつ 買いますか。',
    promptVi: 'Bạn muốn mua mấy quả táo?',
    ideas: [
      ['2つ', '2つ ください。', 'ふたつ ください。', 'Cho tôi 2 quả.'],
      ['4つ', '4つ 買います。', 'よっつ かいます。', 'Tôi mua 4 quả.'],
      ['6つ', '6つ お願いします。', 'むっつ おねがいします。', 'Cho tôi 6 quả ạ.']
    ],
    tipVi: 'Đồ vật chung từ 1–10 dùng hệ thuần Nhật (ひとつ, ふたつ…よっつ, むっつ, やっつ, とお).'
  }),
  'g11-2': makeKaiwa({
    id: 'g11-2',
    lessonId: 11,
    situationVi: 'Hỏi số thành viên gia đình và mua đồ áo, xe đạp',
    turns: [
      [
        '田中',
        'A',
        'ワンさんの ご家族は 何人ですか。',
        'わんさんの ごかぞくは なんにんですか。',
        'Gia đình anh Wang có mấy người?',
        '何人ですか'
      ],
      [
        'ワン',
        'B',
        '4人です。両親と 妹と わたしです。',
        'よにんです。りょうしんと いもうとと わたしです。',
        'Có 4 người. Bố mẹ, em gái và tôi.',
        '4人です'
      ],
      [
        '田中',
        'A',
        'そうですか。きょうは 白い シャツを 何枚 買いましたか。',
        'そうですか。きょうは しろい しゃつを なんまい かいましたか。',
        'Vậy à. Hôm nay anh mua mấy chiếc áo sơ mi trắng?',
        '何枚'
      ],
      [
        'ワン',
        'B',
        '2枚 買いました。自転車も 1台 ほしいです。',
        'にまい かいました。じてんしゃも いちだい ほしいです。',
        'Tôi mua 2 chiếc. Tôi cũng muốn mua 1 chiếc xe đạp.',
        '2枚'
      ]
    ],
    substitutions: ['3台 あります', '5枚 買いました', '1年に 2回'],
    promptJa: 'あなたの 家族は 何人ですか。',
    promptVi: 'Gia đình bạn có mấy người?',
    ideas: [
      ['3人', '3人です。', 'さんにんです。', 'Có 3 người.'],
      ['4人', '4人です。', 'よにんです。', 'Có 4 người.'],
      ['5人', '5人です。', 'ごにんです。', 'Có 5 người.']
    ],
    tipVi: 'Nhớ 3 ngoại lệ đếm người: 1人 (ひとり), 2人 (ふたり), 4人 (よにん).'
  }),
  'g11-3': makeKaiwa({
    id: 'g11-3',
    lessonId: 11,
    situationVi: 'Hỏi thời gian ở Nhật và mua tem đúng vị trí số lượng từ',
    turns: [
      [
        '佐藤',
        'A',
        'ナムさんは 日本に どのくらい いますか。',
        'なむさんは にほんに どのくらい いますか。',
        'Nam ở Nhật khoảng bao lâu rồi?',
        'どのくらい'
      ],
      [
        'ナム',
        'B',
        '2年ぐらい います。まだ 1年 いたいですね。',
        'にねんぐらい います。まだ いちねん いたいですね。',
        'Khoảng 2 năm rồi. Tôi vẫn muốn ở thêm 1 năm nữa.',
        '2年ぐらい'
      ],
      [
        '佐藤',
        'A',
        '大阪から 東京まで 新幹線で どのくらい かかりますか。',
        'おおさかから とうきょうまで しんかんせんで どのくらい かかりますか。',
        'Từ Osaka đến Tokyo đi Shinkansen mất bao lâu?',
        'どのくらい かかりますか'
      ],
      [
        'ナム',
        'B',
        '2時間半ぐらいです。あ、きょう 切手を 5枚 買いました。',
        'にじかんはんぐらいです。あ、きょう きってを ごまい かいました。',
        'Khoảng 2 tiếng rưỡi. À, hôm nay tôi mua 5 con tem.',
        '5枚 買いました'
      ]
    ],
    substitutions: ['はがきを 3枚 買いました', '1時間ぐらい かかります', '6か月ぐらい います'],
    promptJa: '家から 会社（学校）まで どのくらい かかりますか。',
    promptVi: 'Từ nhà đến công ty (hoặc trường) mất bao lâu?',
    ideas: [
      [
        '30分ぐらい',
        '30分ぐらい かかります。',
        'さんじゅっぷんぐらい かかります。',
        'Mất khoảng 30 phút.'
      ],
      [
        '1時間ぐらい',
        '1時間ぐらい かかります。',
        'いちじかんぐらい かかります。',
        'Mất khoảng 1 tiếng.'
      ]
    ],
    tipVi: 'Đặt số lượng từ ngay trước động từ (không chèn を giữa 5枚 và 買いました).'
  }),
  'g11-4': makeKaiwa({
    id: 'g11-4',
    lessonId: 11,
    situationVi: 'Hỏi tần suất xem phim và về quê thăm nhà',
    turns: [
      [
        '木村',
        'A',
        'マイさんは 1か月に 何回 映画を 見ますか。',
        'まいさんは いっかげつに なんかい えいがを みますか。',
        'Một tháng Mai xem phim mấy lần?',
        '1か月に 何回'
      ],
      [
        'マイ',
        'B',
        '2回ぐらい 見ます。毎週の 楽しみですね。',
        'にかいぐらい みます。まいしゅうの たのしみですね。',
        'Khoảng 2 lần. Niềm vui hằng tuần đấy.',
        '2回'
      ],
      [
        '木村',
        'A',
        'いいですね。国へは 1年に 何回 帰りますか。',
        'いいですね。くにへは いちねんに なんかい かえりますか。',
        'Thích nhỉ. Thế một năm bạn về nước mấy lần?',
        '1年に 何回'
      ],
      [
        'マイ',
        'B',
        '1年に 1回 帰ります。いつも 夏休みに 帰ります。',
        'いちねんに いっかい かえります。いつも なつやすみに かえります。',
        'Một năm tôi về 1 lần. Lúc nào cũng về vào kỳ nghỉ hè.',
        '1年に 1回'
      ]
    ],
    substitutions: ['1週間に 3回', '1日に 2回', '1か月に 1回'],
    promptJa: '1週間に 何回 日本語を 勉強しますか。',
    promptVi: 'Một tuần bạn học tiếng Nhật mấy lần?',
    ideas: [
      [
        '3回',
        '1週間に 3回 勉強します。',
        'いっしゅうかんに さんかい べんきょうします。',
        'Một tuần tôi học 3 lần.'
      ],
      [
        '毎日',
        '毎日 1回 勉強します。',
        'まいにち いっかい べんきょうします。',
        'Mỗi ngày tôi học 1 lần.'
      ]
    ],
    tipVi: 'Mẫu tần suất [Khoảng thời gian] に 〜回 V luôn dùng trợ từ に sau chu kỳ.'
  }),
  'g11-5': makeKaiwa({
    id: 'g11-5',
    lessonId: 11,
    situationVi: 'Nói về ngày nghỉ ít ỏi và thời gian ngủ đêm qua',
    turns: [
      [
        '山田',
        'A',
        'ミラーさん、眠そうですね。',
        'みらーさん、ねむそうですね。',
        'Anh Miller trông buồn ngủ quá.'
      ],
      [
        'ミラー',
        'B',
        'ええ。きのうは 2時間だけ 寝ましたから。',
        'ええ。きのうは にじかんだけ ねましたから。',
        'Ừ. Vì hôm qua tôi chỉ ngủ có 2 tiếng thôi.',
        '2時間だけ'
      ],
      [
        '山田',
        'A',
        '大変ですね。今週の 休みは いつですか。',
        'たいへんですね。こんしゅうの やすみは いつですか。',
        'Vất vả nhỉ. Tuần này bạn nghỉ ngày nào?'
      ],
      [
        'ミラー',
        'B',
        '日曜日だけです。ゆっくり 寝たいです。',
        'にちようびだけです。ゆっくり ねたいです。',
        'Chỉ có Chủ nhật thôi. Tôi muốn ngủ bù cho đã.',
        '日曜日だけ'
      ]
    ],
    substitutions: ['1人だけ います', '45分だけ あります', '1回だけ 行きました'],
    promptJa: 'お休みは いつですか。',
    promptVi: 'Ngày nghỉ của bạn là khi nào? (Dùng だけ)',
    ideas: [
      ['日曜日だけ', '日曜日だけです。', 'にちようびだけです。', 'Chỉ có Chủ nhật thôi.'],
      [
        '土日だけ',
        '土曜日と 日曜日だけです。',
        'どようびと にちようびだけです。',
        'Chỉ có thứ Bảy và Chủ nhật.'
      ]
    ],
    tipVi: 'Gắn だけ ngay sau số lượng từ hoặc danh từ để nhấn mạnh giới hạn "chỉ ... thôi".'
  })
};
