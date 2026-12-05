import type { VerbConjugationItem } from '../../data/conjugation';

export type LessonTargetVerbForm = 'te' | 'nai' | 'dict' | 'ta' | 'plain' | 'tara' | 'masu';

export interface LessonFormFocusMeta {
  readonly targetForm: LessonTargetVerbForm;
  readonly isConjugationLesson: boolean;
  readonly formLabel: string;
  readonly grammarSummary: string;
  readonly ruleTipVi: string;
}

const CONJUGATION_FOCUS_BY_LESSON: Readonly<Record<number, LessonFormFocusMeta>> = {
  14: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Vて)',
    grammarSummary: 'Vて ください / Vて います / Vましょうか',
    ruleTipVi:
      'Nhóm I: い・ち・り→って, み・び・に→んで, き→いて (行きます→いって), ぎ→いで, し→して. Nhóm II: bỏ ます + て. Nhóm III: きて・して.'
  },
  15: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Vて)',
    grammarSummary: 'Vて も いいですか / Vて は いけません / Vて います',
    ruleTipVi:
      'Giữ vững cách chia Thể て của Bài 14 để xin phép (〜ても いいですか), cấm đoán (〜ては いけません) và nói trạng thái (住んでいます・知っています).'
  },
  16: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Nối hành động)',
    grammarSummary: 'V1て、V2て / V1て から、V2',
    ruleTipVi:
      'Liệt kê hành động theo trình tự bằng Vて hoặc nhấn mạnh "sau khi V1 mới V2" với V1てから (nhớ: 乗ります dùng に, 出ます/降ります dùng を).'
  },
  17: {
    targetForm: 'nai',
    isConjugationLesson: true,
    formLabel: 'Thể ない (Vない)',
    grammarSummary: 'Vないで ください / Vなければ なりません / Vなくても いいです',
    ruleTipVi:
      'Nhóm I: đổi cột い → cột あ + ない (đặc biệt い→わ như 払います→はらわない, あります→ない). Nhóm II: bỏ ます + ない. Nhóm III: 来ます→こない, します→しない.'
  },
  18: {
    targetForm: 'dict',
    isConjugationLesson: true,
    formLabel: 'Thể từ điển (Vる / 辞書形)',
    grammarSummary: 'Vる こと が できます / 趣味は Vること / Vる 前に',
    ruleTipVi:
      'Nhóm I: đổi cột い trước ます sang cột う (cùng hàng: き→く, し→す, ち→つ, い→う). Nhóm II: bỏ ます + る. Nhóm III: 来ます→くる, します→する.'
  },
  19: {
    targetForm: 'ta',
    isConjugationLesson: true,
    formLabel: 'Thể た (Vた)',
    grammarSummary: 'Vた こと が あります / V1たり V2たり します',
    ruleTipVi:
      'Chia giống hệt Thể て nhưng đổi て→た và で→だ (まって→まった, よんで→よんだ, おぼえて→おぼえた, きて→きた, して→した).'
  },
  20: {
    targetForm: 'plain',
    isConjugationLesson: true,
    formLabel: 'Thể Thông thường (普通形)',
    grammarSummary: 'Vる / Vない / Vた / Vなかった / Vてる',
    ruleTipVi:
      'Chuyển Thể lịch sự sang Thông thường: Vます→Vる, Vません→Vない, Vました→Vた, Vませんでした→Vなかった; Vている rút gọn thành Vてる.'
  },
  21: {
    targetForm: 'plain',
    isConjugationLesson: true,
    formLabel: 'Thể Thông thường + Trích dẫn',
    grammarSummary: '[Vる / Vない / Vた] と 思います / と 言います / でしょう',
    ruleTipVi:
      'Động từ đứng trước と 思います / と 言います / でしょう phải chia về Thể thông thường (Vる / Vない / Vた / Vなかった).'
  },
  22: {
    targetForm: 'dict',
    isConjugationLesson: true,
    formLabel: 'Định ngữ Mệnh đề + N (Vる / Vた / Vない)',
    grammarSummary: '[Thể thông thường] + N / Vる 時間 / 約束',
    ruleTipVi:
      'Bổ nghĩa cho danh từ bằng mệnh đề động từ ở Thể thông thường (Vる / Vた / Vない), không dùng thể ます trước danh từ.'
  },
  23: {
    targetForm: 'dict',
    isConjugationLesson: true,
    formLabel: 'Mệnh đề Thời gian & Điều kiện (とき / と)',
    grammarSummary: 'Vる・Vない・Vた とき / Vる と',
    ruleTipVi:
      'Chú ý chia đúng Vる とき (sắp làm) vs Vた とき (đã làm xong) và chia Thể từ điển Vる trước trợ từ と (điều kiện tất yếu).'
  },
  24: {
    targetForm: 'te',
    isConjugationLesson: true,
    formLabel: 'Thể て (Cho / Nhận hành động)',
    grammarSummary: 'Vて あげます / Vて もらいます / Vて くれます',
    ruleTipVi:
      'Ghép Thể て với あげます (làm cho người khác), もらいます (nhận sự giúp đỡ), くれます (người khác làm cho mình).'
  },
  25: {
    targetForm: 'tara',
    isConjugationLesson: true,
    formLabel: 'Điều kiện Vたら & Nhượng bộ Vても',
    grammarSummary: 'Vた + ら、〜 / Vて + も、〜',
    ruleTipVi:
      'Điều kiện たら lấy Thể た + ら (着きました→着いたら); nhượng bộ ても lấy Thể て + も (考えて→考えても).'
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
  if (form === 'plain') return `${v.dict} • ${v.nai} • ${v.ta}`;
  return v.masu;
}
