import type { KanjiLookalikeGroup, KanjiRadicalGroup } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';
import type { KanjiTuple } from './kanji-helper';
import { buildKanjiList } from './kanji-helper';

const TUPLE_GROUP_10: readonly KanjiTuple[] = [
  ['二', [5, 11], 'NHỊ', ['ニ'], ['ふた', 'ふた.つ'], 'số 2', 2],
  ['三', [5, 11], 'TAM', ['サン'], ['み', 'みっ.つ'], 'số 3', 3],
  ['四', [5, 11], 'TỨ', ['シ'], ['よ', 'よっ.つ', 'よん'], 'số 4', 5],
  ['五', [5, 11], 'NGŨ', ['ゴ'], ['いつ', 'いつ.つ'], 'số 5', 4],
  ['六', [5, 11], 'LỤC', ['ロク'], ['む', 'むっ.つ'], 'số 6', 4],
  ['七', [5, 11], 'THẤT', ['シチ'], ['なな', 'なな.つ'], 'số 7', 2],
  ['八', [5, 11], 'BÁT', ['ハチ'], ['や', 'やっ.つ'], 'số 8', 2],
  ['九', [5, 11], 'CỬU', ['キュウ', 'ク'], ['ここの', 'ここの.つ'], 'số 9', 2],
  ['十', [5, 11], 'THẬP', ['ジュウ', 'ジッ'], ['とお', 'と'], 'số 10', 2],
  ['東', [3, 5], 'ĐÔNG', ['トウ'], ['ひがし'], 'phương đông (Tokyo)', 8],
  ['京', [3, 5], 'KINH', ['キョウ', 'ケイ'], ['みやこ'], 'kinh đô (Tokyo/Kyoto)', 8],
  ['門', [10, 14], 'MÔN', ['モン'], ['かど'], 'cổng, chuyên môn', 8],
  ['林', [10], 'LÂM', ['リン'], ['はやし'], 'rừng thưa (2 chữ 木)', 8],
  ['森', [10], 'SÂM', ['シン'], ['もり'], 'rừng rậm (3 chữ 木)', 12],
  ['民', [1, 21], 'DÂN', ['ミン'], ['たみ'], 'người dân, nhân dân', 5],
  ['私', [1], 'TƯ', ['シ'], ['わたし', 'わたくし'], 'tôi, bản thân, riêng tư', 7],
  ['西', [15], 'TÂY', ['セイ', 'サイ'], ['にし'], 'phía tây', 6],
  ['南', [15], 'NAM', ['ナン', 'ナ'], ['みなみ'], 'phía nam', 9],
  ['北', [15], 'BẮC', ['ホク'], ['きた'], 'phía bắc', 5],
  ['同', [16], 'ĐỒNG', ['ドウ'], ['おな.じ'], 'giống nhau, cùng', 6]
];

export const KANJI_GROUP_10 = buildKanjiList(TUPLE_GROUP_10);

