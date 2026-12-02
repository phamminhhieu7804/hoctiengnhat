import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L03: readonly GrammarPoint[] = [
  {
    id: 'g3-1',
    pattern: 'ここ / そこ / あそこ / こちら / そちら / あちら',
    meaningVi: 'Đây / Đó / Kia (Địa điểm & Phương hướng)',
    explanationVi:
      'ここ・そこ・あそこ là đại từ chỉ địa điểm (nơi đây, nơi đó, nơi kia). こちら・そちら・あちら vừa chỉ phương hướng, vừa là cách nói lịch sự hơn thay cho ここ・そこ・あそこ.',
    examples: [
      {
        ja: 'ここは 食堂です。',
        kana: 'ここは しょくどうです。',
        vi: 'Đây là nhà ăn.'
      },
      {
        ja: '会議室は そこです。',
        kana: 'かいぎしつは そこです。',
        vi: 'Phòng họp ở ngay đó.'
      },
      {
        ja: 'エレベーターは あちらです。',
        kana: 'えれべーたーは あちらです。',
        vi: 'Thang máy ở phía đằng kia ạ.'
      }
    ],
    drill: {
      promptJa: '受付は （　）です。（Nhân viên chỉ hướng lịch sự về phía xa）',
      promptVi: 'Quầy lễ tân ở phía đằng kia ạ.',
      options: ['あれ', 'あちら', 'あの', 'どれ'],
      correctIndex: 1,
      hintVi: 'Chỉ phương hướng hoặc vị trí lịch sự ở phía xa dùng あちら.'
    }
  },
  {
    id: 'g3-2',
    pattern: 'N は [Địa điểm] です',
    meaningVi: 'N ở tại [Địa điểm]',
    explanationVi:
      'Dùng để diễn tả vị trí của người, vật hoặc địa điểm (cửa hàng, nhà vệ sinh, văn phòng...) đang nằm ở đâu.',
    examples: [
      {
        ja: 'お手洗いは あそこです。',
        kana: 'おてあらいは あそこです。',
        vi: 'Nhà vệ sinh ở đằng kia.'
      },
      {
        ja: '電話は 2階です。',
        kana: 'でんわは にかいです。',
        vi: 'Điện thoại ở tầng 2.'
      },
      {
        ja: '山田さんは 事務所です。',
        kana: 'やまださんは じむしょです。',
        vi: 'Anh Yamada đang ở văn phòng.'
      }
    ],
    drill: {
      promptJa: '靴売り場は 地下1階（　）。',
      promptVi: 'Quầy bán giày ở tầng hầm B1.',
      options: ['ですか', 'です', 'あります', 'ここ'],
      correctIndex: 1,
      hintVi: 'Mẫu câu thông báo vị trí đơn giản ở Bài 3 dùng [Địa điểm] + です.'
    }
  },
  {
    id: 'g3-3',
    pattern: 'どこ / どちら',
    meaningVi: 'Ở đâu / Phía nào (Lịch sự)',
    explanationVi:
      'どこ hỏi địa điểm thông thường; どちら hỏi phương hướng hoặc địa điểm theo cách lịch sự, đồng thời còn dùng hỏi tên đất nước, công ty, trường học.',
    examples: [
      {
        ja: 'お国は どちらですか。― ベトナムです。',
        kana: 'おくには どちらですか。― べとなむです。',
        vi: 'Đất nước của bạn là ở đâu? — Là Việt Nam.'
      },
      {
        ja: '会社は どちらですか。― パワー電気です。',
        kana: 'かいしゃは どちらですか。― ぱわーでんきです。',
        vi: 'Công ty của anh là công ty nào? — Là Điện lực Power.'
      },
      {
        ja: 'ネクタイ売り場は どこですか。― 3階です。',
        kana: 'ねくたいうりばは どこですか。― さんがいです。',
        vi: 'Quầy cà vạt ở đâu ạ? — Ở tầng 3.'
      }
    ],
    drill: {
      promptJa: 'ミラーさんの 会社は （　）ですか。― IMCです。',
      promptVi: 'Công ty của anh Miller là công ty nào? — Là IMC.',
      options: ['だれ', 'どれ', 'どちら', 'なん'],
      correctIndex: 2,
      hintVi: 'Khi hỏi tên công ty, trường học hoặc đất nước, tiếng Nhật dùng どちら (hoặc どこ).'
    }
  },
  {
    id: 'g3-4',
    pattern: 'N1(nước/hãng) の N2',
    meaningVi: 'N2 sản xuất tại / của hãng N1',
    explanationVi:
      'N1 là tên quốc gia hoặc tên nhà sản xuất, N2 là tên sản phẩm/hàng hóa. Câu hỏi cho thành phần N1 dùng nghi vấn từ どこ.',
    examples: [
      {
        ja: 'これは どこの コンピューターですか。― 日本の コンピューターです。',
        kana: 'これは どこの こんぴゅーたーですか。― にほんの こんぴゅーたーです。',
        vi: 'Đây là máy tính của nước/hãng nào? — Là máy tính của Nhật Bản.'
      },
      {
        ja: 'その 靴は イタリアの 靴です。',
        kana: 'その くつは いたりあの くつです。',
        vi: 'Đôi giày đó là giày của Ý.'
      },
      {
        ja: 'この ワインは フランスのです。',
        kana: 'この わいんは ふらんすのです。',
        vi: 'Chai rượu vang này là của Pháp.'
      }
    ],
    drill: {
      promptJa: 'それは （　）の カメラですか。― ドイツの カメラです。',
      promptVi: 'Đó là máy ảnh của nước nào? — Là máy ảnh của Đức.',
      options: ['どれ', 'どこ', 'だれ', 'なに'],
      correctIndex: 1,
      hintVi: 'Hỏi xuất xứ sản phẩm (nước nào / hãng nào) dùng どこの + N.'
    }
  },
  {
    id: 'g3-5',
    pattern: 'Hệ thống chỉ thị từ こ・そ・あ・ど',
    meaningVi: 'Bảng quy chiếu 4 nhóm chỉ thị',
    explanationVi:
      'Hệ thống nhất quán: こ (gần người nói), そ (gần người nghe), あ (xa cả hai), ど (nghi vấn). Chia đều cho Vật (これ/それ/あれ/どれ), +N (この/その/あの/どの), Địa điểm (ここ/そこ/あそこ/どこ), Phương hướng (こちら/そちら/あちら/どちら).',
    examples: [
      {
        ja: 'どれが あなたの かばんですか。',
        kana: 'どれが あなたの かばんですか。',
        vi: 'Cái nào là cặp của bạn?'
      },
      {
        ja: '会議室は あそこです。',
        kana: 'かいぎしつは あそこです。',
        vi: 'Phòng họp ở đằng kia.'
      },
      {
        ja: 'エレベーターは こちらへ どうぞ。',
        kana: 'えれべーたーは こちらへ どうぞ。',
        vi: 'Thang máy xin mời đi lối này ạ.'
      }
    ],
    drill: {
      promptJa: 'Chọn dãy từ chỉ ĐỊA ĐIỂM thuộc hệ thống こ・そ・あ・ど:',
      promptVi: 'Phân biệt nhóm Địa điểm với Vật và Phương hướng.',
      options: [
        'これ / それ / あれ / どれ',
        'この / その / あの / どの',
        'ここ / そこ / あそこ / どこ',
        'こちら / そちら / あちら / どちら'
      ],
      correctIndex: 2,
      hintVi: 'Nhóm chỉ địa điểm cơ bản là ここ・そこ・あそこ・どこ.'
    }
  },
  {
    id: 'g3-6',
    pattern: 'Biến âm tầng (〜階), tiền (〜円) & お国',
    meaningVi: 'Lưu ý đọc số đếm và danh từ lịch sự',
    explanationVi:
      'Biến âm đặc biệt: 1階 (いっかい), 3階 (さんがい), 6階 (ろっかい), 8階 (はっかい), 10階 (じゅっかい), 何階 (なんがい). Số tiền: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3000 (さんぜん), 8000 (はっせん).',
    examples: [
      {
        ja: 'ネクタイ売り場は 3階（さんがい）です。',
        kana: 'ねくたいうりばは さんがいです。',
        vi: 'Quầy cà vạt ở tầng 3.'
      },
      {
        ja: 'この ワインは 2,800円です。',
        kana: 'この わいんは にせんはっぴゃくえんです。',
        vi: 'Chai rượu vang này giá 2.800 yên.'
      },
      {
        ja: '教室は 何階（なんがい）ですか。― 6階（ろっかい）です。',
        kana: 'きょうしつは なんがいですか。― ろっかいです。',
        vi: 'Phòng học ở tầng mấy? — Ở tầng 6.'
      }
    ],
    drill: {
      promptJa: 'Cách đọc đúng của 「3階」 và 「600円」 lần lượt là:',
      promptVi: 'Chọn biến âm chuẩn cho tầng 3 và 600 yên.',
      options: [
        'さんかい / ろくひゃくえん',
        'さんがい / ろっぴゃくえん',
        'さんがい / ろくひゃくえん',
        'さんかい / ろっぴゃくえん'
      ],
      correctIndex: 1,
      hintVi: '3階 đọc さんがい (濁音化) và 600 đọc ろっぴゃく (促音+半濁音).'
    }
  }
];
