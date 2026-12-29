import type { GrammarKaiwaData } from '../../types/kaiwa';
import { makeKaiwa } from './grammar-kaiwa-l07-12-helper';

export const CURATED_GRAMMAR_KAIWA_L09_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g9-4': makeKaiwa({
    id: 'g9-4',
    lessonId: 9,
    situationVi: 'Hỏi mức độ hiểu ngoại ngữ',
    turns: [
      [
        '佐藤',
        'A',
        'マイさんは 英語が わかりますか。',
        'まいさんは えいごが わかりますか。',
        'Mai có hiểu tiếng Anh không?'
      ],
      [
        'マイ',
        'B',
        'はい、だいたい わかります。でも フランス語は 全然 わかりません。',
        'はい、だいたい わかります。でも ふらんすごは ぜんぜん わかりません。',
        'Vâng, hiểu đại khái ạ. Nhưng tiếng Pháp thì hoàn toàn không hiểu.',
        '全然 わかりません'
      ],
      [
        '佐藤',
        'A',
        'わたしもです。あ、漢字は どうですか。',
        'わたしもです。あ、かんじは どうですか。',
        'Tôi cũng thế. À, chữ Hán thì sao?'
      ],
      [
        'マイ',
        'B',
        'あまり わかりません。でも ひらがなは よく わかります。',
        'あまり わかりません。でも ひらがなは よく わかります。',
        'Tôi không hiểu lắm. Nhưng chữ Hiragana thì hiểu rõ.',
        'あまり わかりません'
      ]
    ],
    substitutions: ['よく わかります', 'だいたい わかります', 'あまり わかりません'],
    promptJa: '日本の 漢字が どのくらい わかりますか。',
    promptVi: 'Bạn hiểu chữ Hán Nhật ở mức độ nào?',
    ideas: [
      ['少し', '少し わかります。', 'すこし わかります。', 'Tôi hiểu một chút.'],
      ['あまり', 'あまり わかりません。', 'あまり わかりません。', 'Tôi không hiểu lắm.'],
      ['だいたい', 'だいたい わかります。', 'だいたい わかります。', 'Tôi hiểu đại khái.']
    ],
    tipVi: 'あまり và 全然 luôn đi cùng động/tính từ thể phủ định (わかりません, ありません).'
  }),
  'g9-5': makeKaiwa({
    id: 'g9-5',
    lessonId: 9,
    situationVi: 'Giải thích lý do không đọc báo và phải học tối nay',
    turns: [
      [
        '田中',
        'A',
        '毎朝 新聞を 読みますか。',
        'まいあさ しんぶんを よみますか。',
        'Sáng nào bạn cũng đọc báo à?'
      ],
      [
        'ナム',
        'B',
        'いいえ。時間が ありませんから、読みません。',
        'いいえ。じかんが ありませんから、よみません。',
        'Không. Vì không có thời gian nên tôi không đọc.',
        'ありませんから'
      ],
      [
        '田中',
        'A',
        'そうですか。今晩、一緒に 晩ごはんを 食べませんか。',
        'そうですか。こんばん、いっしょに ばんごはんを たべませんか。',
        'Vậy à. Tối nay đi ăn tối cùng nhau không?'
      ],
      [
        'ナム',
        'B',
        'すみません。あした 試験が ありますから、勉強します。',
        'すみません。あした しけんが ありますから、べんきょうします。',
        'Xin lỗi. Vì mai có bài kiểm tra nên tôi phải học bài.',
        'ありますから'
      ]
    ],
    substitutions: [
      '寒いから、コーヒーを 飲みます',
      '熱が ありますから、休みます',
      '安いから、買いました'
    ],
    promptJa: 'きょう 早く 帰りますか。',
    promptVi: 'Hôm nay bạn có về sớm không? (Thêm lý do với から)',
    ideas: [
      [
        '用事が ある',
        'はい、用事が ありますから、早く 帰ります。',
        'はい、ようじが ありますから、はやく かえります。',
        'Có, vì có việc bận nên tôi về sớm.'
      ],
      [
        '試験が ある',
        'はい、あした 試験が ありますから、帰ります。',
        'はい、あした しけんが ありますから、かえります。',
        'Có, vì mai có bài thi nên tôi về.'
      ]
    ],
    tipVi: 'Đặt から ở cuối mệnh đề nguyên nhân rồi nêu kết quả ở mệnh đề sau.'
  }),
  'g9-6': makeKaiwa({
    id: 'g9-6',
    lessonId: 9,
    situationVi: 'Hỏi lý do hôm qua về sớm và tại sao học tiếng Nhật',
    turns: [
      [
        '山田',
        'A',
        'イーさん、どうして きのう 早く 帰りましたか。',
        'いーさん、どうして きのう はやく かえりましたか。',
        'Chị Lee, tại sao hôm qua chị về sớm vậy?',
        'どうして'
      ],
      [
        'イー',
        'B',
        'ちょっと 用事が ありましたから。すみません。',
        'ちょっと ようじが ありましたから。すみません。',
        'Vì tôi có chút việc bận. Xin lỗi anh nhé.',
        'ありましたから'
      ],
      [
        '山田',
        'A',
        'いいえ。あ、どうして 日本語を 勉強しますか。',
        'いいえ。あ、どうして にほんごを べんきょうしますか。',
        'Không có gì. À, sao chị lại học tiếng Nhật thế?',
        'どうして'
      ],
      [
        'イー',
        'B',
        '日本の アニメと 料理が 好きですから。',
        'にほんの あにめと りょうりが すきですから。',
        'Vì tôi thích anime và đồ ăn Nhật ạ.',
        '好きですから'
      ]
    ],
    substitutions: ['どうして 行きませんか', 'どうして 来ませんでしたか', 'どうして 買いましたか'],
    promptJa: 'どうして 日本語を 勉強しますか。',
    promptVi: 'Tại sao bạn học tiếng Nhật?',
    ideas: [
      ['日本が 好き', '日本が 好きですから。', 'にほんが すきですから。', 'Vì tôi thích Nhật Bản.'],
      [
        '日本の 会社',
        '日本の 会社で 働きたいからです。',
        'にほんの かいしゃで はたらきたいからです。',
        'Vì tôi muốn làm việc ở công ty Nhật.'
      ]
    ],
    tipVi: 'Hỏi lý do bằng どうして, câu trả lời kết thúc bằng 〜から (hoặc 〜からです).'
  })
};
