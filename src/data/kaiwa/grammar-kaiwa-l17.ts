import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';
import { CURATED_GRAMMAR_KAIWA_L17_B } from './grammar-kaiwa-l17-part2';

const CURATED_GRAMMAR_KAIWA_L17_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g17-1': buildKaiwaEntry({
    grammarId: 'g17-1',
    lessonId: 17,
    situationVi: 'Cùng bạn ôn nhanh các ngoại lệ khó của thể ない',
    turns: [
      [
        'マリア',
        'A',
        '「買います」の ない形は 「かあない」ですか。',
        '「かいます」の ないけいは 「かあない」ですか。',
        'Thể ない của "kaimasu" là "kaanai" hả?',
        'ない形'
      ],
      [
        'ミラー',
        'B',
        'ちがいます。「い」は 「わ」に 変わりますから、「買わない」ですよ。',
        'ちがいます。「い」は 「わ」に かわりますから、「かわない」ですよ。',
        'Sai rồi. Đuôi "i" đổi sang "wa" nên là "kawanai" nhé.',
        '買わない'
      ],
      [
        'マリア',
        'A',
        'じゃあ、「来ます」と「あります」は どうですか。',
        'じゃあ、「きます」と「あります」は どうですか。',
        'Vậy còn "kimasu" và "arimasu" thì sao?'
      ],
      [
        'ミラー',
        'B',
        '「来ます」は 「こない」、「あります」は 「ない」です。要注意ですね。',
        '「きます」は 「こない」、「あります」は 「ない」です。ようちゅういですね。',
        '"Kimasu" thành "konai", "arimasu" thành "nai". Phải cẩn thận đấy.',
        'こない'
      ]
    ],
    substitutions: ['吸います → 吸わない', '待ちます → 待たない', '食べます → 食べない'],
    replyJa: '「飲みます」と「吸います」の ない形は 何ですか。',
    replyVi: 'Thể ない của "nomimasu" và "suimasu" là gì?',
    ideas: [
      [
        '飲まない',
        '飲みますは 「飲まない」です。',
        'のみますは 「のまない」です。',
        'Đuôi み chuyển sang cột あ thành ま + ない.'
      ],
      [
        '吸わない',
        '吸いますは 「吸わない」です。',
        'すいますは 「すわない」です。',
        'Ngoại lệ đuôi い chuyển thành わ + ない.'
      ]
    ],
    tipVi:
      '3 bẫy lớn nhất của thể ない: い→わない (買わない・吸わない), 来ます→こない, あります→ない.'
  }),
  'g17-2': buildKaiwaEntry({
    grammarId: 'g17-2',
    lessonId: 17,
    situationVi: 'Bác sĩ dặn dò bệnh nhân đang bị sốt',
    turns: [
      [
        '医者',
        'A',
        '今日は 熱が ありますね。お風呂に 入らないで ください。',
        'きょうは ねつが ありますね。おふろに はいらないで ください。',
        'Hôm nay anh đang sốt đấy. Xin đừng tắm bồn nhé.',
        '入らないで ください'
      ],
      [
        'ミラー',
        'B',
        '分かりました。あしたの 会社は どう しますか。',
        'わかりました。あしたの かいしゃは どう しますか。',
        'Tôi hiểu rồi. Ngày mai chuyện đi làm thế nào ạ?'
      ],
      [
        '医者',
        'A',
        '無理を しないで ください。あたたかく して 寝て ください。',
        'むりを しないで ください。あたたかく して ねて ください。',
        'Xin đừng gắng sức. Hãy giữ ấm rồi nghỉ ngơi.',
        'しないで ください'
      ],
      [
        'ミラー',
        'B',
        'はい、分かりました。ありがとうございます。',
        'はい、わかりました。ありがとうございます。',
        'Vâng, tôi hiểu rồi. Cảm ơn bác sĩ.'
      ]
    ],
    substitutions: [
      'ここで 写真を 撮らないで ください',
      '機械に 触らないで ください',
      '心配しないで ください'
    ],
    replyJa: '友達が かぜを ひきました。何を アドバイスしますか。',
    replyVi: 'Bạn bị cảm lạnh. Bạn khuyên bạn đừng làm gì?',
    ideas: [
      [
        '無理を しない',
        '無理を しないで ください。',
        'むりを しないで ください。',
        'Đừng gắng sức nhé.'
      ],
      [
        'お風呂に 入らない',
        '今日は お風呂に 入らないで ください。',
        'きょうは おふろに はいらないで ください。',
        'Hôm nay đừng tắm bồn nhé.'
      ]
    ],
    tipVi: 'Khuyên bảo hoặc yêu cầu lịch sự đừng làm việc gì dùng Vない + で ください.'
  }),
  'g17-3': buildKaiwaEntry({
    grammarId: 'g17-3',
    lessonId: 17,
    situationVi: 'Than phiền chuyện phải làm thêm giờ và uống thuốc',
    turns: [
      [
        '佐藤',
        'A',
        'ミラーさん、今日も 残業ですか。',
        'みらーさん、きょうも ざんぎょうですか。',
        'Anh Miller, hôm nay lại tăng ca à?'
      ],
      [
        'ミラー',
        'B',
        'はい。あした 会議が ありますから、この 資料を 作らなければ なりません。',
        'はい。あした かいぎが ありますから、この しりょうを つくらなければ なりません。',
        'Vâng. Mai có cuộc họp nên tôi phải làm xong tài liệu này.',
        '作らなければ なりません'
      ],
      [
        '佐藤',
        'A',
        '大変ですね。あ、かぜ薬は もう 飲みましたか。',
        'たいへんですね。あ、かぜぐすりは もう のみましたか。',
        'Vất vả quá. À, anh đã uống thuốc cảm chưa?'
      ],
      [
        'ミラー',
        'B',
        'あっ、忘れて いました！食後に 飲まなければ なりませんでした。',
        'あっ、わすれて いました！しょくごに のまなければ なりませんでした。',
        'Ôi, tôi quên mất! Sau bữa ăn tôi đã phải uống rồi.',
        '飲まなければ なりませんでした'
      ]
    ],
    substitutions: [
      '毎日 薬を 飲まなければ なりません',
      '早く 帰らなければ なりません',
      '今晩 勉強しなければ なりません'
    ],
    replyJa: 'あした 大切な テストが あります。今晩 何を しなければ なりませんか。',
    replyVi: 'Ngày mai có bài kiểm tra quan trọng. Tối nay bạn phải làm gì?',
    ideas: [
      [
        '勉強する',
        '今晩 勉強しなければ なりません。',
        'こんばん べんきょうしなければ なりません。',
        'Tối nay tôi phải học bài.'
      ],
      [
        '早く 寝る',
        '今日は 早く 寝なければ なりません。',
        'きょうは はやく ねなければ なりません。',
        'Hôm nay tôi phải đi ngủ sớm.'
      ]
    ],
    tipVi: 'Lấy Vない bỏ い + ければ なりません; quá khứ chia là 〜なりませんでした.'
  })
};

export const CURATED_GRAMMAR_KAIWA_L17: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L17_A,
  ...CURATED_GRAMMAR_KAIWA_L17_B
};
