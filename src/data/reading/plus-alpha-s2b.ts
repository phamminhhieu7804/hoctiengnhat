import type { ReadingPassage } from '../../types/curriculum';

export const PLUS_ALPHA_L24_L25: readonly ReadingPassage[] = [
  {
    id: 'read-l24-pa',
    lessonId: 24,
    kind: 'plus-alpha',
    titleJa: 'それ、英語？',
    titleVi: 'Plus Alpha: Từ đó có phải tiếng Anh không? (Bài 24)',
    paragraphsJa: [
      'かたかなの ことばは 英語から 来た ことばが 多いです。日本で 作った かたかなの ことばも たくさん ありますが、英語では ありません。ですから、英語が わかる 外国人も 意味が わかりません。',
      '1. ガソリンを 入れたいです。近くに ガソリンスタンドが ありますか。 2. 日本の 車は ハンドルが 右に あります。 3. この 荷物は 重いですから、荷物を コインロッカーに 入れてから、買い物しましょう。 4.「テレビの リモコンは？」……「その いすの 上に ありますよ。」 5. 誕生日に 父に オートバイを 買って もらいました。16歳に なりましたから、乗る ことが できます。 6.「この 部屋に コンセントが ありますか。」……「ええ、あの ソファの 右に ありますよ。」',
      '【絵の 説明（A〜F）】A：オートバイ（二輪車）/ B：テレビに 向けて 持つ リモコン / C：壁の コンセントと プラグ / D：「gas」の 看板が ある ガソリンスタンド / E：荷物を 入れる 番号付きの コインロッカー / F：車の 運転席に ある ハンドル。'
    ],
    paragraphsKana: [
      'かたかなの ことばは えいごから きた ことばが おおいです。にほんで つくった かたかなの ことばも たくさん ありますが、えいごでは ありません。ですから、えいごが わかる がいこくじんも いみが わかりません。',
      '1. ガソリンを いれたいです。ちかくに ガソリンスタンドが ありますか。 2. にほんの くるまは ハンドルが みぎに あります。 3. この にもつは おもいですから、にもつを コインロッカーに いれてから、かいものしましょう。 4.「テレビの リモコンは？」……「その いすの うえに ありますよ。」 5. たんじょうびに ちちに オートバイを かって もらいました。16さいに なりましたから、のる ことが できます。 6.「この へやに コンセントが ありますか。」……「ええ、あの ソファの みぎに ありますよ。」',
      '【えの せつめい（A〜F）】A：オートバイ（にりんしゃ）/ B：テレビに むけて もつ リモコン / C：かべの コンセントと プラグ / D：「gas」の かんばんが ある ガソリンスタンド / E：にもつを いれる ばんごうつきの コインロッカー / F：くるまの うんてんせきに ある ハンドル。'
    ],
    glossary: [
      { termJa: 'ガソリンスタンド', kana: 'ガソリンスタンド', meaningVi: 'trạm xăng (tiếng Anh: gas station)' },
      { termJa: 'ハンドル', kana: 'ハンドル', meaningVi: 'vô lăng ô tô (tiếng Anh: steering wheel)' },
      { termJa: 'コインロッカー', kana: 'コインロッカー', meaningVi: 'tủ gửi đồ bằng xu' },
      { termJa: 'リモコン', kana: 'リモコン', meaningVi: 'điều khiển từ xa (remote control)' },
      { termJa: 'オートバイ', kana: 'オートバイ', meaningVi: 'xe máy (motorcycle)' },
      { termJa: 'コンセント', kana: 'コンセント', meaningVi: 'ổ cắm điện (outlet / socket)' }
    ],
    summaryVi:
      'Bài đọc giải thích rằng nhiều từ katakana trong tiếng Nhật là từ do Nhật tự tạo (wasei-eigo), không phải tiếng Anh chuẩn nên người nước ngoài biết tiếng Anh cũng khó hiểu. Kèm bài tập nối 6 từ gạch chân (ガソリンスタンド, ハンドル, コインロッカー, リモコン, オートバイ, コンセント) với 6 bức tranh A-F ở trang 63.',
    questions: [
      {
        id: 'r24pa-q1',
        promptJa: '日本で 作った かたかなの ことばを、英語が わかる 外国人が 聞くと どうですか。',
        promptVi: 'Người nước ngoài biết tiếng Anh nghe từ katakana do Nhật tự tạo thì sẽ thế nào?',
        options: [
          'すぐ 意味が わかります',
          '英語では ないので、意味が わかりません',
          '漢字なら わかります',
          '少し 発音が 違うだけで 全部 わかります'
        ],
        correctIndex: 1,
        explanationVi: 'Đoạn mở đầu nêu rõ: 「英語では ありません。ですから、英語が わかる 外国人も 意味が わかりません。」'
      },
      {
        id: 'r24pa-q2',
        promptJa: '「ガソリンスタンド」（文1）は どの 絵ですか。',
        promptVi: 'Từ 「ガソリンスタンド」 trong câu 1 tương ứng với bức tranh nào?',
        options: [
          'A（オートバイの 絵）',
          'B（テレビと リモコンの 絵）',
          'D（gasと 書いて ある 給油所の 絵）',
          'F（車の ハンドルの 絵）'
        ],
        correctIndex: 2,
        explanationVi: 'Tranh D vẽ xe hơi đang bơm xăng dưới biển hiệu 「gas」 nên đáp án câu 1 là D.'
      },
      {
        id: 'r24pa-q3',
        promptJa: '「日本の 車は ハンドルが 右に あります。」（文2）の「ハンドル」は どの 絵ですか。',
        promptVi: 'Từ 「ハンドル」 trong câu 2 chỉ bức tranh nào?',
        options: [
          'C（壁の 差し込み口の 絵）',
          'E（番号付きの ロッカーの 絵）',
          'F（運転席の ステアリングの 絵）',
          'A（二輪車の 絵）'
        ],
        correctIndex: 2,
        explanationVi: 'Ở Nhật 「ハンドル」 là vô lăng ô tô (steering wheel), tương ứng với tranh F.'
      },
      {
        id: 'r24pa-q4',
        promptJa: '「コインロッカー」（文3）と「リモコン」（文4）の 絵の 組み合わせは どれですか。',
        promptVi: 'Cặp đáp án đúng cho 「コインロッカー」 (câu 3) và 「リモコン」 (câu 4) là?',
        options: [
          'コインロッカー：E / リモコン：B',
          'コインロッカー：B / リモコン：E',
          'コインロッカー：C / リモコン：A',
          'コインロッカー：D / リモコン：F'
        ],
        correctIndex: 0,
        explanationVi: 'Tranh E vẽ cô gái cất túi vào tủ khóa số 105 (コインロッカー). Tranh B vẽ tay cầm điều khiển hướng về TV (リモコン).'
      },
      {
        id: 'r24pa-q5',
        promptJa: '「オートバイ」（文5）と「コンセント」（文6）の 絵の 組み合わせは どれですか。',
        promptVi: 'Cặp đáp án đúng cho 「オートバイ」 (câu 5) và 「コンセント」 (câu 6) là?',
        options: [
          'オートバイ：C / コンセント：A',
          'オートバイ：A / コンセント：C',
          'オートバイ：F / コンセント：D',
          'オートバイ：E / コンセント：B'
        ],
        correctIndex: 1,
        explanationVi: 'Tranh A là xe máy (オートバイ), tranh C là ổ cắm điện trên tường kèm phích cắm (コンセント).'
      }
    ]
  },
  {
    id: 'read-l25-pa',
    lessonId: 25,
    kind: 'plus-alpha',
    titleJa: '若い 人の 考え方',
    titleVi: 'Plus Alpha: Quan điểm sống của giới trẻ 5 nước (Bài 25)',
    paragraphsJa: [
      '日本、韓国、アメリカ、イギリス、フランスの 若い 人（18歳〜24歳）に 聞きました。（平成21年内閣府 第8回世界青年意識調査）',
      '【1. 何が あったら、社会で 成功する ことが できますか（%）】a. 努力 / b. 才能 / c. 運や チャンス / d. 学歴 / e. 身分、家柄、親の 地位。日本：1位 a 79.2、2位 b 51.5、3位 c 39.3、4位 d 10.4。韓国：1位 a 66.4、2位 b 59.7、3位 d 25.8、4位 e 24.2。アメリカ：1位 a 71.7、2位 d 51.7、3位 b 45.8、4位 e 11.6。イギリス：1位 a 58.3、2位 b 57.4、3位 d 37.4、4位 e 12.9。フランス：1位 b 64.6、2位 a 62.7、3位 c 32.3、4位 d 19.8。',
      '【2. 仕事を 選ぶ とき、大切だと 思う ことは 何ですか（%）】a. 仕事の 内容 / b. 収入 / c. 職場の 雰囲気 / d. 労働時間 / e. 将来性。日本：1位 a 69.3、2位 b 67.8、3位 c 58.6、4位 d 46.2。韓国：1位 b 82.7、2位 e 49.8、3位 a 47.1、4位 d 45.4。アメリカ：1位 b 88.7、2位 d 73.9、3位 a 57.3、4位 c 54.8。イギリス：1位 b 81.4、2位 d 65.2、3位 e 49.7、4位 c 47.6。フランス：1位 b 76.8、2位 a 48.4、3位 c 45.7、4位 e 44.1。',
      '【3. 親の 意見に 従わなければ ならないと 思いますか（%）】（そう思う / どちらかといえばそう思う / どちらかといえばそう思わない / そう思わない / わからない・無回答）。日本：20.6 / 59.5 / 13.5 / 5.4 / 0.9。韓国：42.9 / 46.6 / 6.5 / 3.2 / 0.8。アメリカ：29.4 / 42.4 / 17.3 / 7.8 / 3.1。イギリス：31.4 / 44.3 / 11.7 / 10.6 / 2.1。フランス：17.6 / 44.3 / 22.3 / 15.3 / 0.5。'
    ],
    paragraphsKana: [
      'にほん、かんこく、アメリカ、イギリス、フランスの わかい ひと（18さい〜24さい）に ききました。（へいせい21ねんないかくふ だい8かいせかいせいねんいしきちょうさ）',
      '【1. なにが あったら、しゃかいで せいこうする ことが できますか（%）】a. どりょく / b. さいのう / c. うんや チャンス / d. がくれき / e. みぶん、いえがら、おやの ちい。にほん：1い a 79.2、2い b 51.5、3い c 39.3、4い d 10.4。かんこく：1い a 66.4、2い b 59.7、3い d 25.8、4い e 24.2。アメリカ：1い a 71.7、2い d 51.7、3い b 45.8、4い e 11.6。イギリス：1い a 58.3、2い b 57.4、3い d 37.4、4い e 12.9。フランス：1い b 64.6、2い a 62.7、3い c 32.3、4い d 19.8。',
      '【2. しごとを えらぶ とき、たいせつだと おもう ことは なんですか（%）】a. しごとの ないよう / b. しゅうにゅう / c. しょくばの ふんいき / d. ろうどうじかん / e. しょうらいせい。にほん：1い a 69.3、2い b 67.8、3い c 58.6、4い d 46.2。かんこく：1い b 82.7、2い e 49.8、3い a 47.1、4い d 45.4。アメリカ：1い b 88.7、2い d 73.9、3い a 57.3、4い c 54.8。イギリス：1い b 81.4、2い d 65.2、3い e 49.7、4い c 47.6。フランス：1い b 76.8、2い a 48.4、3い c 45.7、4い e 44.1。',
      '【3. おやの いけんに したがわなければ ならないと おもいますか（%）】（そうおもう / どちらかといえば そうおもう / どちらかといえば そうおもわない / そうおもわない / わからない・むかいとう）。にほん：20.6 / 59.5 / 13.5 / 5.4 / 0.9。かんこく：42.9 / 46.6 / 6.5 / 3.2 / 0.8。アメリカ：29.4 / 42.4 / 17.3 / 7.8 / 3.1。イギリス：31.4 / 44.3 / 11.7 / 10.6 / 2.1。フランス：17.6 / 44.3 / 22.3 / 15.3 / 0.5。'
    ],
    glossary: [
      { termJa: '努力', kana: 'どりょく', meaningVi: 'nỗ lực' },
      { termJa: '才能', kana: 'さいのう', meaningVi: 'tài năng' },
      { termJa: '学歴', kana: 'がくれき', meaningVi: 'học vấn, bằng cấp' },
      { termJa: '収入', kana: 'しゅうにゅう', meaningVi: 'thu nhập' },
      { termJa: '職場の雰囲気', kana: 'しょくばの ふんいき', meaningVi: 'bầu không khí nơi làm việc' },
      { termJa: '従います', kana: 'したがいます', meaningVi: 'nghe theo, tuân theo' }
    ],
    summaryVi:
      'Kết quả Khảo sát ý thức thanh niên thế giới lần 8 (tuổi 18-24) ở 5 nước Nhật, Hàn Quốc, Mỹ, Anh, Pháp về 3 chủ đề: yếu tố thành công trong xã hội, tiêu chí quan trọng nhất khi chọn việc và việc có phải nghe theo ý kiến cha mẹ hay không.',
    questions: [
      {
        id: 'r25pa-q1',
        promptJa: '社会で 成功したかったら、才能が なければ ならないと 思って いる 人が いちばん 多い 国は どこですか。',
        promptVi: 'Nước nào có tỷ lệ người nghĩ rằng cần có tài năng (才能) để thành công cao nhất?',
        options: ['日本（51.5%）', '韓国（59.7%）', 'イギリス（57.4%）', 'フランス（64.6%）'],
        correctIndex: 3,
        explanationVi: 'Ở mục b (才能), Pháp đứng đầu với 64,6%, cao hơn Hàn Quốc (59,7%), Anh (57,4%), Nhật (51,5%) và Mỹ (45,8%).'
      },
      {
        id: 'r25pa-q2',
        promptJa: '調査した 5か国の うち、成功するために「努力」を 1位に 選ばなかった 国は どこですか。',
        promptVi: 'Trong 5 nước khảo sát, nước nào không xếp yếu tố nỗ lực (努力) ở vị trí số 1?',
        options: ['日本', '韓国', 'アメリカ', 'フランス'],
        correctIndex: 3,
        explanationVi: 'Nhật, Hàn Quốc, Mỹ và Anh đều xếp a. 努力 ở hạng 1; chỉ có Pháp xếp b. 才能 (64,6%) hạng 1 và a. 努力 (62,7%) hạng 2.'
      },
      {
        id: 'r25pa-q3',
        promptJa: '仕事を 選ぶ とき、「仕事の 内容」が 1番 大切だと 思って いる 人が 多い 国は どこですか。',
        promptVi: 'Khi chọn việc, nước nào đặt nội dung công việc (仕事の内容) lên vị trí số 1?',
        options: ['日本（69.3%）', '韓国（47.1%）', 'アメリカ（57.3%）', 'フランス（48.4%）'],
        correctIndex: 0,
        explanationVi: 'Chỉ có Nhật Bản xếp a. 仕事の内容 (69,3%) ở hạng 1, cao hơn b. 収入 (67,8%).'
      },
      {
        id: 'r25pa-q4',
        promptJa: '韓国、アメリカ、イギリス、フランスで、仕事を 選ぶ とき 1番 大切だと 思って いる ことは 何ですか。',
        promptVi: 'Ở Hàn Quốc, Mỹ, Anh và Pháp, tiêu chí số 1 khi chọn việc là gì?',
        options: ['仕事の 内容', '収入', '職場の 雰囲気', '労働時間'],
        correctIndex: 1,
        explanationVi: 'Cả 4 nước đều chọn b. 収入 ở hạng 1: Mỹ 88,7%, Hàn Quốc 82,7%, Anh 81,4% và Pháp 76,8%.'
      },
      {
        id: 'r25pa-q5',
        promptJa: '親と 意見が 違ったら、従わなくても いいと 思って いる 人が いちばん 多い 国は どこですか。',
        promptVi: 'Nước nào có tỷ lệ người nghĩ không cần nghe theo nếu khác ý kiến cha mẹ cao nhất?',
        options: ['日本（18.9%）', '韓国（9.7%）', 'アメリカ（25.1%）', 'フランス（37.6%）'],
        correctIndex: 3,
        explanationVi: 'Cộng 2 cột không đồng ý (どちらかといえばそう思わない + そう思わない): Pháp 22,3 + 15,3 = 37,6%, cao nhất trong 5 nước (Mỹ 25,1%, Anh 22,3%, Nhật 18,9%, Hàn Quốc 9,7%).'
      }
    ]
  }
];
