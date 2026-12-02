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
        ja: '山田さんは 銀行員です。',
        kana: 'やまださんは ぎんこういんです。',
        vi: 'Anh Yamada là nhân viên ngân hàng.'
      },
      {
        ja: 'サントスさんは ブラジル人です。',
        kana: 'さんとすさんは ぶらじるじんです。',
        vi: 'Anh Santos là người Brazil.'
      }
    ],
    drill: {
      promptJa: 'わたし（　）IMCの 会社員です。',
      promptVi: 'Tôi là nhân viên công ty IMC.',
      options: ['は', 'の', 'も', 'を'],
      correctIndex: 0,
      hintVi: 'Dùng trợ từ は (đọc là wa) để đánh dấu chủ đề đứng trước.'
    }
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
      },
      {
        ja: 'ワンさんは エンジニアじゃ ありません。教師です。',
        kana: 'わんさんは えんじにあじゃ ありません。きょうしです。',
        vi: 'Anh Wang không phải là kỹ sư. Anh ấy là giáo viên.'
      }
    ],
    drill: {
      promptJa: 'カリナさんは 医者（　）。学生です。',
      promptVi: 'Chị Karina không phải là bác sĩ. Là sinh viên.',
      options: ['です', 'じゃ ありません', 'ですか', 'でした'],
      correctIndex: 1,
      hintVi: 'Phủ định hiện tại của です dùng じゃ(では) ありません.'
    }
  },
  {
    id: 'g1-3',
    pattern: 'N1 は N2 ですか',
    meaningVi: 'N1 có phải là N2 không? / Câu hỏi nghi vấn từ',
    explanationVi:
      'Thêm trợ từ か vào cuối câu khẳng định và lên giọng ở cuối câu để tạo câu hỏi. Nếu là câu hỏi có nghi vấn từ (だれ, なんさい, どなた), giữ nguyên vị trí và trả lời trực tiếp.',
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
      },
      {
        ja: 'テレサちゃんは 何歳ですか。― 9歳です。',
        kana: 'てれさちゃんは なんさいですか。― きゅうさいです。',
        vi: 'Bé Teresa mấy tuổi rồi? — 9 tuổi ạ.'
      }
    ],
    drill: {
      promptJa: 'あの方は （　） ですか。― さくら大学の ワット先生です。',
      promptVi: 'Vị kia là ai ạ? — Là thầy Watt của ĐH Sakura.',
      options: ['だれ', 'どなた', 'なんさい', 'どこ'],
      correctIndex: 1,
      hintVi: 'Khi hỏi lịch sự cho あの方 (vị kia), dùng どなた thay cho だれ.'
    }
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
      },
      {
        ja: 'わたしは 研究者です。ワンさんも 研究者ですか。',
        kana: 'わたしは けんきゅうしゃです。わんさんも けんきゅうしゃですか。',
        vi: 'Tôi là nhà nghiên cứu. Anh Wang cũng là nhà nghiên cứu à?'
      },
      {
        ja: 'カリナさんは 学生です。マリアさんも 学生です。',
        kana: 'かりなさんは がくせいです。まりあさんも がくせいです。',
        vi: 'Chị Karina là sinh viên. Chị Maria cũng là sinh viên.'
      }
    ],
    drill: {
      promptJa: 'ワンさんは 医者です。イーさん（　）医者です。',
      promptVi: 'Anh Wang là bác sĩ. Chị Lee cũng là bác sĩ.',
      options: ['は', 'も', 'の', 'か'],
      correctIndex: 1,
      hintVi: 'Dùng も thay cho は khi đối tượng mới có cùng thông tin với câu trước.'
    }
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
        kana: 'みらーさんは いーえむしーの しゃいんです。',
        vi: 'Anh Miller là nhân viên của công ty IMC.'
      },
      {
        ja: 'カリナさんは 富士大学の 学生です。',
        kana: 'かりなさんは ふじだいがくの がくせいです。',
        vi: 'Chị Karina là sinh viên trường Đại học Fuji.'
      },
      {
        ja: 'ワットさんは さくら大学の 先生です。',
        kana: 'わっとさんは さくらだいがくの せんせいです。',
        vi: 'Thầy Watt là giáo viên của trường Đại học Sakura.'
      }
    ],
    drill: {
      promptJa: 'わたしは 神戸病院（　）医者です。',
      promptVi: 'Tôi là bác sĩ của bệnh viện Kobe.',
      options: ['は', 'も', 'の', 'へ'],
      correctIndex: 2,
      hintVi: 'Nối tên cơ quan (神戸病院) với nghề nghiệp (医者) dùng trợ từ の.'
    }
  },
  {
    id: 'g1-6',
    pattern: '〜さん / 〜ちゃん',
    meaningVi: 'Hậu tố xưng hô lịch sự & thân mật',
    explanationVi:
      '〜さん gắn sau tên người khác để tỏ sự tôn trọng (không bao giờ tự gắn vào tên mình). Với trẻ nhỏ dùng 〜ちゃん. Trong tiếng Nhật nên gọi tên + さん và tránh gọi trực tiếp あなた khi đã biết tên.',
    examples: [
      {
        ja: 'あの子は テレサちゃんですか。',
        kana: 'あのこは てれさちゃんですか。',
        vi: 'Bé kia là bé Teresa phải không?'
      },
      {
        ja: '初めまして。山田です。（Không tự nói 山田さんです）',
        kana: 'はじめまして。やまだです。',
        vi: 'Rất hân hạnh được gặp. Tôi là Yamada.'
      },
      {
        ja: '佐藤さんは どちらですか。',
        kana: 'さとうさんは どちらですか。',
        vi: 'Chị Sato ở đâu ạ?'
      }
    ],
    drill: {
      promptJa: 'Câu nào giới thiệu bản thân ĐÚNG khi tên bạn là Tanaka?',
      promptVi: 'Chọn cách tự xưng chuẩn lịch sự của người Nhật.',
      options: [
        'わたしは 田中さんです。',
        'わたしは 田中です。',
        'あなたは 田中です。',
        '田中ちゃんです。'
      ],
      correctIndex: 1,
      hintVi: 'Tuyệt đối không tự gắn さん hay ちゃん vào tên của chính mình.'
    }
  }
];
