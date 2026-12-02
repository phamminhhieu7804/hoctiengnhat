import type { LessonMeta } from '../types/vocab';

export type { LessonMeta };

export const LESSONS: readonly LessonMeta[] = [
  {
    id: 1,
    title: 'Bài 1',
    topic: 'Tự giới thiệu & Câu danh từ cơ bản',
    vocabCount: 28,
    grammarSummary: ['N1 は N2 です / じゃありません', 'N も', 'N1 の N2', '〜さん / 〜ちゃん']
  },
  {
    id: 2,
    title: 'Bài 2',
    topic: 'Chỉ thị từ đồ vật (これ・それ・あれ) & Sở hữu',
    vocabCount: 37,
    grammarSummary: [
      'これ / それ / あれ',
      'この / その / あの N',
      'S1 か、S2 か',
      'N の (thay thế)'
    ]
  },
  {
    id: 3,
    title: 'Bài 3',
    topic: 'Chỉ thị từ địa điểm (ここ・そこ・あそこ) & Mua sắm',
    vocabCount: 37,
    grammarSummary: [
      'ここ / そこ / あそこ',
      'こちら / そちら / あちら',
      'どこ / どちら',
      '〜階 / 〜円'
    ]
  },
  {
    id: 4,
    title: 'Bài 4',
    topic: 'Thời gian, Thứ trong tuần & Động từ thể ます',
    vocabCount: 48,
    grammarSummary: [
      '今 〜時 〜分 です',
      'Vます / Vません / Vました',
      'Thời điểm に V',
      'N1 から N2 まで'
    ]
  },
  {
    id: 5,
    title: 'Bài 5',
    topic: 'Động từ di chuyển & Ngày tháng',
    vocabCount: 50,
    grammarSummary: [
      'Địa điểm へ 行きます / 来ます / 帰ります',
      'Phương tiện で',
      'Người と',
      'いつ / どこも〜ません'
    ]
  },
  {
    id: 6,
    title: 'Bài 6',
    topic: 'Ngoại động từ (を), Địa điểm hành động (で) & Rủ rê',
    vocabCount: 48,
    grammarSummary: ['N を V', 'なん vs なに', 'Địa điểm で V', 'Vませんか / Vましょう']
  },
  {
    id: 7,
    title: 'Bài 7',
    topic: 'Công cụ/Phương tiện (で) & Động từ Cho - Nhận',
    vocabCount: 38,
    grammarSummary: [
      'Công cụ / Ngôn ngữ で V',
      'あげます / 貸します / 教えます',
      'もらいます / 借ります / 習います',
      'もう Vました / まだです'
    ]
  },
  {
    id: 8,
    title: 'Bài 8',
    topic: 'Tính từ đuôi い và Tính từ đuôi な',
    vocabCount: 48,
    grammarSummary: [
      'Aい / Aな (Hiện tại KĐ & PĐ)',
      'A + N',
      'とても / あまり',
      '〜が、〜 / どんな N'
    ]
  },
  {
    id: 9,
    title: 'Bài 9',
    topic: 'Sở thích, Năng lực (が) & Nêu lý do (から)',
    vocabCount: 44,
    grammarSummary: [
      'N が あります / わかります',
      'N が 好き / 嫌い / 上手 / 下手',
      'Phó từ mức độ',
      'Mệnh đề から / どうして'
    ]
  },
  {
    id: 10,
    title: 'Bài 10',
    topic: 'Sự tồn tại (あります・います) & Danh từ chỉ vị trí',
    vocabCount: 43,
    grammarSummary: [
      'N が あります / います',
      'Địa điểm に N が',
      'N は Địa điểm に',
      'N1 や N2 [など]'
    ]
  },
  {
    id: 11,
    title: 'Bài 11',
    topic: 'Số lượng từ, Trợ số từ & Khoảng thời gian',
    vocabCount: 51,
    grammarSummary: [
      'Đếm đồ vật 1つ〜10つ',
      'Trợ số từ (人・台・枚・回)',
      'Khoảng thời gian に 〜回',
      '〜だけ / どのくらい'
    ]
  },
  {
    id: 12,
    title: 'Bài 12',
    topic: 'Quá khứ Danh từ/Tính từ & Các mẫu câu So sánh',
    vocabCount: 44,
    grammarSummary: [
      'Quá khứ N / Aな / Aい',
      'N1 は N2 より A',
      'どちらが A ですか',
      '〜で 何がいちばん A'
    ]
  },
  {
    id: 13,
    title: 'Bài 13',
    topic: 'Biểu thị mong muốn (欲しい・〜たい) & Mục đích di chuyển',
    vocabCount: 31,
    grammarSummary: [
      'N が 欲しいです',
      'V(bỏ ます) たいです',
      'Địa điểm へ [V/N] に 行きます',
      'どこか / 何か'
    ]
  },
  {
    id: 14,
    title: 'Bài 14',
    topic: 'Phân loại 3 nhóm động từ, Thể て, Yêu cầu & Đang diễn ra',
    vocabCount: 45,
    grammarSummary: [
      'Phân loại 3 nhóm & Thể て',
      'Vて ください',
      'Vて います (tiếp diễn)',
      'Vましょうか / N が V'
    ]
  },
  {
    id: 15,
    title: 'Bài 15',
    topic: 'Xin phép (てもいい), Cấm đoán (てはいけません) & Trạng thái',
    vocabCount: 22,
    grammarSummary: [
      'Vて もいいですか',
      'Vて はいけません',
      'Vて います (trạng thái/nghề)',
      '知っています vs 知りません'
    ]
  },
  {
    id: 16,
    title: 'Bài 16',
    topic: 'Nối câu bằng Thể て, Tính từ/Danh từ & Trình tự (てから)',
    vocabCount: 51,
    grammarSummary: [
      'V1て、V2て、〜',
      'Aい(くて) / Aな・N(で)',
      'V1てから、V2',
      'N1 は N2 が A / どうやって'
    ]
  },
  {
    id: 17,
    title: 'Bài 17',
    topic: 'Thể ない (Vない), Xin đừng, Nghĩa vụ & Thời hạn (までに)',
    vocabCount: 34,
    grammarSummary: [
      'Chia Thể ない 3 nhóm',
      'Vないで ください',
      'Vなければ なりません',
      'Vなくても いいです / までに'
    ]
  },
  {
    id: 18,
    title: 'Bài 18',
    topic: 'Thể Từ điển (Vる), Khả năng, Sở thích & Trước khi (前に)',
    vocabCount: 27,
    grammarSummary: [
      'Chia Thể Từ điển Vる',
      'N / Vること が できます',
      '趣味は Vること です',
      'Vる / Nの / Thời gian 前に'
    ]
  },
  {
    id: 19,
    title: 'Bài 19',
    topic: 'Thể た (Vた), Trải nghiệm, Liệt kê (たり) & Biến đổi (なります)',
    vocabCount: 24,
    grammarSummary: [
      'Chia Thể た (theo thể て)',
      'Vた ことが あります',
      'V1たり、V2たり します',
      'Aく / Aな・Nに なります'
    ]
  },
  {
    id: 20,
    title: 'Bài 20',
    topic: 'Thể Lịch sự (丁寧形) & Thể Thông thường (普通形)',
    vocabCount: 22,
    grammarSummary: [
      'Thể thông thường 4 thì',
      'Vる / Vない / Vた / Vなかった',
      'Hội thoại thân mật bỏ か / だ',
      'Lược trợ từ & Vてる / 〜けど'
    ]
  },
  {
    id: 21,
    title: 'Bài 21',
    topic: 'Nêu ý kiến (と思います), Trích dẫn (と言います) & Xác nhận',
    vocabCount: 40,
    grammarSummary: [
      'Thể thông thường と思います',
      'Trích dẫn と言います',
      '〜でしょう？ (bỏ だ)',
      'Địa điểm で Sự kiện が あります'
    ]
  },
  {
    id: 22,
    title: 'Bài 22',
    topic: 'Mệnh đề bổ nghĩa Danh từ (Định ngữ) & Thời gian/Cuộc hẹn làm V',
    vocabCount: 28,
    grammarSummary: [
      '[Thể thông thường] + N',
      'Chủ ngữ định ngữ dùng が',
      'Vる 時間 / 約束 / 用事',
      'Phân biệt mặc/đeo/đội'
    ]
  },
  {
    id: 23,
    title: 'Bài 23',
    topic: 'Mệnh đề thời gian (とき), Điều kiện tất yếu (と) & Chỉ đường',
    vocabCount: 23,
    grammarSummary: [
      'Vる/Vない/A/Nの + とき',
      'Vる とき vs Vた とき',
      'Vる と (tất yếu)',
      'N (đường) を V chuyển động'
    ]
  },
  {
    id: 24,
    title: 'Bài 24',
    topic: 'Động từ Cho - Nhận mở rộng (くれます) & Làm giúp ai',
    vocabCount: 17,
    grammarSummary: [
      'N1 は [わたしに] N2 を くれます',
      'Vて あげます / もらいます / くれます',
      'N が V (nhấn chủ ngữ)',
      'Lịch sự khi đề nghị giúp đỡ'
    ]
  },
  {
    id: 25,
    title: 'Bài 25',
    topic: 'Câu điều kiện (たら) & Câu nhượng bộ (ても) — Về đích N5',
    vocabCount: 16,
    grammarSummary: [
      'Quá khứ thông thường + ら',
      'Vたら (nếu / sau khi xong)',
      '〜ても / 〜でも (cho dù)',
      'もし〜たら / いくら〜ても'
    ]
  }
];
