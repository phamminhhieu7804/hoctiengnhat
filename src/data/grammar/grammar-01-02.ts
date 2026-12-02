import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L01: readonly GrammarPoint[] = [
  {
    id: 'g1-1',
    pattern: 'N1 は N2 です',
    meaningVi: 'N1 là N2 (Khẳng định)',
    explanationVi:
      'Trợ từ は (đọc là wa) đánh dấu chủ đề N1 đứng trước. です đặt ở cuối câu để biểu thị sự phán đoán và thái độ lịch sự đối với người nghe.',
    examples: [
      {
        ja: 'わたしは マイク・ミラーです。',
        kana: 'わたしは まいく・みらーです。',
        vi: 'Tôi là Mike Miller.'
      },
      {
        ja: 'わたしは エンジニアです。',
        kana: 'わたしは えんじにあです。',
        vi: 'Tôi là kỹ sư.'
      }
    ]
  },
  {
    id: 'g1-2',
    pattern: 'N1 は N2 じゃ(では) ありません',
    meaningVi: 'N1 không phải là N2 (Phủ định)',
    explanationVi:
      'じゃ ありません dùng phổ biến trong hội thoại hằng ngày. では ありません mang sắc thái trang trọng hơn, hay dùng trong văn viết hoặc phát biểu lịch sự.',
    examples: [
      {
        ja: 'サントスさんは 学生じゃ ありません。',
        kana: 'さんとすさんは がくせいじゃ ありません。',
        vi: 'Anh Santos không phải là sinh viên.'
      },
      {
        ja: 'ミラーさんは 医者では ありません。',
        kana: 'みらーさんは いしゃでは ありません。',
        vi: 'Anh Miller không phải là bác sĩ.'
      }
    ]
  },
  {
    id: 'g1-3',
    pattern: 'N1 は N2 ですか',
    meaningVi: 'N1 có phải là N2 không? / Câu hỏi nghi vấn từ',
    explanationVi:
      'Thêm trợ từ か vào cuối câu khẳng định và lên giọng ở cuối câu để tạo câu hỏi. Nếu là câu hỏi có nghi vấn từ (だれ, なんさい, どなた), giữ nguyên cấu trúc vị trí và trả lời trực tiếp vào nội dung được hỏi.',
    examples: [
      {
        ja: 'ミラーさんは 会社員ですか。― はい、会社員です。',
        kana: 'みらーさんは かいしゃいんですか。― はい、かいしゃいんです。',
        vi: 'Anh Miller có phải nhân viên công ty không? — Vâng, là nhân viên công ty.'
      },
      {
        ja: 'あの方は どなたですか。― ワットさんです。',
        kana: 'あのかたは どなたですか。― わっとさんです。',
        vi: 'Vị kia là ai ạ? — Là thầy Watt.'
      }
    ]
  },
  {
    id: 'g1-4',
    pattern: 'N も',
    meaningVi: 'N cũng vậy',
    explanationVi:
      'Dùng trợ từ も thay thế cho は khi chủ đề N có cùng tính chất, nghề nghiệp hoặc trạng thái với danh từ đã được nhắc đến ở câu trước.',
    examples: [
      {
        ja: 'ミラーさんは 会社員です。グプタさんも 会社員です。',
        kana: 'みらーさんは かいしゃいんです。ぐぷたさんも かいしゃいんです。',
        vi: 'Anh Miller là nhân viên công ty. Anh Gupta cũng là nhân viên công ty.'
      }
    ]
  },
  {
    id: 'g1-5',
    pattern: 'N1 の N2',
    meaningVi: 'N2 thuộc N1 (Cơ quan, tổ chức)',
    explanationVi:
      'Trong Bài 1, N1 thường chỉ cơ quan, trường học hoặc tổ chức mà N2 (người/chức vụ) trực thuộc. Trợ từ の nối hai danh từ với nhau.',
    examples: [
      {
        ja: 'ミラーさんは IMCの 社員です。',
        kana: 'みらーさんは IMCの しゃいんです。',
        vi: 'Anh Miller là nhân viên của công ty IMC.'
      },
      {
        ja: 'カリナさんは 富士大学の 学生です。',
        kana: 'かりなさんは ふじだいがくの がくせいです。',
        vi: 'Chị Karina là sinh viên trường Đại học Fuji.'
      }
    ]
  },
  {
    id: 'g1-6',
    pattern: '〜さん / 〜ちゃん',
    meaningVi: 'Hậu tố xưng hô lịch sự & thân mật',
    explanationVi:
      '〜さん gắn sau tên người khác để tỏ sự tôn trọng (không bao giờ tự gắn vào tên mình). Với trẻ nhỏ dùng 〜ちゃん. Trong tiếng Nhật nên gọi tên + さん và tránh gọi trực tiếp あなた khi đã biết tên.',
    examples: [
      {
        ja: 'あの子は タワポンちゃんですか。',
        kana: 'あのこは たわぽんちゃんですか。',
        vi: 'Bé kia là bé Thawaphon phải không?'
      }
    ]
  }
];

