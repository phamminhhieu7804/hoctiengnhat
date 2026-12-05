export interface VerbGrammarApplySpec {
  readonly id: string;
  readonly prompt: string;
  readonly audioText: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanationVi: string;
}

const RAW_APPLY_ROWS: readonly string[] = [
  '13|ga-13-1|Muốn làm hành động (V bỏ ます + たいです): 今 コーヒーを （　）。[Muốn uống]|いま こーひーを のみたいです|のみたいです|のむたいです|のんでたいです|のみますたいです|Bỏ đuôi ます của 飲みます thành のみ + たいです → のみたいです.',
  '13|ga-13-2|Đi đâu để làm gì (V bỏ ます + に 行きます): プールへ （　） 行きます。[Đi bơi]|ぷーるへ およぎに いきます|およぎに|およぐに|およいでに|およぎますに|Bỏ đuôi ます của 泳ぎます thành およぎ + に 行きます → およぎに 行きます.',
  '14|ga-14-1|Chia đúng ngữ pháp Bài 14: ここに 名前を （　）。[Hãy viết → Vて ください]|ここに なまえを かいて ください|かいて ください|かきます ください|かって ください|かかない ください|書きます (Nhóm I: き→いて) → Thể て là かいて + ください.',
  '14|ga-14-2|Chia đúng ngữ pháp & trợ từ: あの いす （　） （　）。[Hãy ngồi xuống ghế đó]|あの いすに すわって ください|に すわって ください|で すわって ください|に すわりて ください|を すわって ください|Đứng/ngồi ở đâu dùng trợ từ に; 座ります (Nhóm I: り→って) → に すわって ください.',
  '14|ga-14-3|Chia đúng ngữ pháp & trợ từ: いま 雨 （　） （　）。[Trời đang mưa]|いま あめが ふって います|が ふって います|を ふって います|が おりて います|が ふりて います|Hiện tượng tự nhiên (mưa rơi) dùng trợ từ が; 降ります[ふります] thuộc Nhóm I → が ふって います.',
  '14|ga-14-4|Đề nghị làm giúp: 暑いですね。窓を （　） か。[Tôi mở giúp nhé?]|あついですね。まどを あけましょうか|あけましょう|あけて ましょう|あけます ましょう|あける ましょう|Mẫu V(bỏ ます) + ましょうか: 開けます (II) bỏ ます thành あけましょうか.',
  '15|ga-15-1|Xin phép (Vても いいですか): ここで 写真を （　） いいですか。|ここで しゃしんを とっても いいですか|とっても|とりますも|といても|とんでも|撮ります (Nhóm I: り→って) + も いいですか → とっても いいですか.',
  '15|ga-15-2|Nơi cư trú & trạng thái: わたしは 大阪に （　）。|わたしは おおさかに すんで います|すんで います|すみて います|すんで ください|すいます|住みます (Nhóm I: み→んで) + ています chỉ trạng thái đang sinh sống tại 大阪に.',
  '16|ga-16-1|Nối hành động liên tiếp (V1てから): うちへ （　）、晩ごはんを 食べます。|うちへ かえってから、ばんごはんを たべます|かえってから|かえてから|かえりますから|かえったから|帰ります là ngoại lệ Nhóm I (り→って) → Thể て là かえって + から.',
  '16|ga-16-2|Đừng nhầm Nhóm I & II: 京都駅で 電車を （　）。[Xuống tàu điện]|きょうとえきで でんしゃを おります|おります (Nhóm II)|ふります (Nhóm I)|おりって|おりります|Xuống tàu/xe dùng 電車を 降ります[おります] (ngoại lệ Nhóm II).',
  '17|ga-17-1|Đừng làm V (Vないで ください): ここに 車を （　） ください。|ここに くるまを とめないで ください|とめないで|とまらないで|とめて|とめなくて|止めます (cột え → Nhóm II) chia Thể ない là とめない + で ください.',
  '17|ga-17-2|Phải làm V (Vなければ なりません): くすりを （　） なりません。|くすりを のまなければ なりません|のまなければ|のみなければ|のわなければ|のまなくて|飲みます (Nhóm I: み→ま) → のまない → bỏ い + ければ なりません.',
  '17|ga-17-3|Không cần V (Vなくても いいです): 明日 病院へ （　） いいです。|あした びょういんへ こなくても いいです|こなくても|きなくても|くなくても|こないで|来ます (Nhóm III) sang Thể ない là こない → こなくても いいです.',
  '18|ga-18-1|Khả năng (Vることが できます): わたしは 漢字を （　） ことが できます。|わたしは かんじを よむ ことが できます|よむ|よみます|よんで|よんだ|Trước ことが できます dùng Thể từ điển: 読みます (Nhóm I: み→む) → よむ.',
  '18|ga-18-2|Trước khi làm (V1る まえに): （　） まえに、本を 読みます。[Trước khi ngủ]|ねる まえに、ほんを よみます|ねる|ねて|ねた|ねます|Mẫu Vる まえに luôn dùng Thể từ điển dù V2 chia quá khứ hay hiện tại (寝ます II → ねる).',
  '19|ga-19-1|Kinh nghiệm (Vたことが あります): 富士山に （　） ことが あります。|ふじさんに のぼった ことが あります|のぼった|のぼりた|のぼる|のぼんだ|登ります (Nhóm I: り→った) → Thể た là のぼった.',
  '19|ga-19-2|Liệt kê hành động (Vたり Vたり します): 日曜日は 部屋を （　） します。|にちようびは へやを そうじしたり します|そうじしたり|そうじしてたり|そうじた|そうじするたり|掃除します (Nhóm III) → Thể た là そうじした + り → そうじしたり.',
  '20|ga-20-1|Đổi sang Thể Thông thường: ビザが （要ります → Thể thông thường hiện tại)?|ビザが いる|いる (Nhóm I)|いりる|いた|いない|要ります là Nhóm I (từ cần thiết, dùng が), bỏ ます đổi り→る thành いる.',
  '20|ga-20-2|Hội thoại thân mật rút gọn: 今 友達を （待っています → nói tắt)?|いま ともだちを まってる|まってる|まちてる|まている|まてた|待っています chia thông thường thành 待っている và rút gọn trong văn nói là まってる.',
  '21|ga-21-1|Suy nghĩ cá nhân ([Thông thường] と 思います): 田中さんは もう （　） と 思います。|たなかさんは もう かえったと おもいます|かえった|かえりました|かえて|かえるた|Trước と 思います chia Thể thông thường: 帰りました (Nhóm I) → かえった.',
  '21|ga-21-2|Cảnh báo ngắn (Vないと): もう 遅いですよ。早く （　） と……。|もう おそいですよ。はやく かえらないと|かえらない|かえりない|かえない|かえる|帰ります thuộc Nhóm I (り→ら) → Thể ない là かえらない (+ と).',
  '22|ga-22-1|Định ngữ quá khứ: これは 母が （　） セーターです。[chiếc áo mẹ đã đan/tạo]|これは ははが つくった セーターです|つくった|つくりました|つくりた|つくって|Trước danh từ dùng Thể thông thường: 作りました (Nhóm I) → つくった.',
  '22|ga-22-2|Động từ mặc áo phần thân trên: あの 青い シャツを （　） 人は だれですか。|あの あおい シャツを きている ひとは だれですか|きている (着る Nhóm II)|はいている|かぶっている|きっている|Mặc áo dùng 着ます (ngoại lệ Nhóm II) → Thể て + いる là きている.',
  '23|ga-23-1|Trước とき dùng Thể từ điển: 橋を （　） とき、車に 気をつけて ください。|はしを わたるとき、くるまに きをつけて ください|わたる|わたります|わたって|わたったる|Khi đang/sắp băng qua cầu dùng Vる とき: 渡ります (Nhóm I) → わたる.',
  '23|ga-23-2|Điều kiện tự động (Vると): この つまみを （　）、音が 大きく なります。|この つまみを まわすと、おとが おおきく なります|まわすと|まわしてと|まわしたと|まわしと|Sau Thể từ điển + と diễn tả kết quả tất yếu: 回します (I) → まわすと.',
  '24|ga-24-1|Người khác làm cho tôi (Vて くれます): 友達が 駅まで （　）。[tiễn tôi]|ともだちが えきまで おくって くれました|おくって くれました|おくって あげました|おくりて くれました|おくった くれました|Người khác làm giúp mình dùng Vて くれます/くれました (送ります I → おくって).',
  '24|ga-24-2|Nhờ dẫn đi (Vて もらいます): 山田さんに 奈良へ （　）。|やまださんに ならへ つれて いって もらいました|つれて いって もらいました|つれて いって くれました|つれて いて もらいました|つれって いって もらいました|Chủ ngữ わたし nhận sự giúp đỡ từ 山田さんに dùng Vて もらいました (行きます → いって).',
  '25|ga-25-1|Điều kiện tương lai (Vたら): 駅に （　）、電話して ください。[Khi tới ga]|えきに ついたら、でんわして ください|ついたら|ついてら|つきたら|つくたら|着きます (Nhóm I: き→いた) → Thể た là ついた + ら → ついたら.',
  '25|ga-25-2|Nhượng bộ (いくら Vても): いくら （　）、わかりません。[Dù nghĩ mãi]|いくら かんがえても、わかりません|かんがえても|かんがえっても|かんがえたも|かんがえくても|考えます (Nhóm II: cột え) → Thể て là かんがえて + も → かんがえても.'
];

export const LESSON_GRAMMAR_APPLY_BANK: Readonly<Record<number, readonly VerbGrammarApplySpec[]>> =
  RAW_APPLY_ROWS.reduce<Record<number, VerbGrammarApplySpec[]>>((acc, row) => {
    const [lStr, id, prompt, audioText, o0, o1, o2, o3, explanationVi] = row.split('|');
    (acc[Number(lStr)] ??= []).push({
      id,
      prompt,
      audioText,
      options: [o0, o1, o2, o3],
      correctIndex: 0,
      explanationVi
    });
    return acc;
  }, {});
