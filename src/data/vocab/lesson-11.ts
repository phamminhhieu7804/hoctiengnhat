import { buildLessonVocab } from './vocab-helper';

export const LESSON_11_VOCAB = buildLessonVocab(11, [
  {
    o: 1,
    kana: 'います [こどもが〜]',
    kanji: '[子どもが〜]',
    vi: 'có [con]',
    note: 'Nhóm II (ngoại lệ cột い: い)',
    altJa: ['います', 'こどもがいます', '子どもがいます'],
    extraVi: ['có', 'có con']
  },
  {
    o: 2,
    kana: 'います [にほんに〜]',
    kanji: '[日本に〜]',
    vi: 'ở [Nhật]',
    note: 'Nhóm II (ngoại lệ cột い: い)',
    altJa: ['います', 'にほんにいます', '日本にいます'],
    extraVi: ['ở', 'ở nhật']
  },
  { o: 3, kana: 'かかります', kanji: null, vi: 'mất, tốn (thời gian, tiền bạc)', note: 'Nhóm I' },
  {
    o: 4,
    kana: 'やすみます [かいしゃを〜]',
    kanji: '休みます [会社を〜]',
    vi: 'nghỉ [làm việc]',
    note: 'Nhóm I',
    altJa: ['やすみます', 'かいしゃをやすみます', '会社を休みます'],
    extraVi: ['nghỉ', 'nghỉ làm việc', 'nghỉ làm']
  },
  { o: 5, kana: 'ひとつ', kanji: '1つ', vi: 'một cái (dùng để đếm đồ vật)', extraVi: ['1 cái'] },
  { o: 6, kana: 'ふたつ', kanji: '2つ', vi: 'hai cái', extraVi: ['2 cái'], altJa: ['二つ'] },
  { o: 7, kana: 'みっつ', kanji: '3つ', vi: 'ba cái', extraVi: ['3 cái'], altJa: ['三つ'] },
  { o: 8, kana: 'よっつ', kanji: '4つ', vi: 'bốn cái', extraVi: ['4 cái'], altJa: ['四つ'] },
  { o: 9, kana: 'いつつ', kanji: '5つ', vi: 'năm cái', extraVi: ['5 cái'], altJa: ['五つ'] },
  { o: 10, kana: 'むっつ', kanji: '6つ', vi: 'sáu cái', extraVi: ['6 cái'], altJa: ['六つ'] },
  { o: 11, kana: 'ななつ', kanji: '7つ', vi: 'bảy cái', extraVi: ['7 cái'], altJa: ['七つ'] },
  { o: 12, kana: 'やっつ', kanji: '8つ', vi: 'tám cái', extraVi: ['8 cái'], altJa: ['八つ'] },
  { o: 13, kana: 'ここのつ', kanji: '9つ', vi: 'chín cái', extraVi: ['9 cái'], altJa: ['九つ'] },
  { o: 14, kana: 'とお', kanji: '10', vi: 'mười cái', extraVi: ['10 cái'], altJa: ['十'] },
  { o: 15, kana: 'いくつ', kanji: null, vi: 'mấy cái, bao nhiêu cái' },
  { o: 16, kana: 'ひとり', kanji: '1人', vi: 'một người', extraVi: ['1 người'] },
  { o: 17, kana: 'ふたり', kanji: '2人', vi: 'hai người', extraVi: ['2 người'] },
  { o: 18, kana: '〜にん', kanji: '〜人', vi: '— người', extraVi: ['người'] },
  {
    o: 19,
    kana: '〜だい',
    kanji: '〜台',
    vi: '— cái, chiếc (dùng để đếm máy móc, xe cộ)',
    extraVi: ['cái', 'chiếc']
  },
  {
    o: 20,
    kana: '〜まい',
    kanji: '〜枚',
    vi: '— tờ, tấm (dùng để đếm vật mỏng như giấy, tem)',
    extraVi: ['tờ', 'tấm']
  },
  { o: 21, kana: '〜かい', kanji: '〜回', vi: '— lần', extraVi: ['lần'] },
  { o: 22, kana: 'りんご', kanji: null, vi: 'táo' },
  { o: 23, kana: 'みかん', kanji: null, vi: 'quýt' },
  {
    o: 24,
    kana: 'サンドイッチ',
    kanji: null,
    vi: 'bánh san-uých',
    extraVi: ['bánh sandwich', 'sandwich']
  },
  {
    o: 25,
    kana: 'カレー[ライス]',
    kanji: null,
    vi: 'món [cơm] cà-ri',
    altJa: ['カレー', 'カレーライス'],
    extraVi: ['cà ri', 'cơm cà ri']
  },
  { o: 26, kana: 'アイスクリーム', kanji: null, vi: 'kem' },
  { o: 27, kana: 'きって', kanji: '切手', vi: 'tem' },
  { o: 28, kana: 'はがき', kanji: null, vi: 'bưu thiếp' },
  { o: 29, kana: 'ふうとう', kanji: '封筒', vi: 'phong bì' },
  { o: 30, kana: 'りょうしん', kanji: '両親', vi: 'bố mẹ' },
  { o: 31, kana: 'きょうだい', kanji: '兄弟', vi: 'anh chị em' },
  { o: 32, kana: 'あに', kanji: '兄', vi: 'anh trai (mình)', extraVi: ['anh trai'] },
  {
    o: 33,
    kana: 'おにいさん',
    kanji: 'お兄さん',
    vi: 'anh trai (của người khác)',
    extraVi: ['anh trai']
  },
  { o: 34, kana: 'あね', kanji: '姉', vi: 'chị gái (mình)', extraVi: ['chị gái'] },
  {
    o: 35,
    kana: 'おねえさん',
    kanji: 'お姉さん',
    vi: 'chị gái (của người khác)',
    extraVi: ['chị gái']
  },
  { o: 36, kana: 'おとうと', kanji: '弟', vi: 'em trai (mình)', extraVi: ['em trai'] },
  {
    o: 37,
    kana: 'おとうとさん',
    kanji: '弟さん',
    vi: 'em trai (của người khác)',
    extraVi: ['em trai']
  },
  { o: 38, kana: 'いもうと', kanji: '妹', vi: 'em gái (mình)', extraVi: ['em gái'] },
  {
    o: 39,
    kana: 'いもうとさん',
    kanji: '妹さん',
    vi: 'em gái (của người khác)',
    extraVi: ['em gái']
  },
  { o: 40, kana: 'がいこく', kanji: '外国', vi: 'nước ngoài' },
  {
    o: 41,
    kana: 'りゅうがくせい',
    kanji: '留学生',
    vi: 'lưu học sinh, sinh viên người nước ngoài'
  },
  { o: 42, kana: 'クラス', kanji: null, vi: 'lớp học' },
  { o: 43, kana: '〜じかん', kanji: '〜時間', vi: '— tiếng', extraVi: ['tiếng', 'giờ'] },
  { o: 44, kana: '〜しゅうかん', kanji: '〜週間', vi: '— tuần', extraVi: ['tuần'] },
  { o: 45, kana: '〜かげつ', kanji: '〜か月', vi: '— tháng', extraVi: ['tháng'] },
  { o: 46, kana: '〜ねん', kanji: '〜年', vi: '— năm', extraVi: ['năm'] },
  { o: 47, kana: '〜ぐらい', kanji: null, vi: 'khoảng ~', extraVi: ['khoảng'] },
  { o: 48, kana: 'どのくらい', kanji: null, vi: 'bao lâu' },
  { o: 49, kana: 'ぜんぶで', kanji: '全部で', vi: 'tổng cộng' },
  { o: 50, kana: 'みんな', kanji: null, vi: 'tất cả' },
  { o: 51, kana: '〜だけ', kanji: null, vi: 'chỉ ~', extraVi: ['chỉ'] }
]);
