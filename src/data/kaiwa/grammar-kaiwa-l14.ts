import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwaEntry } from './grammar-kaiwa-l13-17-helper';
import { CURATED_GRAMMAR_KAIWA_L14_B } from './grammar-kaiwa-l14-part2';

const CURATED_GRAMMAR_KAIWA_L14_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g14-1': buildKaiwaEntry({
    grammarId: 'g14-1',
    lessonId: 14,
    situationVi: 'Cùng bạn ôn cách phân loại 3 nhóm động từ',
    turns: [
      [
        'キム',
        'A',
        '「起きます」は グループ1ですか。',
        '「おきます」は ぐるーぷいちですか。',
        '"Okimasu" thuộc nhóm 1 phải không?',
        '起きます'
      ],
      [
        'ミラー',
        'B',
        'いいえ、「起きます」は い段ですが、グループ2ですよ。',
        'いいえ、「おきます」は いだんですが、ぐるーぷにですよ。',
        'Không, "okimasu" có âm cột i nhưng thuộc nhóm 2 đấy.',
        'グループ2'
      ],
      [
        'キム',
        'A',
        'あっ、「借ります」と「見ます」も グループ2ですね。',
        'あっ、「かります」と「みます」も ぐるーぷにですね。',
        'À, "karimasu" và "mimasu" cũng là nhóm 2 nhỉ.',
        '借ります'
      ],
      [
        'ミラー',
        'B',
        'はい。それから「コピーします」は カタカナですから、グループ3です。',
        'はい。それから「こぴーします」は かたかなですから、ぐるーぷさんです。',
        'Đúng rồi. Còn "kopī shimasu" là từ Katakana nên thuộc nhóm 3.',
        'グループ3'
      ]
    ],
    substitutions: ['浴びます → グループ2', '貸します → グループ1', '散歩します → グループ3'],
    replyJa: '「降ります（おり）」と「話します」は 何グループですか。',
    replyVi: '"Orimasu" (xuống xe) và "hanashimasu" thuộc nhóm nào?',
    ideas: [
      [
        '降ります＝グループ2',
        '降りますは グループ2です。',
        'おりますは ぐるーぷにです。',
        'Orimasu là ngoại lệ cột i nên thuộc nhóm 2.'
      ],
      [
        '話します＝グループ1',
        '話しますは グループ1です。',
        'はなしますは ぐるーぷいちです。',
        'Hanashimasu có 2 chữ Hiragana trước します nên là nhóm 1.'
      ]
    ],
    tipVi:
      'Nhớ ngoại lệ cột i nhóm 2 (起きます, 見ます, 借ります, 降ります...) và Katakana + します là nhóm 3.'
  }),
  'g14-2': buildKaiwaEntry({
    grammarId: 'g14-2',
    lessonId: 14,
    situationVi: 'Hỏi nhau chia thể て cho đúng trước giờ kiểm tra',
    turns: [
      [
        'カリナ',
        'A',
        '「行きます」の て形は 「いいて」ですか。',
        '「いきます」の てけいは 「いいて」ですか。',
        'Thể て của "ikimasu" là "iite" hả?',
        'て形'
      ],
      [
        '佐藤',
        'B',
        'ちがいます。「行きます」は とくべつですから、「行って」ですよ。',
        'ちがいます。「いきます」は とくべつですから、「いって」ですよ。',
        'Sai rồi. "Ikimasu" là ngoại lệ nên thành "itte" nhé.',
        '行って'
      ],
      [
        'カリナ',
        'A',
        'そうでした！じゃあ、「飲みます」と「急ぎます」は？',
        'そうでした！じゃあ、「のみます」と「いそぎます」は？',
        'Đúng rồi nhỉ! Vậy còn "nomimasu" và "isogimasu"?'
      ],
      [
        '佐藤',
        'B',
        '「飲んで」と「急いで」です。濁点に 気を つけて くださいね。',
        '「のんで」と「いそいで」です。だくてんに きを つけて くださいね。',
        'Là "nonde" và "isoide". Để ý dấu tenten nhé.',
        '飲んで'
      ]
    ],
    substitutions: ['待ちます → 待って', '書きます → 書いて', '起きます → 起きて'],
    replyJa: '「呼びます」と「帰ります」の て形は 何ですか。',
    replyVi: 'Thể て của "yobimasu" và "kaerimasu" là gì?',
    ideas: [
      [
        '呼んで',
        '呼びますは 「呼んで」です。',
        'よびますは 「よんで」です。',
        'Đuôi び chuyển thành んで.'
      ],
      [
        '帰って',
        '帰りますは 「帰って」です。',
        'かえりますは 「かえって」です。',
        'Đuôi り chuyển thành って.'
      ]
    ],
    tipVi: 'Nhóm 1: いちり→って, みびに→んで, き→いて (riêng 行きます→行って), ぎ→いで, し→して.'
  }),
  'g14-3': buildKaiwaEntry({
    grammarId: 'g14-3',
    lessonId: 14,
    situationVi: 'Mời khách vào phòng và hướng dẫn chỗ ngồi',
    turns: [
      [
        '山田',
        'A',
        'ミラーさん、どうぞ 部屋に 入って ください。',
        'みらーさん、どうぞ へやに はいって ください。',
        'Anh Miller ơi, mời anh vào phòng ạ.',
        '部屋に 入って ください'
      ],
      [
        'ミラー',
        'B',
        '失礼します。かばんは どこに 置きますか。',
        'しつれいします。かばんは どこに おきますか。',
        'Tôi xin phép. Cặp xách tôi để ở đâu ạ?'
      ],
      [
        '山田',
        'A',
        'ここに 置いて、どうぞ あの いすに 座って ください。',
        'ここに おいて、どうぞ あの いすに すわって ください。',
        'Anh để ở đây rồi mời ngồi vào chiếc ghế đằng kia ạ.',
        'いすに 座って ください'
      ],
      [
        'ミラー',
        'B',
        'ありがとうございます。すみません、お茶を お願いします。',
        'ありがとうございます。すみません、おちゃを おねがいします。',
        'Cảm ơn anh. Phiền anh cho tôi xin chén trà ạ.'
      ]
    ],
    substitutions: [
      'ここに 名前を 書いて ください',
      'ドアの 前に 立って ください',
      '花屋の 前に 止めて ください'
    ],
    replyJa: 'お客様が 来ました。どう 案内しますか。',
    replyVi: 'Khách vừa đến phòng. Bạn mời khách thế nào?',
    ideas: [
      [
        'いすに 座る',
        'どうぞ この いすに 座って ください。',
        'どうぞ この いすに すわって ください。',
        'Xin mời ngồi vào chiếc ghế này.'
      ],
      [
        '中に 入る',
        'どうぞ 中に 入って ください。',
        'どうぞ なかに はいって ください。',
        'Xin mời bước vào bên trong.'
      ]
    ],
    tipVi:
      'Động từ định vị điểm đứng/ngồi/vào/đỗ (立ちます, 座ります, 入ります, 止めます) luôn dùng に.'
  }),
  'g14-4': buildKaiwaEntry({
    grammarId: 'g14-4',
    lessonId: 14,
    situationVi: 'Tìm đồng nghiệp đang bận trong văn phòng',
    turns: [
      [
        '佐藤',
        'A',
        'あれ、ミラーさんは 今 どこですか。',
        'あれ、みらーさんは いま どこですか。',
        'Ủa, anh Miller giờ đang ở đâu thế?'
      ],
      [
        '山田',
        'B',
        '会議室で 電話を かけて いますよ。',
        'かいぎしつで でんわを かけて いますよ。',
        'Anh ấy đang gọi điện ở phòng họp đấy.',
        'かけて います'
      ],
      [
        '佐藤',
        'A',
        'そうですか。じゃあ、加藤さんは どこですか。',
        'そうですか。じゃあ、かとうさんは どこですか。',
        'Vậy à. Thế còn anh Kato ở đâu?'
      ],
      [
        '山田',
        'B',
        '加藤さんは あそこで 資料を コピーして います。',
        'かとうさんは あそこで しりょうを こぴーして います。',
        'Anh Kato đang photo tài liệu đằng kia kìa.',
        'コピーして います'
      ]
    ],
    substitutions: ['新聞を 読んで います', 'メールを 書いて います', '昼ごはんを 食べて います'],
    replyJa: 'いま 何を して いますか。',
    replyVi: 'Bây giờ bạn đang làm gì?',
    ideas: [
      [
        '日本語を 勉強する',
        '今 日本語を 勉強して います。',
        'いま にほんごを べんきょうして います。',
        'Bây giờ tôi đang học tiếng Nhật.'
      ],
      [
        '音楽を 聞く',
        '部屋で 音楽を 聞いて います。',
        'へやで おんがくを きいて います。',
        'Tôi đang nghe nhạc ở phòng.'
      ]
    ],
    tipVi: 'Hành động đang diễn ra ngay lúc nói dùng Vて + います.'
  })
};

export const CURATED_GRAMMAR_KAIWA_L14: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L14_A,
  ...CURATED_GRAMMAR_KAIWA_L14_B
};