export const KANJI_CORE_BOOK_SAMPLES: readonly VocabItem[] = [
  {
    id: 'kj-tokyo',
    lessonId: 5,
    order: 901,
    kana: 'とうきょう',
    kanji: '東京',
    altJapanese: ['東京'],
    meaningVi: 'Tokyo (thủ đô Nhật Bản)',
    acceptedMeaningsVi: ['tokyo'],
    noteVi: 'Bổ sung từ Kanji I (Bài 3/5)'
  },
  {
    id: 'kj-mon',
    lessonId: 10,
    order: 902,
    kana: 'もん',
    kanji: '門',
    altJapanese: ['専門', 'せんもん'],
    meaningVi: 'cổng; chuyên môn (専門)',
    acceptedMeaningsVi: ['cong', 'chuyen mon'],
    noteVi: 'Bổ sung từ Bài Tập Chữ Hán'
  },
  {
    id: 'kj-hayashi',
    lessonId: 10,
    order: 903,
    kana: 'はやし',
    kanji: '林',
    altJapanese: ['林'],
    meaningVi: 'rừng thưa, lùm cây (họ Hayashi)',
    acceptedMeaningsVi: ['rung thua'],
    noteVi: 'Bổ sung từ Kanji I'
  },
  {
    id: 'kj-mori',
    lessonId: 10,
    order: 904,
    kana: 'もり',
    kanji: '森',
    altJapanese: ['森'],
    meaningVi: 'rừng rậm (họ Mori)',
    acceptedMeaningsVi: ['rung ram'],
    noteVi: 'Bổ sung từ Kanji I'
  },
  {
    id: 'kj-kokumin',
    lessonId: 21,
    order: 905,
    kana: 'しみん',
    kanji: '市民',
    altJapanese: ['国民', 'こくみん'],
    meaningVi: 'công dân, người dân thành phố',
    acceptedMeaningsVi: ['cong dan', 'nguoi dan'],
    noteVi: 'Bổ sung từ Kanji I'
  },
  {
    id: 'kj-watashi',
    lessonId: 1,
    order: 906,
    kana: 'わたし',
    kanji: '私',
    altJapanese: ['私'],
    meaningVi: 'tôi',
    acceptedMeaningsVi: ['toi'],
    noteVi: 'Bổ sung từ Kanji I (Bài 1)'
  },
  {
    id: 'kj-nishi',
    lessonId: 15,
    order: 907,
    kana: 'にし',
    kanji: '西',
    altJapanese: ['西'],
    meaningVi: 'phía tây',
    acceptedMeaningsVi: ['phia tay'],
    noteVi: 'Bổ sung từ Sách Kanji Tập 1 (Unit 15)'
  },
  {
    id: 'kj-minami',
    lessonId: 15,
    order: 908,
    kana: 'みなみ',
    kanji: '南',
    altJapanese: ['南'],
    meaningVi: 'phía nam',
    acceptedMeaningsVi: ['phia nam'],
    noteVi: 'Bổ sung từ Sách Kanji Tập 1 (Unit 15)'
  },
  {
    id: 'kj-kita',
    lessonId: 15,
    order: 909,
    kana: 'きた',
    kanji: '北',
    altJapanese: ['北'],
    meaningVi: 'phía bắc',
    acceptedMeaningsVi: ['phia bac'],
    noteVi: 'Bổ sung từ Sách Kanji Tập 1 (Unit 15)'
  },
  {
    id: 'kj-onaji',
    lessonId: 16,
    order: 910,
    kana: 'おなじ',
    kanji: '同',
    altJapanese: ['同じ'],
    meaningVi: 'giống nhau',
    acceptedMeaningsVi: ['giong nhau'],
    noteVi: 'Bổ sung từ Sách Kanji Tập 1 (Unit 16)'
  }
];

export const KANJI_RADICAL_NOTES: readonly KanjiRadicalGroup[] = [
  {
    id: 'rad-ninben',
    radical: '亻',
    nameJa: 'にんべん (Nhân đứng)',
    hanViet: 'NHÂN',
    meaningVi: 'Liên quan đến con người, hành động người',
    sampleChars: ['休', '体', '住', '作', '使', '借', '働'],
    tipVi: 'Nhìn thấy 亻 ở bên trái → đa phần là động tác hoặc trạng thái của con người.'
  },
  {
    id: 'rad-sanzui',
    radical: '氵',
    nameJa: 'さんずい (Chấm thủy)',
    hanViet: 'THỦY',
    meaningVi: 'Liên quan đến nước, chất lỏng, dòng chảy',
    sampleChars: ['池', '海', '泳', '洗', '酒', '消', '漢'],
    tipVi: '3 chấm thủy 氵 luôn gắn với nước/biển/bơi/rửa/rượu.'
  },
  {
    id: 'rad-kihen',
    radical: '木',
    nameJa: 'きへん (Mộc)',
    hanViet: 'MỘC',
    meaningVi: 'Liên quan đến cây cối, gỗ, cấu trúc gỗ',
    sampleChars: ['木', '林', '森', '本', '机', '校', '橋'],
    tipVi: '1 cây là 木, 2 cây ghép thành 林 (rừng thưa), 3 cây thành 森 (rừng rậm).'
  },
  {
    id: 'rad-genben',
    radical: '言',
    nameJa: 'ごんべん (Ngôn)',
    hanViet: 'NGÔN',
    meaningVi: 'Liên quan đến lời nói, ngôn ngữ, hỏi han',
    sampleChars: ['話', '語', '読', '説', '記', '試', '調'],
    tipVi: 'Bộ 言 ở bên trái thường chỉ việc nói, đọc, giải thích, ghi chép.'
  },
  {
    id: 'rad-kuchi',
    radical: '口',
    nameJa: 'くちへん (Khẩu)',
    hanViet: 'KHẨU',
    meaningVi: 'Liên quan đến miệng, ăn uống, gọi, vị',
    sampleChars: ['吃', '味', '品', '員', '右', '名', '問'],
    tipVi: 'Khác bộ Vi 囗 (bao ngoài như 国・図), bộ Khẩu 口 nhỏ gọn hơn.'
  },
  {
    id: 'rad-tehen',
    radical: '扌',
    nameJa: 'てへん (Thủ gẩy)',
    hanViet: 'THỦ',
    meaningVi: 'Động tác dùng bàn tay',
    sampleChars: ['持', '打', '押', '捨', '探', '招', '払'],
    tipVi: 'Thấy 扌 là nghĩ ngay đến cầm, đẩy, vứt, tìm bằng tay.'
  },
  {
    id: 'rad-shinnyo',
    radical: '辶',
    nameJa: 'しんにょう (Quai xước)',
    hanViet: 'SƯỚC',
    meaningVi: 'Di chuyển, đường sá, tiến tới',
    sampleChars: ['近', '遠', '道', '送', '返', '通', '週', '運'],
    tipVi: 'Viết phần bên trong trước rồi mới viết nét quai xước 辶 cuối cùng (Kanji I).'
  },
  {
    id: 'rad-nichien',
    radical: '日',
    nameJa: 'ひへん (Nhật)',
    hanViet: 'NHẬT',
    meaningVi: 'Mặt trời, thời gian, ngày tháng',
    sampleChars: ['日', '時', '明', '早', '春', '暑', '晩', '曜'],
    tipVi: 'Phân biệt với 目 (Mục = mắt, 2 gạch ngang bên trong).'
  },
  {
    id: 'rad-kokoro',
    radical: '心 / 忄',
    nameJa: 'こころ (Tâm)',
    hanViet: 'TÂM',
    meaningVi: 'Tình cảm, suy nghĩ, tâm trạng',
    sampleChars: ['思', '忘', '意', '急', '必', '忙', '感'],
    tipVi: 'Đứng dưới là 心 (思・忘), đứng bên trái biến thành 忄 (忙・快).'
  }
];

