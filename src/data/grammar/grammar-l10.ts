import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L10: readonly GrammarPoint[] = [
  {
    id: 'g10-1',
    pattern: 'N が あります / います',
    meaningVi: 'Có (tồn tại) đồ vật / người & động vật',
    explanationVi:
      'あります dùng cho đồ vật, thực vật và những vật không tự di chuyển. います dùng cho người và động vật (sinh vật tự di chuyển).',
    examples: [
      {
        ja: 'あそこに コンビニが あります。',
        kana: 'あそこに こんびにが あります。',
        vi: 'Đằng kia có một cửa hàng tiện lợi.'
      },
      {
        ja: 'ロビーに 佐藤さんが います。',
        kana: 'ろびーに さとうさんが います。',
        vi: 'Ở sảnh có chị Sato.'
      },
      {
        ja: '公園に 桜の 木が たくさん あります。',
        kana: 'こうえんに さくらの きが たくさん あります。',
        vi: 'Trong công viên có rất nhiều cây anh đào.'
      }
    ],
    drill: {
      promptJa: '庭に 白い 猫（　）。',
      promptVi: 'Ngoài sân có một con mèo trắng.',
      options: ['が あります', 'が います', 'を います', 'で あります'],
      correctIndex: 1,
      hintVi: 'Động vật (mèo) tự di chuyển được nên dùng います và trợ từ が.'
    }
  },
  {
    id: 'g10-2',
    pattern: '[Địa điểm] に N が あります / います',
    meaningVi: 'Ở [Địa điểm] có N',
    explanationVi:
      'Mẫu câu giới thiệu sự tồn tại của một đối tượng N tại nơi chốn cụ thể. Trợ từ に đánh dấu nơi tồn tại; câu hỏi cho N dùng 何 (đồ vật) hoặc だれ (người).',
    examples: [
      {
        ja: 'わたしの 部屋に 机が あります。',
        kana: 'わたしの へやに つくえが あります。',
        vi: 'Trong phòng tôi có một cái bàn.'
      },
      {
        ja: '公園に だれも いません。',
        kana: 'こうえんに だれも いません。',
        vi: 'Ở công viên không có ai cả.'
      },
      {
        ja: '冷蔵庫の 中に 何が ありますか。― ビールと 卵が あります。',
        kana: 'れいぞうこの なかに なにが ありますか。― びーると たまごが あります。',
        vi: 'Trong tủ lạnh có gì thế? — Có bia và trứng.'
      }
    ],
    drill: {
      promptJa: '教室（　） ワット先生が います。',
      promptVi: 'Ở trong lớp học có thầy Watt.',
      options: ['で', 'を', 'に', 'へ'],
      correctIndex: 2,
      hintVi: 'Với động từ chỉ sự tồn tại います・あります, nơi chốn phải dùng trợ từ に.'
    }
  },
  {
    id: 'g10-3',
    pattern: 'N は [Địa điểm] に あります / います',
    meaningVi: 'N đang ở tại [Địa điểm]',
    explanationVi:
      'Đặt N lên làm chủ đề bằng trợ từ は khi muốn thông báo hoặc hỏi vị trí hiện tại của một đối tượng N đã biết trước.',
    examples: [
      {
        ja: 'ミラーさんは 事務所に います。',
        kana: 'みらーさんは じむしょに います。',
        vi: 'Anh Miller đang ở văn phòng.'
      },
      {
        ja: '東京ディズニーランドは 千葉県に あります。',
        kana: 'とうきょうでぃずにーらんどは ちばけんに あります。',
        vi: 'Tokyo Disneyland ở tỉnh Chiba.'
      },
      {
        ja: 'パスポートは かばんの 中に あります。',
        kana: 'ぱすぽーとは かばんの なかに あります。',
        vi: 'Hộ chiếu ở bên trong chiếc cặp.'
      }
    ],
    drill: {
      promptJa: 'あのう、切手売り場は どこに （　）。',
      promptVi: 'Xin lỗi, quầy bán tem ở đâu ạ?',
      options: ['いますか', 'ありますか', 'しますか', '行きますか'],
      correctIndex: 1,
      hintVi: 'Quầy hàng / địa điểm là vật cố định nên dùng ありますか.'
    }
  },
  {
    id: 'g10-4',
    pattern: 'N1 の N2 (11 danh từ chỉ vị trí)',
    meaningVi: 'Ở phía trên/dưới/trước/sau/trong/ngoài... của N1',
    explanationVi:
      'N2 là một trong 11 danh từ vị trí: うえ (trên), した (dưới), まえ (trước), うしろ (sau), みぎ (phải), ひだり (trái), なか (trong), そと (ngoài), となり (bên cạnh), ちかく (gần), あいだ (giữa).',
    examples: [
      {
        ja: '机の 上に 写真が あります。',
        kana: 'つくえの うえに しゃしんが あります。',
        vi: 'Ở trên bàn có tấm ảnh.'
      },
      {
        ja: '郵便局は 銀行と 本屋の 間に あります。',
        kana: 'ゆうびんきょくは ぎんこうと ほんやの あいだに あります。',
        vi: 'Bưu điện nằm ở giữa ngân hàng và hiệu sách.'
      },
      {
        ja: 'わたしの 家の 近くに 公園が あります。',
        kana: 'わたしの いえの ちかくに こうえんが あります。',
        vi: 'Ở gần nhà tôi có một công viên.'
      }
    ],
    drill: {
      promptJa: '喫茶店は 花屋（　） スーパーの 間に あります。',
      promptVi: 'Quán cà phê nằm giữa tiệm hoa và siêu thị.',
      options: ['や', 'と', 'の', 'に'],
      correctIndex: 1,
      hintVi: 'Cấu trúc chỉ khoảng giữa hai đối tượng luôn là A と B の 間(あいだ).'
    }
  },
  {
    id: 'g10-5',
    pattern: 'N1 や N2 [など]',
    meaningVi: 'N1, N2 và những thứ tương tự (Liệt kê không hết)',
    explanationVi:
      'Khác với と liệt kê toàn bộ, trợ từ や dùng để nêu ra một vài ví dụ tiêu biểu trong nhiều thứ. Có thể thêm など ở cuối danh từ liệt kê để nhấn mạnh "vân vân".',
    examples: [
      {
        ja: '箱の 中に 手紙や 写真などが あります。',
        kana: 'はこの なかに てがみや しゃしんなどが あります。',
        vi: 'Trong hộp có thư, ảnh và nhiều thứ khác.'
      },
      {
        ja: '部屋に ベッドや テレビが あります。',
        kana: 'へやに べっどや てれびが あります。',
        vi: 'Trong phòng có giường, tivi (và vài thứ khác).'
      },
      {
        ja: 'かばんの 中に 辞書や ノートなどが 入って います。',
        kana: 'かばんの なかに じしょや のーとなどが はいって います。',
        vi: 'Trong cặp có để từ điển, vở và các đồ khác.'
      }
    ],
    drill: {
      promptJa: '台所に りんご（　） バナナ（ ）が あります。',
      promptVi: 'Trong bếp có táo, chuối và nhiều hoa quả khác nữa.',
      options: ['と / まで', 'や / など', 'の / と', 'に / へ'],
      correctIndex: 1,
      hintVi: 'Liệt kê đại diện vài món tiêu biểu trong số nhiều thứ dùng N1 や N2 など.'
    }
  },
  {
    id: 'g10-6',
    pattern: '〜ですか (Xác nhận lại đối tượng)',
    meaningVi: 'Xác nhận khi tìm đồ hoặc hỏi đường',
    explanationVi:
      'Dùng cuối cụm danh từ khi muốn hỏi xác nhận lại đúng món đồ hay tên thương hiệu/vật phẩm mà đối phương đang nhắc đến.',
    examples: [
      {
        ja: 'すみません、ナンプラーは ありませんか。― ナンプラーですか。あそこに ありますよ。',
        kana: 'すみません、なんぷらーは ありませんか。― なんぷらーですか。あそこに ありますよ。',
        vi: 'Xin lỗi, ở đây có nước mắm không? — Nước mắm ạ? Ở đằng kia đấy.'
      },
      {
        ja: 'チリソースは どこですか。― チリソースですか。一番 上の 棚です。',
        kana: 'ちりそーすは どこですか。― ちりそーすですか。いちばん うえの たなです。',
        vi: 'Tương ớt ở đâu ạ? — Tương ớt ạ? Ở kệ trên cùng ạ.'
      },
      {
        ja: 'ベトナム料理の 店を 知って いますか。― ベトナム料理ですか。駅の 前に あります。',
        kana: 'べとなむりょうりの みせを しって いますか。― べとなむりょうりですか。えきの まえに あります。',
        vi: 'Bạn có biết quán ăn Việt Nam nào không? — Quán ăn Việt Nam à? Có một quán trước nhà ga đấy.'
      }
    ],
    drill: {
      promptJa: 'Nhân viên siêu thị đáp lại câu hỏi 「電池は ありますか」 một cách tự nhiên:',
      promptVi: 'Chọn cách xác nhận đối tượng khách đang tìm.',
      options: [
        '電池ですよ。ちがいます。',
        '電池ですか。2階の 右に あります。',
        '電池が いますか。',
        '電池に あります。'
      ],
      correctIndex: 1,
      hintVi: 'Lặp lại từ khóa + ですか rồi chỉ rõ vị trí あります.'
    }
  }
];
