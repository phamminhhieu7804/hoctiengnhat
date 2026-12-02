import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L02: readonly GrammarPoint[] = [
  {
    id: 'g2-1',
    pattern: 'これ / それ / あれ',
    meaningVi: 'Cái này / Cái đó / Cái kia',
    explanationVi:
      'Đại từ chỉ vật dùng độc lập làm chủ ngữ hoặc bổ ngữ: これ (gần người nói), それ (gần người nghe), あれ (xa cả hai người).',
    examples: [
      {
        ja: 'これは 辞書ですか。',
        kana: 'これは じしょですか。',
        vi: 'Cái này có phải là quyển từ điển không?'
      },
      {
        ja: 'それは わたしの かぎです。',
        kana: 'それは わたしの かぎです。',
        vi: 'Cái đó là chìa khóa của tôi.'
      },
      {
        ja: 'あれは テレホンカードです。',
        kana: 'あれは てれほんかーどです。',
        vi: 'Cái kia là thẻ điện thoại.'
      }
    ],
    drill: {
      promptJa: '（　）は ボールペンですか。（Vật đang nằm trong tay người nghe）',
      promptVi: 'Cái đó có phải là bút bi không?',
      options: ['これ', 'それ', 'あれ', 'この'],
      correctIndex: 1,
      hintVi: 'Vật ở gần người nghe dùng それ đứng độc lập trước は.'
    }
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
        ja: 'その 時計は いくらですか。',
        kana: 'その とけいは いくらですか。',
        vi: 'Chiếc đồng hồ đó giá bao nhiêu?'
      },
      {
        ja: 'あの 方は どなたですか。',
        kana: 'あの かたは どなたですか。',
        vi: 'Vị kia là ai vậy ạ?'
      }
    ],
    drill: {
      promptJa: '（　）ノートは カリナさんのです。',
      promptVi: 'Quyển vở này là của chị Karina.',
      options: ['これ', 'それ', 'この', 'ここ'],
      correctIndex: 2,
      hintVi: 'Vì ngay sau chỗ trống có danh từ ノート nên bắt buộc dùng この/その/あの.'
    }
  },
  {
    id: 'g2-3',
    pattern: 'そうです / ちがいます',
    meaningVi: 'Đúng vậy / Không phải',
    explanationVi:
      'Cách trả lời ngắn gọn cho câu hỏi xác nhận danh từ (〜は 〜ですか). Dùng はい、そうです khi đồng ý và いいえ、ちがいます khi phủ nhận.',
    examples: [
      {
        ja: 'それは 辞書ですか。― はい、そうです。',
        kana: 'それは じしょですか。― はい、そうです。',
        vi: 'Cái đó là từ điển phải không? — Vâng, đúng rồi.'
      },
      {
        ja: 'これは ボールペンですか。― いいえ、ちがいます。シャープペンシルです。',
        kana: 'これは ぼーるぺんですか。― いいえ、ちがいます。しゃーぷぺんしるです。',
        vi: 'Cái này là bút bi à? — Không phải. Là bút chì kim.'
      },
      {
        ja: 'あれは 新聞ですか。― いいえ、ちがいます。雑誌です。',
        kana: 'あれは しんぶんですか。― いいえ、ちがいます。ざっしです。',
        vi: 'Kia là báo à? — Không phải. Là tạp chí.'
      }
    ],
    drill: {
      promptJa: 'それは 手帳ですか。― いいえ、（　）。メモ帳です。',
      promptVi: 'Đó là sổ tay phải không? — Không, không phải. Là giấy nhớ.',
      options: ['そうです', 'そうじゃありません / ちがいます', 'わかります', 'あります'],
      correctIndex: 1,
      hintVi: 'Phủ nhận một danh từ vừa hỏi dùng いいえ、ちがいます (hoặc そうじゃありません).'
    }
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
      },
      {
        ja: 'それは 新聞ですか、雑誌ですか。― 雑誌です。',
        kana: 'それは しんぶんですか、ざっしですか。― ざっしです。',
        vi: 'Đó là báo hay tạp chí? — Là tạp chí.'
      },
      {
        ja: 'ミラーさんは アメリカ人ですか、イギリス人ですか。― アメリカ人です。',
        kana: 'みらーさんは あめりかじんですか、いぎりすじんですか。― あめりかじんです。',
        vi: 'Anh Miller là người Mỹ hay người Anh? — Là người Mỹ.'
      }
    ],
    drill: {
      promptJa: 'これは えんぴつですか、ボールペンですか。―（　）。',
      promptVi: 'Chọn câu trả lời ĐÚNG cho câu hỏi lựa chọn.',
      options: [
        'はい、そうです。',
        'いいえ、ちがいます。',
        'ボールペンです。',
        'はい、ボールペンです。'
      ],
      correctIndex: 2,
      hintVi: 'Câu hỏi lựa chọn ~か、~か trả lời thẳng đối tượng được chọn, KHÔNG dùng はい/いいえ.'
    }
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
        vi: 'Cái đó là chiếc ô của tôi.'
      },
      {
        ja: 'あれは だれの かばんですか。― 佐藤さんの かばんです。',
        kana: 'あれは だれの かばんですか。― さとうさんの かばんです。',
        vi: 'Kia là chiếc cặp của ai? — Là cặp của chị Sato.'
      }
    ],
    drill: {
      promptJa: 'これは （　）の本ですか。― 自動車の本です。',
      promptVi: 'Đây là sách về cái gì vậy? — Là sách về ô tô.',
      options: ['だれ', '何（なん）', 'どこ', 'どれ'],
      correctIndex: 1,
      hintVi: 'Hỏi về nội dung/chủ đề sách báo dùng 何の (なんの + N).'
    }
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
      },
      {
        ja: 'この 傘は あなたのですか。― いいえ、わたしのではありません。',
        kana: 'この かさは あなたのですか。― いいえ、わたしのではありません。',
        vi: 'Chiếc ô này của bạn à? — Không, không phải của tôi.'
      },
      {
        ja: 'その 鍵は だれのですか。― 山田さんのです。',
        kana: 'その かぎは だれのですか。― やまださんのです。',
        vi: 'Chiếc chìa khóa đó của ai? — Là của anh Yamada.'
      }
    ],
    drill: {
      promptJa: 'この カメラは ミラーさんのですか。― はい、（　）。',
      promptVi: 'Chiếc máy ảnh này của anh Miller à? — Vâng, của anh ấy.',
      options: ['ミラーさんです', 'ミラーさんのです', 'ミラーさんの人です', 'わたしのカメラ'],
      correctIndex: 1,
      hintVi: 'Lược bỏ danh từ chỉ vật カメラ phía sau, giữ lại ミラーさんのです.'
    }
  },
  {
    id: 'g2-7',
    pattern: 'お〜 (Tiền tố lịch sự)',
    meaningVi: 'Thêm お vào trước danh từ',
    explanationVi:
      'Tiền tố お gắn trước một số danh từ thông dụng để tăng sắc thái lịch sự và trang nhã trong giao tiếp (ví dụ: おみやげ, おさけ, おちゃ).',
    examples: [
      {
        ja: 'これは 日本の お土産（おみやげ）です。',
        kana: 'これは にほんの おみやげです。',
        vi: 'Đây là quà lưu niệm của Nhật Bản.'
      },
      {
        ja: 'どうぞ お茶（おちゃ）を 飲んで ください。',
        kana: 'どうぞ おちゃを のんで ください。',
        vi: 'Xin mời anh uống trà.'
      },
      {
        ja: 'お名前（おなまえ）は 何ですか。',
        kana: 'おなまえは なんですか。',
        vi: 'Tên của anh/chị là gì ạ?'
      }
    ],
    drill: {
      promptJa: 'あのう、これ、日本の（　）です。どうぞ。',
      promptVi: 'À, cái này là quà của Nhật ạ. Xin mời.',
      options: ['おみやげ', 'おペン', 'おテレビ', 'おノート'],
      correctIndex: 0,
      hintVi: 'Tiền tố お đi với từ thuần Nhật như おみやげ, おちゃ; không gắn vào từ ngoại lai.'
    }
  },
  {
    id: 'g2-8',
    pattern: 'そうですか',
    meaningVi: 'Thế à / Vậy ạ',
    explanationVi:
      'Dùng khi người nghe tiếp nhận một thông tin mới từ người nói, đọc hạ giọng nhẹ ở cuối câu để biểu thị sự xác nhận đã hiểu.',
    examples: [
      {
        ja: 'この 傘は あなたのですか。― いいえ、ミラーさんのです。― そうですか。',
        kana: 'この かさは あなたのですか。― いいえ、みらーさんのです。― そうですか。',
        vi: 'Chiếc ô này của bạn à? — Không, của anh Miller. — Vậy ạ.'
      },
      {
        ja: 'あの 人は 英語の 先生です。― そうですか。',
        kana: 'あの ひとは えいごの せんせいです。― そうですか。',
        vi: 'Người kia là giáo viên tiếng Anh đấy. — Thế ạ.'
      },
      {
        ja: 'これは チョコレートじゃありません。石鹸（せっけん）です。― ああ、そうですか。',
        kana: 'これは ちょこれーとじゃありません。せっけんです。― ああ、そうですか。',
        vi: 'Cái này không phải sô-cô-la đâu. Là xà phòng đấy. — À, thế ạ.'
      }
    ],
    drill: {
      promptJa: 'この 手帳は 社長のですよ。― ああ、（　）。どうも。',
      promptVi: 'Quyển sổ này của giám đốc đấy. — À, vậy ạ. Cảm ơn.',
      options: ['ちがいます', 'そうですか', 'どうぞ', 'いくらですか'],
      correctIndex: 1,
      hintVi: 'Khi tiếp nhận một thông tin mới từ người nói, đáp bằng そうですか (hạ giọng).'
    }
  }
];
