import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L23: readonly GrammarPoint[] = [
  {
    id: 'g23-1',
    pattern: 'Vる / Vない / Aい / Aな+な / N+の + とき、〜',
    meaningVi: 'Khi / Lúc... thì...',
    explanationVi:
      'Đứng trước danh từ とき, động từ dùng Vる/Vない (hoặc Vた), tính từ い giữ nguyên, tính từ な thêm な, danh từ thêm の. Thời (quá khứ/hiện tại) của vế chính đặt ở động từ cuối câu.',
    examples: [
      {
        ja: '図書館で 本を 借りる とき、カードが 要ります。',
        kana: 'としょかんで ほんを かりる とき、かーどが いります。',
        vi: 'Khi mượn sách ở thư viện, cần phải có thẻ.'
      },
      {
        ja: '暇な とき、うちへ 遊びに 来て ください。',
        kana: 'ひまな とき、うちへ あそびに きて ください。',
        vi: 'Khi nào rảnh, hãy đến nhà tôi chơi nhé.'
      },
      {
        ja: '子ども（こども）の とき、よく 川で 泳ぎました。',
        kana: 'こどもの とき、よく かわで およぎました。',
        vi: 'Hồi còn nhỏ tôi hay bơi ở sông.'
      }
    ],
    drill: {
      promptJa: '体が 悪い（　）、薬を 飲んで 早く 寝ます。',
      promptVi: 'Khi trong người không khỏe, tôi uống thuốc và đi ngủ sớm.',
      options: ['な とき', 'とき', 'の とき', 'て とき'],
      correctIndex: 1,
      hintVi: '悪い là tính từ đuôi い nên gắn trực tiếp với とき (không thêm な hay の).'
    }
  },
  {
    id: 'g23-2',
    pattern: 'Phân biệt Vる とき và Vた とき',
    meaningVi: 'Trước/Trong khi xảy ra V vs Sau khi đã xong V',
    explanationVi:
      'Vる とき diễn tả thời điểm trước khi thực hiện hành động V (chưa hoàn tất V). Vた とき diễn tả thời điểm sau khi hành động V đã hoàn thành xong.',
    examples: [
      {
        ja: '国へ 帰る とき、かばんを 買いました。（Mua ở Nhật trước khi về）',
        kana: 'くにへ かえる とき、かばんを かいました。',
        vi: 'Lúc chuẩn bị về nước, tôi đã mua chiếc cặp.'
      },
      {
        ja: '国へ 帰った とき、かばんを 買いました。（Về tới nước rồi mới mua）',
        kana: 'くにへ かえった とき、かばんを かいました。',
        vi: 'Sau khi về đến nước, tôi đã mua chiếc cặp.'
      },
      {
        ja: 'うちへ 帰った とき、「ただいま」と 言います。',
        kana: 'うちへ かえった とき、「ただいま」と いいます。',
        vi: 'Sau khi về đến nhà thì nói "Tôi đã về".'
      }
    ],
    drill: {
      promptJa:
        'Trước khi bước vào phòng giám đốc (ở ngoài cửa), bạn gõ cửa: 「部長の 部屋に （　）、ノックします。」',
      promptVi: 'Phân biệt hành động trước lúc vào vs sau khi đã vào.',
      options: ['入る とき', '入った とき', '入って とき', '入ります とき'],
      correctIndex: 0,
      hintVi: 'Gõ cửa diễn ra TRƯỚC khi bước vào phòng nên dùng Vる とき (入る とき).'
    }
  },
  {
    id: 'g23-3',
    pattern: 'Vる と、〜 (Điều kiện tất yếu / Chỉ đường)',
    meaningVi: 'Hễ làm V thì tất yếu xảy ra kết quả... / Rẽ là thấy...',
    explanationVi:
      'Diễn tả quy luật tự nhiên, cơ chế vận hành máy móc hoặc chỉ đường luôn đúng. Tuyệt đối KHÔNG dùng câu ý chí, mệnh lệnh, nhờ vả hoặc mong muốn (〜たい, 〜てください, 〜ましょう) ở vế sau と.',
    examples: [
      {
        ja: 'この ボタンを 押すと、おつりが 出ます。',
        kana: 'この ぼたんを おすと、おつりが でます。',
        vi: 'Hễ ấn nút này thì tiền thừa sẽ chạy ra.'
      },
      {
        ja: '右へ 曲がると、駅が あります。',
        kana: 'みぎへ まがると、えきが あります。',
        vi: 'Cứ rẽ phải là sẽ thấy nhà ga.'
      },
      {
        ja: '春に なると、桜が 咲きます。',
        kana: 'はるに なると、さくらが さきます。',
        vi: 'Hễ sang xuân thì hoa anh đào nở.'
      }
    ],
    drill: {
      promptJa: 'まっすぐ 行くと、（　）。（Chọn vế sau HỢP LỆ cho と）',
      promptVi: 'Lưu ý quy tắc cấm ý chí/nhờ vả ở vế sau と.',
      options: [
        '郵便局が あります。',
        '写真を 撮って ください。',
        '休みましょうか。',
        '帰りたいです。'
      ],
      correctIndex: 0,
      hintVi:
        'Vế sau と chỉ diễn tả sự việc tất yếu xảy ra (郵便局があります), không dùng ください/ましょう/たい.'
    }
  },
  {
    id: 'g23-4',
    pattern: 'N が A (Cảm nhận giác quan)',
    meaningVi: 'Âm thanh / Giọng nói / Ánh sáng / Mùi vị như thế nào',
    explanationVi:
      'Khi dùng 音 (âm thanh), 声 (giọng nói), におい (mùi), 味 (vị) làm chủ thể cảm nhận bởi các giác quan, đi với trợ từ が trước tính từ.',
    examples: [
      {
        ja: 'この 機械は 音が 大きいですね。',
        kana: 'この きかいは おとが おおきいですね。',
        vi: 'Cái máy này tiếng ồn to quá nhỉ.'
      },
      {
        ja: '外で 子どもの 声が 聞こえます。',
        kana: 'そとで こどもの こえが きこえます。',
        vi: 'Ngoài kia nghe thấy tiếng trẻ con.'
      },
      {
        ja: 'テレビの 音が 小さいですから、大きく して ください。',
        kana: 'てれびの おとが ちいさいですから、おおきく して ください。',
        vi: 'Tiếng tivi nhỏ quá nên hãy vặn to lên giúp tôi.'
      }
    ],
    drill: {
      promptJa: 'この コピー機は 少し 音（　） 変（へん）ですね。',
      promptVi: 'Máy photo này âm thanh nghe hơi lạ nhỉ.',
      options: ['を', 'が', 'に', 'で'],
      correctIndex: 1,
      hintVi: 'Đối tượng cảm nhận bằng giác quan (âm thanh, giọng nói) đi với trợ từ が.'
    }
  },
  {
    id: 'g23-5',
    pattern: 'N (địa điểm) を V chuyển động',
    meaningVi: 'Đi dọc qua / Băng qua / Đi dạo qua N',
    explanationVi:
      'Các tự động từ di chuyển dọc theo một không gian hoặc đi xuyên qua (歩きます đi bộ, 渡ります băng qua, 曲がります rẽ, 散歩します đi dạo) dùng trợ từ を để đánh dấu nơi đi qua.',
    examples: [
      {
        ja: '橋を 渡って、まっすぐ 行きます。',
        kana: 'はしを わたって、まっすぐ いきます。',
        vi: 'Băng qua cầu rồi đi thẳng.'
      },
      {
        ja: '毎朝 公園を 散歩します。',
        kana: 'まいあさ こうえんを さんぽします。',
        vi: 'Mỗi sáng tôi đi dạo trong công viên.'
      },
      {
        ja: 'あの 交差点を 左へ 曲がると、銀行が あります。',
        kana: 'あの こうさてんを ひだりへ まがると、ぎんこうが あります。',
        vi: 'Rẽ trái ở ngã tư kia là sẽ thấy ngân hàng.'
      }
    ],
    drill: {
      promptJa: 'あの 信号の 所で 横断歩道（　） 渡って ください。',
      promptVi: 'Hãy băng qua vạch kẻ đường ở chỗ đèn tín hiệu kia.',
      options: ['に', 'を', 'で', 'へ'],
      correctIndex: 1,
      hintVi:
        'Với động từ đi qua/băng qua (渡ります・歩きます・散歩します), không gian đi qua dùng trợ từ を.'
    }
  }
];
