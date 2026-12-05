import { buildLessonVocab } from './vocab-helper';

export const LESSON_05_VOCAB = buildLessonVocab(5, [
  { o: 1, kana: 'いきます', kanji: '行きます', vi: 'đi', note: 'Nhóm I (ngoại lệ thể て: いって)' },
  { o: 2, kana: 'きます', kanji: '来ます', vi: 'đến', note: 'Nhóm III (bất quy tắc)' },
  { o: 3, kana: 'かえります', kanji: '帰ります', vi: 'về', note: 'Nhóm I (dễ nhầm Nhóm II)' },
  { o: 4, kana: 'がっこう', kanji: '学校', vi: 'trường học' },
  { o: 5, kana: 'スーパー', kanji: null, vi: 'siêu thị' },
  { o: 6, kana: 'えき', kanji: '駅', vi: 'ga, nhà ga' },
  { o: 7, kana: 'ひこうき', kanji: '飛行機', vi: 'máy bay' },
  { o: 8, kana: 'ふね', kanji: '船', vi: 'thuyền, tàu thủy' },
  { o: 9, kana: 'でんしゃ', kanji: '電車', vi: 'tàu điện' },
  { o: 10, kana: 'ちかてつ', kanji: '地下鉄', vi: 'tàu điện ngầm' },
  {
    o: 11,
    kana: 'しんかんせん',
    kanji: '新幹線',
    vi: 'tàu Shinkansen (tàu điện cao tốc của Nhật)',
    extraVi: ['tàu shinkansen', 'shinkansen', 'tàu cao tốc']
  },
  { o: 12, kana: 'バス', kanji: null, vi: 'xe buýt' },
  { o: 13, kana: 'タクシー', kanji: null, vi: 'tắc-xi', extraVi: ['tắc xi', 'taxi'] },
  { o: 14, kana: 'じてんしゃ', kanji: '自転車', vi: 'xe đạp' },
  { o: 15, kana: 'あるいて', kanji: '歩いて', vi: 'đi bộ' },
  { o: 16, kana: 'ひと', kanji: '人', vi: 'người' },
  { o: 17, kana: 'ともだち', kanji: '友達', vi: 'bạn, bạn bè' },
  { o: 18, kana: 'かれ', kanji: '彼', vi: 'anh ấy, bạn trai' },
  { o: 19, kana: 'かのじょ', kanji: '彼女', vi: 'chị ấy, bạn gái', extraVi: ['cô ấy'] },
  { o: 20, kana: 'かぞく', kanji: '家族', vi: 'gia đình' },
  { o: 21, kana: 'ひとりで', kanji: '一人で', vi: 'một mình' },
  { o: 22, kana: 'せんしゅう', kanji: '先週', vi: 'tuần trước' },
  { o: 23, kana: 'こんしゅう', kanji: '今週', vi: 'tuần này' },
  { o: 24, kana: 'らいしゅう', kanji: '来週', vi: 'tuần sau' },
  { o: 25, kana: 'せんげつ', kanji: '先月', vi: 'tháng trước' },
  { o: 26, kana: 'こんげつ', kanji: '今月', vi: 'tháng này' },
  { o: 27, kana: 'らいげつ', kanji: '来月', vi: 'tháng sau' },
  { o: 28, kana: 'きょねん', kanji: '去年', vi: 'năm ngoái' },
  { o: 29, kana: 'ことし', kanji: null, vi: 'năm nay' },
  { o: 30, kana: 'らいねん', kanji: '来年', vi: 'sang năm', extraVi: ['năm sau'] },
  { o: 31, kana: '〜ねん', kanji: '〜年', vi: 'năm —', extraVi: ['năm'] },
  { o: 32, kana: 'なんねん', kanji: '何年', vi: 'mấy năm', extraVi: ['năm nào'] },
  { o: 33, kana: '〜がつ', kanji: '〜月', vi: 'tháng —', extraVi: ['tháng'] },
  { o: 34, kana: 'なんがつ', kanji: '何月', vi: 'tháng mấy' },
  { o: 35, kana: 'ついたち', kanji: '1日', vi: 'ngày mồng 1', extraVi: ['ngày 1', 'mùng 1'] },
  {
    o: 36,
    kana: 'ふつか',
    kanji: '2日',
    vi: 'ngày mồng 2, 2 ngày',
    extraVi: ['ngày 2', 'mùng 2'],
    altJa: ['二日']
  },
  {
    o: 37,
    kana: 'みっか',
    kanji: '3日',
    vi: 'ngày mồng 3, 3 ngày',
    extraVi: ['ngày 3', 'mùng 3'],
    altJa: ['三日']
  },
  {
    o: 38,
    kana: 'よっか',
    kanji: '4日',
    vi: 'ngày mồng 4, 4 ngày',
    extraVi: ['ngày 4', 'mùng 4'],
    altJa: ['四日']
  },
  {
    o: 39,
    kana: 'いつか',
    kanji: '5日',
    vi: 'ngày mồng 5, 5 ngày',
    extraVi: ['ngày 5', 'mùng 5'],
    altJa: ['五日']
  },
  {
    o: 40,
    kana: 'むいか',
    kanji: '6日',
    vi: 'ngày mồng 6, 6 ngày',
    extraVi: ['ngày 6', 'mùng 6'],
    altJa: ['六日']
  },
  {
    o: 41,
    kana: 'なのか',
    kanji: '7日',
    vi: 'ngày mồng 7, 7 ngày',
    extraVi: ['ngày 7', 'mùng 7'],
    altJa: ['七日']
  },
  {
    o: 42,
    kana: 'ようか',
    kanji: '8日',
    vi: 'ngày mồng 8, 8 ngày',
    extraVi: ['ngày 8', 'mùng 8'],
    altJa: ['八日']
  },
  {
    o: 43,
    kana: 'ここのか',
    kanji: '9日',
    vi: 'ngày mồng 9, 9 ngày',
    extraVi: ['ngày 9', 'mùng 9'],
    altJa: ['九日']
  },
  {
    o: 44,
    kana: 'とおか',
    kanji: '10日',
    vi: 'ngày mồng 10, 10 ngày',
    extraVi: ['ngày 10', 'mùng 10'],
    altJa: ['十日']
  },
  { o: 45, kana: 'じゅうよっか', kanji: '14日', vi: 'ngày 14, 14 ngày' },
  { o: 46, kana: 'はつか', kanji: '20日', vi: 'ngày 20, 20 ngày' },
  { o: 47, kana: 'にじゅうよっか', kanji: '24日', vi: 'ngày 24, 24 ngày' },
  { o: 48, kana: '〜にち', kanji: '〜日', vi: 'ngày —, — ngày', extraVi: ['ngày'] },
  {
    o: 49,
    kana: 'なんにち',
    kanji: '何日',
    vi: 'ngày mấy, ngày bao nhiêu, mấy ngày, bao nhiêu ngày'
  },
  { o: 50, kana: 'いつ', kanji: null, vi: 'bao giờ, khi nào' }
]);
