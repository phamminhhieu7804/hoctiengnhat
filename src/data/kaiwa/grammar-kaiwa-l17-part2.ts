import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';

export const CURATED_GRAMMAR_KAIWA_L17_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g17-4': buildKaiwaEntry({
    grammarId: 'g17-4',
    lessonId: 17,
    situationVi: 'Hỏi bác sĩ có phải tái khám và uống thuốc tiếp không',
    turns: [
      [
        'キム',
        'A',
        '先生、あしたも 病院へ 来なければ なりませんか。',
        'せんせい、あしたも びょういんへ こなければ なりませんか。',
        'Bác sĩ ơi, ngày mai tôi có phải đến bệnh viện nữa không?'
      ],
      [
        '医者',
        'B',
        'いいえ、熱が ない ときは、来なくても いいですよ。',
        'いいえ、ねつが ない ときは、こなくても いいですよ。',
        'Không, khi nào không sốt thì không cần đến cũng được.',
        '来なくても いいです'
      ],
      [
        'キム',
        'A',
        'よかった。じゃ、この 薬は 毎日 飲みますか。',
        'よかった。じゃ、この くすりは まいにち のみますか。',
        'May quá. Vậy thuốc này tôi uống hằng ngày ạ?'
      ],
      [
        '医者',
        'B',
        'いいえ、おなかが 痛くない ときは、飲まなくても いいです。',
        'いいえ、おなかが いたくない ときは、のまなくても いいです。',
        'Không, khi nào không đau bụng thì không cần uống cũng được.',
        '飲まなくても いいです'
      ]
    ],
    substitutions: [
      '靴を 脱がなくても いいです',
      '名前は 書かなくても いいです',
      'あした 出さなくても いいです'
    ],
    replyJa: 'あしたの 会議で 資料を 出さなければ なりませんか。',
    replyVi: 'Cuộc họp ngày mai có cần nộp tài liệu không?',
    ideas: [
      [
        '出さなくても いい',
        'いいえ、あしたは 出さなくても いいです。',
        'いいえ、あしたは ださなくても いいです。',
        'Không, ngày mai không cần nộp cũng được.'
      ],
      [
        '持って 来なくても いい',
        'いいえ、持って 来なくても いいですよ。',
        'いいえ、もって こなくても いいですよ。',
        'Không, không cần mang đến đâu.'
      ]
    ],
    tipVi:
      'Không bắt buộc dùng Vない (bỏ い) + くても いいです; thường đáp lại câu hỏi 〜なければ なりませんか.'
  }),
  'g17-5': buildKaiwaEntry({
    grammarId: 'g17-5',
    lessonId: 17,
    situationVi: 'Quầy tiếp tân phòng khám hướng dẫn cởi giày và nộp thẻ',
    turns: [
      [
        '受付',
        'A',
        'いらっしゃいませ。靴は あそこで 脱いで ください。',
        'いらっしゃいませ。くつは あそこで ぬいで ください。',
        'Chào anh. Giày thì xin anh cởi ở đằng kia ạ.',
        '靴は'
      ],
      [
        'サントス',
        'B',
        '分かりました。保険証は どう しますか。',
        'わかりました。ほけんしょうは どう しますか。',
        'Tôi hiểu rồi. Thẻ bảo hiểm thì làm thế nào ạ?',
        '保険証は'
      ],
      [
        '受付',
        'A',
        '保険証は ここに 出して ください。大きい 荷物は こちらに 置いても いいです。',
        'ほけんしょうは ここに だして ください。おおきい にもつは こちらに おいても いいです。',
        'Thẻ bảo hiểm thì anh xuất trình ở đây. Hành lý lớn thì để bên này cũng được.',
        '荷物は'
      ],
      [
        'サントス',
        'B',
        'はい、分かりました。お願いします。',
        'はい、わかりました。おねがいします。',
        'Vâng, tôi rõ rồi. Nhờ chị ạ.'
      ]
    ],
    substitutions: [
      'ごみは ここに 捨てないで ください',
      '住所は 紙に 書いて ください',
      '重い 荷物は ここに 置いて ください'
    ],
    replyJa: '「ここに ごみを 捨てないで ください」→ ごみを 主題に すると？',
    replyVi: 'Đưa ごみ lên làm chủ đề nhấn mạnh thì nói thế nào?',
    ideas: [
      [
        'ごみは ここに',
        'ごみは ここに 捨てないで ください。',
        'ごみは ここに すてないで ください。',
        'Rác thì xin đừng vứt ở đây.'
      ],
      [
        '傘は あそこに',
        '傘は あそこに 置いて ください。',
        'かさは あそこに おいて ください。',
        'Ô thì xin để ở đằng kia.'
      ]
    ],
    tipVi: 'Đưa tân ngữ lên đầu làm chủ đề câu thì thay hẳn を bằng は (không dùng をは).'
  }),
  'g17-6': buildKaiwaEntry({
    grammarId: 'g17-6',
    lessonId: 17,
    situationVi: 'Hỏi hạn chót nộp báo cáo và trả sách thư viện',
    turns: [
      [
        '山田',
        'A',
        '先生、この レポートは いつまでに 出さなければ なりませんか。',
        'せんせい、この れぽーとは いつまでに ださなければ なりませんか。',
        'Thưa thầy, báo cáo này chậm nhất khi nào phải nộp ạ?',
        'いつまでに'
      ],
      [
        '先生',
        'B',
        '金曜日の 5時までに 出して ください。',
        'きんようびの ごじまでに だして ください。',
        'Em nộp chậm nhất trước 5 giờ thứ Sáu nhé.',
        '5時までに'
      ],
      [
        '山田',
        'A',
        '分かりました。図書館の 本も 今週中に 返しますか。',
        'わかりました。としょかんの ほんも こんしゅうちゅうに かえしますか。',
        'Em hiểu rồi. Sách thư viện cũng trả trong tuần này ạ?'
      ],
      [
        '先生',
        'B',
        'いいえ、本は 来週の 水曜日までに 返して ください。',
        'いいえ、ほんは らいしゅうの すいようびまでに かえして ください。',
        'Không, sách thì trả chậm nhất trước thứ Tư tuần sau nhé.',
        '水曜日までに'
      ]
    ],
    substitutions: [
      '5時までに 帰らなければ なりません',
      '10日までに 返して ください',
      'あしたまでに 送って ください'
    ],
    replyJa: '今晩 何時までに うちへ 帰らなければ なりませんか。',
    replyVi: 'Tối nay bạn phải về nhà chậm nhất trước mấy giờ?',
    ideas: [
      [
        '10時までに',
        '10時までに 帰らなければ なりません。',
        'じゅうじまでに かえらなければ なりません。',
        'Phải về trước 10 giờ.'
      ],
      [
        '8時までに',
        '8時までに うちへ 帰ります。',
        'はちじまでに うちへ かえります。',
        'Tôi sẽ về nhà trước 8 giờ.'
      ]
    ],
    tipVi:
      'Hạn chót hoàn thành một việc dùng までに (khác với まで chỉ việc duy trì liên tục tới mốc đó).'
  })
};