export const GRAMMAR_L02: readonly GrammarPoint[] = [
  {
    id: 'g2-1',
    pattern: 'これ / それ / あれ',
    meaningVi: 'Cái này / Cái đó / Cái kia',
    explanationVi:
      'Đại từ chỉ vật dùng độc lập làm chủ ngữ hoặc bổ ngữ: これ (gần người nói), それ (gần người nghe), あれ (xa cả hai người).',
    examples: [
      {
        ja: 'それは 辞書ですか。',
        kana: 'それは じしょですか。',
        vi: 'Cái đó có phải là quyển từ điển không?'
      },
      {
        ja: 'あれは テレホンカードです。',
        kana: 'あれは てれほんかーどです。',
        vi: 'Cái kia là thẻ điện thoại.'
      }
    ]
  },
  {
    id: 'g2-2',
    pattern: 'この N / その N / あの N',
    meaningVi: 'N này / N đó / N kia',
    explanationVi:
      'Từ chỉ định luôn phải đi kèm trực tiếp trước một danh từ N để xác định rõ đối tượng (vật hoặc người).',
    examples: [
      {
        ja: 'この 本は わたしのです。',
        kana: 'この ほんは わたしのです。',
        vi: 'Quyển sách này là của tôi.'
      },
      {
        ja: 'あの 方は だれですか。',
        kana: 'あの かたは だれですか。',
        vi: 'Vị kia là ai?'
      }
    ]
  },
  {
    id: 'g2-3',
    pattern: 'そうです / ちがいます',
    meaningVi: 'Đúng vậy / Không phải',
    explanationVi:
      'Cách trả lời ngắn gọn cho câu hỏi xác nhận danh từ (〜は 〜ですか). Dùng はい、そうです khi đồng ý và いいえ、ちがいます khi phủ nhận.',
    examples: [
      {
        ja: 'それは テレホンカードですか。― はい、そうです。',
        kana: 'それは てれほんかーどですか。― はい、そうです。',
        vi: 'Cái đó là thẻ điện thoại phải không? — Vâng, đúng rồi.'
      },
      {
        ja: 'これは ボールペンですか。― いいえ、ちがいます。シャープペンシルです。',
        kana: 'これは ぼーるぺんですか。― いいえ、ちがいます。しゃーぷぺんしるです。',
        vi: 'Cái này là bút bi à? — Không phải. Là bút chì kim.'
      }
    ]
  },
  {
    id: 'g2-4',
    pattern: '〜か、〜か',
    meaningVi: 'Là A hay là B? (Câu hỏi lựa chọn)',
    explanationVi:
      'Dùng khi người nói muốn người nghe chọn một trong hai khả năng trở lên. Khi trả lời, nêu thẳng phương án đúng, không dùng はい hay いいえ.',
    examples: [
      {
        ja: 'これは 「9」ですか、「7」ですか。― 「9」です。',
        kana: 'これは 「きゅう」ですか、「なな」ですか。― 「きゅう」です。',
        vi: 'Đây là số 9 hay số 7? — Là số 9.'
      }
    ]
  },
  {
    id: 'g2-5',
    pattern: 'N1 の N2 (Nội dung & Sở hữu)',
    meaningVi: 'N2 về N1 / N2 của N1',
    explanationVi:
      'Biểu thị nội dung hoặc chủ sở hữu của danh từ N2. N1 chỉ lĩnh vực/chủ đề sách báo (日本語の本) hoặc người sở hữu vật (わたしの傘).',
    examples: [
      {
        ja: 'これは コンピューターの 本です。',
        kana: 'これは こんぴゅーたーの ほんです。',
        vi: 'Đây là sách về máy vi tính.'
      },
      {
        ja: 'それは わたしの かさです。',
        kana: 'それは わたしの かさです。',
        vi: 'Cái đó là ô của tôi.'
      }
    ]
  },
  {
    id: 'g2-6',
    pattern: 'N の (Thay thế danh từ)',
    meaningVi: 'Cái của N',
    explanationVi:
      'Khi danh từ chỉ đồ vật ở sau の đã rõ trong ngữ cảnh, có thể lược bỏ danh từ đó để tránh lặp lại (chỉ áp dụng cho vật, không dùng thay cho người).',
    examples: [
      {
        ja: 'あれは だれの かばんですか。― 佐藤さんのです。',
        kana: 'あれは だれの かばんですか。― さとうさんのです。',
        vi: 'Kia là cặp của ai? — Là (cái) của chị Sato.'
      }
    ]
  },
  {
    id: 'g2-7',
    pattern: 'お〜 (Tiền tố lịch sự)',
    meaningVi: 'Thêm お vào trước danh từ',
    explanationVi:
      'Tiền tố お gắn trước một số danh từ thông dụng để tăng sắc thái lịch sự và trang nhã trong giao tiếp (ví dụ: おみやげ, おさけ, おちゃ).',
    examples: [
      {
        ja: 'これは 日本の おみやげです。',
        kana: 'これは にほんの おみやげです。',
        vi: 'Đây là quà lưu niệm của Nhật Bản.'
      }
    ]
  },
  {
    id: 'g2-8',
    pattern: 'そうですか',
    meaningVi: 'Thế à / Vậy ạ',
    explanationVi:
      'Dùng khi người nghe tiếp nhận một thông tin mới từ người nói, đọc hạ giọng nhẹ ở cuối câu để biểu thị sự xác nhận đã hiểu.',
    examples: [
      {
        ja: 'この かさは あなたのですか。― いいえ、ミラーさんのです。― そうですか。',
        kana: 'この かさは あなたのですか。― いいえ、みらーさんのです。― そうですか。',
        vi: 'Chiếc ô này của bạn à? — Không, của anh Miller. — Vậy ạ.'
      }
    ]
  }
];
