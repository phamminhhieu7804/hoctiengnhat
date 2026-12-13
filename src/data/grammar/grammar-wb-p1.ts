import type { GrammarWbTuple } from './grammar-wb-helper';

export const GRAMMAR_WB_P1: readonly GrammarWbTuple[] = [
  [
    1,
    'particle',
    'サントスさんは ブラジル人です。マリアさん（　） ブラジル人ですか。',
    'Anh Santos là người Brazil. Chị Maria cũng là người Brazil phải không?',
    ['は', 'も', 'の', '×'],
    1,
    'Dùng も thay cho は khi đối tượng có tính chất giống câu trước.'
  ],
  [
    1,
    'particle',
    'ミラーさん（　） ブラジル人ですか。―いいえ、ミラーさん（　） ブラジル人じゃ ありません。',
    'Anh Miller có phải người Brazil không? — Không, không phải.',
    ['も / は', 'は / も', 'の / は', 'は / の'],
    0,
    'Hỏi mở rộng dùng も, câu trả lời phủ định tách chủ đề mới dùng は.'
  ],
  [
    1,
    'particle',
    'グプタさんは ＩＭＣ（　） 社員です。',
    'Anh Gupta là nhân viên của IMC.',
    ['は', 'も', 'の', 'と'],
    2,
    'N1 の N2 chỉ sự trực thuộc công ty/trường học.'
  ],
  [
    1,
    'qa',
    'あの方は だれですか。',
    'Chọn câu trả lời phù hợp nhất:',
    ['a. それは ノートです。', 'b. 38歳です。', 'c. 山田さんです。', 'd. はい、わたしのです。'],
    2,
    'Hỏi 「だれですか」(là ai?) trả lời bằng tên người 「山田さんです」.'
  ],
  [
    1,
    'qa',
    '山田さんは おいくつですか。',
    'Chọn câu trả lời phù hợp nhất:',
    ['a. 38歳です。', 'b. いいえ、先生です。', 'c. 山田さんです。', 'd. 車の 雑誌です。'],
    0,
    '「おいくつですか」 là cách hỏi tuổi lịch sự → trả lời 「38歳です」.'
  ],
  [
    1,
    'choice',
    'あの 人は （何 / だれ） ですか。―佐藤さんです。',
    'Người kia là (gì / ai)? — Là chị Sato.',
    ['何', 'だれ', 'どちら', 'なんさい'],
    1,
    'Hỏi tên/danh tính người dùng だれ (hoặc どなた lịch sự).'
  ],
  [
    1,
    'choice',
    'テレーザちゃんは （だれ / 何歳） ですか。―9歳です。',
    'Bé Teresa (ai / bao nhiêu tuổi)? — 9 tuổi.',
    ['だれ', '何歳', '何の', 'どこ'],
    1,
    'Trả lời 9歳 nên từ nghi vấn là 何歳 (なんさい).'
  ],
  [
    1,
    'qa',
    'カリナさんは 学生ですか。―はい、（　）。',
    'Hoàn thành câu trả lời khẳng định ngắn:',
    ['学生じゃ ありません', '学生です', '学生も です', '会社員です'],
    1,
    'Khẳng định lại thông tin câu hỏi: はい、学生です.'
  ],
  [
    2,
    'choice',
    '（この / これ） は 本です。',
    'Cái này là quyển sách.',
    ['この', 'これ', 'その', 'あの'],
    1,
    'Đứng ngay trước trợ từ は dùng đại từ độc lập これ.'
  ],
  [
    2,
    'choice',
    '（この / これ） 傘は あなたのですか。',
    'Cái ô này là của bạn phải không?',
    ['これ', 'この', 'それ', 'あれ'],
    1,
    'Đứng ngay trước danh từ 「傘」 bắt buộc dùng この.'
  ],
  [
    2,
    'choice',
    'それは （だれ / 何） の かばんですか。―（わたし / わたしの） です。',
    'Cái cặp đó là của ai? — Là của tôi.',
    ['だれ / わたしの', '何 / わたし', 'だれ / わたし', '何 / わたしの'],
    0,
    'Hỏi chủ sở hữu dùng だれの; trả lời lược danh từ phải giữ の: わたしのです.'
  ],
  [
    2,
    'choice',
    '（その / それ） は 何の ＣＤですか。―日本語の ＣＤです。',
    'Cái đó là đĩa CD gì? — Là CD tiếng Nhật.',
    ['その', 'それ', 'この', 'あの'],
    1,
    'Đứng một mình trước は chọn それ (cái đó).'
  ],
  [
    2,
    'choice',
    'これは （新聞 / 何） ですか。―はい、それは 新聞です。',
    'Chọn từ phù hợp với câu trả lời 「はい、それは 新聞です」:',
    ['新聞', '何', 'だれ', 'ほん'],
    0,
    'Câu trả lời có はい nên câu hỏi là dạng Có/Không 「新聞ですか」.'
  ],
  [
    2,
    'qa',
    'これは ノートですか、雑誌ですか。',
    'Chọn câu trả lời phù hợp:',
    [
      'a. それは ノートです。',
      'b. はい、ノートです。',
      'c. いいえ、雑誌です。',
      'd. わたしのです。'
    ],
    0,
    'Câu hỏi lựa chọn 「Aですか、Bですか」 không trả lời はい/いいえ mà chọn thẳng đáp án.'
  ],
  [
    2,
    'qa',
    'それは 何の 雑誌ですか。',
    'Đó là tạp chí về cái gì?',
    ['a. 山田さんのです。', 'b. 車の 雑誌です。', 'c. はい、雑誌です。', 'd. あれです。'],
    1,
    '「何の」 hỏi nội dung/chủ đề của tạp chí → 「車の 雑誌です」.'
  ],
  [
    2,
    'qa',
    'これは だれの 時計ですか。―いいえ、（　） じゃ ありません。（これは あなたの 傘ですか đối chiếu）',
    'Điền dạng sở hữu rút gọn đúng:',
    ['わたしの 傘', 'わたし', 'わたしの', 'あなた'],
    2,
    'Khi danh từ 「傘」 đã rõ ở câu hỏi, câu trả lời dùng 「わたしの」 thay cho 「わたしの傘」.'
  ],
  [
    3,
    'particle',
    'それは どこ（　） 時計ですか。―日本（　） です。',
    'Cái đồng hồ đó là của nước nào? — Của Nhật Bản.',
    ['の / の', 'は / の', 'の / は', 'へ / の'],
    0,
    'Xuất xứ/hãng sản xuất dùng N1 の N2: どこの 時計 → 日本のです.'
  ],
  [
    3,
    'particle',
    'マリアさん（　） お国（　） どちらですか。―ブラジルです。',
    'Đất nước của chị Maria ở đâu?',
    ['の / は', 'は / の', 'の / も', 'に / は'],
    0,
    'マリアさんの お国 (chủ sở hữu) làm chủ đề câu với は.'
  ],
  [
    3,
    'particle',
    'すみません。その ワイン（　） 見せて ください。―じゃ、これ（　） ください。',
    'Xin lỗi, cho tôi xem chai rượu vang đó. — Vậy cho tôi chai này.',
    ['を / を', 'は / を', 'の / を', 'を / が'],
    0,
    'Tân ngữ của 見せてください và ください đều dùng trợ từ を.'
  ],
  [
    3,
    'qa',
    'カメラ売り場は ［　］ ですか。―3階です。',
    'Điền từ nghi vấn hỏi vị trí tầng:',
    ['どこ', 'だれ', 'いくら', 'なん'],
    0,
    'Hỏi ở đâu dùng どこ (hoặc どちら).'
  ],
  [
    3,
    'qa',
    '会社は ［　］ ですか。―パワー電気です。',
    'Điền từ hỏi tên công ty lịch sự:',
    ['どちら', 'だれ', 'いくら', '何'],
    0,
    'Hỏi tên công ty/tổ chức dùng どちら (lịch sự hơn どこ).'
  ],
  [
    3,
    'qa',
    'その 時計は ［　］ ですか。―18,800円です。',
    'Hỏi giá tiền đồng hồ:',
    ['どちら', 'いくら', 'いくつ', 'どなた'],
    1,
    'Hỏi giá tiền dùng いくらですか.'
  ],
  [
    3,
    'order',
    'かばん / この / か / は / です / いくら',
    'Ghép thành câu hỏi "Cái cặp này bao nhiêu tiền?":',
    [
      'この かばんは いくらですか。',
      'これは かばん いくらですか。',
      'この は かばん いくらですか。',
      'かばん このは いくらですか。'
    ],
    0,
    'Cấu trúc: この + Danh từ + は + いくらですか。'
  ],
  [
    3,
    'order',
    '先生 / 日本語 / か / は / の / です / どなた',
    'Ghép thành câu hỏi "Giáo viên tiếng Nhật là vị nào?":',
    [
      '日本語の 先生は どなたですか。',
      '先生の 日本語は どなたですか。',
      '日本語は 先生の どなたですか。',
      'どなたの 日本語は 先生ですか。'
    ],
    0,
    '日本語の 先生 (giáo viên tiếng Nhật) + は + どなたですか。'
  ]
];
