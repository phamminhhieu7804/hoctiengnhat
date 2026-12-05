import type { VerbConjugationItem } from '../../data/conjugation';

export type LessonTargetVerbForm =
  'te' | 'nai' | 'dict' | 'ta' | 'plain' | 'tara' | 'stem' | 'masu';

export interface LessonFormFocusMeta {
  readonly targetForm: LessonTargetVerbForm;
  readonly isConjugationLesson: boolean;
  readonly formLabel: string;
  readonly grammarSummary: string;
  readonly ruleTipVi: string;
}

const CONJUGATION_FOCUS_BY_LESSON: Readonly<Record<number, LessonFormFocusMeta>> = {
  13: {
    targetForm: 'stem',
    isConjugationLesson: true,
    formLabel: 'Thể bỏ ます (Vたい / Vに 行きます)',
    grammarSummary: 'V(bỏ ます) + たいです / V(bỏ ます) + に 行きます',
    ruleTipVi:
      '• Quy tắc: Áp dụng giống nhau cho cả 3 nhóm I, II, III — chỉ cần bỏ đuôi ます ở cuối rồi ghép trực tiếp + たいです (muốn làm) hoặc + に 行きます (đi để làm).\n• Lưu ý: Thức Vたい chia như Tính từ đuôi い (〜たくない / 〜たかった); Nhóm II cột い như 見ます → 見たい, Nhóm III 勉強します → 勉強したい.'
  },
  14: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Vて)',
    grammarSummary: 'Vて ください / Vて います / Vましょうか',
    ruleTipVi:
      '• Quy tắc chung: Bỏ đuôi ます, nhìn chữ đứng ngay trước ます để đổi theo nhóm.\n• Nhóm I: い・ち・り → bỏ đi thay って (買います→かって); み・び・に → bỏ đi thay んで (飲みます→のんで); き → bỏ き thay いて (書きます→かいて | NGOẠI LỆ: 行きます→いって); ぎ → いで (急ぎます→いそいで); し → giữ し thêm て thành して (話します→はなして)\n• Nhóm II: Chỉ cần bỏ ます + て (食べます→たべて; ngoại lệ 起きます→おきて, 見ます→みて)\n• Nhóm III: bỏ ます + て → します→して, きます→きて (勉強します→べんきょうして)'
  },
  15: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Vて)',
    grammarSummary: 'Vて も いいですか / Vて は いけません / Vて います',
    ruleTipVi:
      '• Chia Thể て giống Bài 14 rồi ghép vào 3 mẫu chính:\n• Xin phép: Vて + も いいですか (VD: 撮ります → とっても いいですか: chụp ảnh được không?)\n• Cấm đoán: Vて + は いけません (VD: 入ります → はいっては いけません: không được vào)\n• Trạng thái kết quả / nơi ở: Vて + います (VD: 住んでいます đang sống ở, 知っています biết, 持っています mang/có)'
  },
  16: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Nối hành động)',
    grammarSummary: 'V1て、V2て / V1て から、V2',
    ruleTipVi:
      '• Nối nhiều việc liên tiếp: V1て、V2て、V3 (thời quá khứ/hiện tại chia ở động từ cuối câu)\n• Nhấn mạnh trình tự "Sau khi xong V1 mới làm V2": V1て + から、V2 (VD: 帰ってから 食べます)\n• Lưu ý trợ từ phương tiện: Lên xe dùng に (電車に 乗ります); xuống xe hoặc rời địa điểm dùng を (電車を 降ります・大学を 出ます)'
  },
  17: {
    targetForm: 'nai',
    isConjugationLesson: true,
    formLabel: 'Thể ない (Vない)',
    grammarSummary: 'Vないで ください / Vなければ なりません / Vなくても いいです',
    ruleTipVi:
      '• Nhóm I: Đổi chữ trước ます từ cột い sang cột あ cùng hàng rồi + ない (書きます→かかない, 飲みます→のまない)\n• Ngoại lệ Nhóm I: Đuôi い trước ます đổi thành わ + ない (買います→かわない, 払います→はらわない); あります → ない\n• Nhóm II: Bỏ ます rồi gắn trực tiếp ない (忘れます→わすれない; ngoại lệ 起きます→おきない)\n• Nhóm III: します → しない; きます(来ます) → こない (đọc là こない)'
  },
  18: {
    targetForm: 'dict',
    isConjugationLesson: true,
    formLabel: 'Thể từ điển (Vる / 辞書形)',
    grammarSummary: 'Vる こと が できます / 趣味は Vること / Vる 前に',
    ruleTipVi:
      '• Nhóm I: Đổi chữ trước ます từ cột い sang cột う cùng hàng (き→く 書く, ぎ→ぐ 泳ぐ, し→す 話す, ち→つ 待つ, み/び/に→む/ぶ/ぬ 読む, り→る 帰る, い→う 買う)\n• Nhóm II: Bỏ ます rồi gắn る (食べます→たべる, できます→できる, 見ます→みる)\n• Nhóm III: します → する (運転します→うんてんする); きます(来ます) → くる'
  },
  19: {
    targetForm: 'ta',
    isConjugationLesson: true,
    formLabel: 'Thể た (Vた)',
    grammarSummary: 'Vた こと が あります / V1たり V2たり します',
    ruleTipVi:
      '• Mẹo nhớ: Chia giống hệt Thể て (Bài 14), chỉ đổi chữ cuối て → た và で → だ.\n• Nhóm I: い・ち・り → った (待って→まった); み・び・に → んだ (飲んで→のんだ); き → いた (書いて→かいた | NGOẠI LỆ 行きます→いった); ぎ → いだ (急いで→いそいだ); し → した (話して→はなした)\n• Nhóm II: Bỏ ます + た (見ます→みた, 覚えます→おぼえた)\n• Nhóm III: します → した; きます → きた'
  },
  20: {
    targetForm: 'plain',
    isConjugationLesson: true,
    formLabel: 'Thể Thông thường (普通形)',
    grammarSummary: 'Vる / Vない / Vた / Vなかった / Vてる',
    ruleTipVi:
      '• Quy tắc đổi từ Thể lịch sự sang Thể thông thường (dùng với bạn bè/gia đình):\n• Hiện tại (+): Vます → Thể từ điển Vる (行きます→行く)\n• Hiện tại (-): Vません → Thể ない Vない (行きません→行かない)\n• Quá khứ (+): Vました → Thể た Vた (行きました→行った)\n• Quá khứ (-): Vませんでした → Bỏ い ở Vない + かった (行きませんでした→行かなかった)\n• Nói tắt hội thoại: Vている → Vてる (待っています → 待ってる)'
  },
  21: {
    targetForm: 'plain',
    isConjugationLesson: true,
    formLabel: 'Thể Thông thường + Trích dẫn',
    grammarSummary: '[Vる / Vない / Vた] と 思います / と 言います / でしょう',
    ruleTipVi:
      '• Trước と 思います (tôi nghĩ là...), と 言います (đã nói là...) và でしょう？ (phải không?) BẮT BUỘC chia về Thể thông thường.\n• Với Động từ & Tính từ い: dùng Vる / Vない / Vた / Vなかった và Aい / Aくない / Aかった.\n• Với Tính từ な & Danh từ: thêm だ trước と 思います/言います, nhưng BỎ だ trước でしょう？'
  },
  22: {
    targetForm: 'dict',
    isConjugationLesson: true,
    formLabel: 'Định ngữ Mệnh đề + N (Vる / Vた / Vない)',
    grammarSummary: '[Thể thông thường] + N / Vる 時間 / 約束',
    ruleTipVi:
      '• Mệnh đề bổ nghĩa đứng TRƯỚC danh từ N và phải chia ở Thể thông thường (KHÔNG dùng ます/です trước danh từ).\n• Động từ: dùng Vる / Vた / Vない / Vている (VD: わたしが 作った ケーキ: chiếc bánh tôi làm)\n• Chủ ngữ nằm bên trong mệnh đề phụ dùng trợ từ が (không dùng は).'
  },
  23: {
    targetForm: 'dict',
    isConjugationLesson: true,
    formLabel: 'Mệnh đề Thời gian & Điều kiện (とき / と)',
    grammarSummary: 'Vる・Vない・Vた とき / Vる と',
    ruleTipVi:
      '• Phân biệt thời điểm trước とき: Vる とき = lúc sắp/chưa làm (図書館で 本を 借りる とき); Vた とき = lúc đã làm xong (日本へ 来た とき)\n• Điều kiện tất yếu Vる + と: Dùng Thể từ điển Vる trước と (ボタンを 押すと お釣りが 出ます: hễ ấn nút là tiền thối ra)'
  },
  24: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Cho / Nhận hành động)',
    grammarSummary: 'Vて あげます / Vて もらいます / Vて くれます',
    ruleTipVi:
      '• Ghép Thể て (Bài 14) theo đúng chiều người cho và người nhận:\n• Vて + あげます: Tôi (hoặc người nhà tôi) làm giúp người khác\n• Vて + もらいます: Tôi nhận được sự giúp đỡ từ ai đó (người giúp đánh dấu bằng に/から)\n• Vて + くれます: Người khác chủ động làm giúp tôi (chủ ngữ là người làm giúp)'
  },
  25: {
    targetForm: 'tara',
    isConjugationLesson: true,
    formLabel: 'Điều kiện Vたら & Nhượng bộ Vても',
    grammarSummary: 'Vた + ら、〜 / Vて + も、〜',
    ruleTipVi:
      '• Điều kiện たら (Nếu / Sau khi xong): Lấy Thể た + ら (着きます→着いたら; phủ định なかったら: 降らなかったら)\n• Nhượng bộ ても (Cho dù... vẫn...): Lấy Thể て + も (考えます→考えても; phủ định lấy Vない bỏ い + くても: 来なくても)'
  }
};

export function getLessonFormFocus(lessonId: number): LessonFormFocusMeta {
  return (
    CONJUGATION_FOCUS_BY_LESSON[lessonId] ?? {
      targetForm: 'masu',
      isConjugationLesson: false,
      formLabel: 'Thể ます (Nền tảng 3 nhóm)',
      grammarSummary: 'Vます / Vません / Vました',
      ruleTipVi: 'Nhận diện sớm 3 nhóm động từ để sẵn sàng chia Thể て/ない/辞書形 từ Bài 14.'
    }
  );
}

export function getTargetFormDisplay(v: VerbConjugationItem, form: LessonTargetVerbForm): string {
  if (form === 'te') return v.te;
  if (form === 'nai') return v.nai;
  if (form === 'dict') return v.dict;
  if (form === 'ta') return v.ta;
  if (form === 'tara') return `${v.ta}ら / ${v.te}も`;
  if (form === 'stem') return `${v.masu.replace(/ます$/, '')}(たい)`;
  if (form === 'plain') return `${v.dict} • ${v.nai} • ${v.ta}`;
  return v.masu;
}