export const KANJI_LOOKALIKE_TRAPS: readonly KanjiLookalikeGroup[] = [
  {
    id: 'trap-ma-mon-nani-hi',
    chars: ['万', '何', '門', '馬', '必'],
    trapSummaryVi: 'Nhóm chữ dễ nhầm nét và bộ trong Bài Tập Chữ Hán',
    distinguishTips: [
      '万 (VẠN = 10.000): nét ngang → gập móc xuống → phẩy.',
      '何 (HÀ = cái gì): có nhân đứng 亻 + 可 (khả).',
      '門 (MÔN = cổng): hai cánh cổng đối xứng 8 nét (đọc モン).',
      '馬 (MÃ = con ngựa): bên dưới có 4 chấm hỏa 灬 như 4 chân ngựa.',
      '必 (TẤT = nhất định): chữ Tâm 心 thêm nét phẩy xiên chéo giữa.'
    ]
  },
  {
    id: 'trap-ki-mori',
    chars: ['木', '林', '森', '本', '休', '体'],
    trapSummaryVi: 'Nhóm chữ ghép từ bộ Mộc 木 và bộ Nhân 亻',
    distinguishTips: [
      '木 (ki = cây) → 林 (hayashi = 2 cây, rừng thưa) → 森 (mori = 3 cây, rừng rậm).',
      '本 (gốc, sách): thêm 1 gạch gốc ở thân 木.',
      '休 (nghỉ ngơi): Người 亻 tựa vào cây 木.',
      '体 (cơ thể): Người 亻 + cái gốc 本.'
    ]
  },
  {
    id: 'trap-hi-me-tsuki',
    chars: ['日', '目', '月', '白', '自'],
    trapSummaryVi: 'Bẫy đề JLPT đọc nhầm giữa Nhật - Mục - Nguyệt - Bạch - Tự',
    distinguishTips: [
      '日 (NHẬT): 1 gạch giữa.',
      '目 (MỤC = mắt): 2 gạch giữa.',
      '月 (NGUYỆT = tháng/trăng): chân mở xuống dưới.',
      '白 (BẠCH = trắng) có chấm phẩy trên đỉnh; 自 (TỰ) có cả chấm trên + 2 gạch giữa.'
    ]
  },
  {
    id: 'trap-ushi-uma-hiru-matsu',
    chars: ['午', '牛', '半', '待', '持', '時'],
    trapSummaryVi: 'Chú ý đầu nét sổ và bộ 寺 (tự)',
    distinguishTips: [
      '午 (NGỌ = trưa: 午前・午後) đầu KHÔNG nhô lên; 牛 (NGƯU = bò) nét sổ thò lên trên đỉnh.',
      '待 (đợi): bộ 彳 (bước đi); 持 (cầm): bộ 扌 (bàn tay); 時 (giờ): bộ 日 (mặt trời).'
    ]
  },
  {
    id: 'trap-tou-kyou-chichi-haha',
    chars: ['東', '京', '車', '左', '右', '千', '十'],
    trapSummaryVi: 'Nhóm chữ phương hướng & chữ số hay đảo thứ tự nét',
    distinguishTips: [
      '東 (ĐÔNG): 日 lồng vào giữa 木 (nét sổ dọc xuyên thẳng qua 日).',
      '左 (TRÁI) bên dưới là 工; 右 (PHẢI) bên dưới là 口 (mẹo: ăn cơm tay phải dùng miệng 口).'
    ]
  }
];
