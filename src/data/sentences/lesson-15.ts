import { buildLessonSentences } from './sentence-helper';

export const LESSON_15_SENTENCES = buildLessonSentences(15, [
  {
    o: 1,
    tag: 'Vても いいですか',
    vi: 'Tôi chụp ảnh ở đây có được không?',
    hint: 'ここで しゃしんを とっても いいですか。',
    ja: 'ここで写真を撮ってもいいですか。',
    kana: 'ここでしゃしんをとってもいいですか。',
    exp: 'Xin phép làm gì dùng Vても いいですか.'
  },
  {
    o: 2,
    tag: 'Vても いいですか',
    vi: 'Tôi ngồi ở đây được không ạ?',
    hint: 'ここに すわっても いいですか。',
    ja: 'ここに座ってもいいですか。',
    kana: 'ここにすわってもいいですか。',
    exp: '座ります -> 座って + もいいですか.'
  },
  {
    o: 3,
    tag: 'Vても いいですか',
    vi: 'Tôi mượn quyển từ điển này được không?',
    hint: 'この じしょを かりても いいですか。',
    ja: 'この辞書を借りてもいいですか。',
    kana: 'このじしょをかりてもいいですか。',
    exp: '借ります (Nhóm II đặc biệt) -> 借りて.'
  },
  {
    o: 4,
    tag: 'Vては いけません',
    vi: 'Không được hút thuốc ở phòng học.',
    hint: 'きょうしつで たばこを すっては いけません。',
    ja: '教室でたばこを吸ってはいけません。',
    kana: 'きょうしつでたばこをすってはいけません。',
    exp: 'Cấm đoán dùng Vては いけません.'
  },
  {
    o: 5,
    tag: 'Vては いけません',
    vi: 'Không được đỗ xe ở đây.',
    hint: 'ここに くるまを とめては いけません。',
    ja: 'ここに車を止めてはいけません。',
    kana: 'ここにくるまをとめてはいけません。',
    exp: '止めます -> 止めては いけません.'
  },
  {
    o: 6,
    tag: 'Vては いけません',
    vi: 'Không được vào căn phòng này.',
    hint: 'この へやに はいっては いけません。',
    ja: 'この部屋に入ってはいけません。',
    kana: 'このへやにはいってはいけません。',
    exp: '入ります (nhóm I) -> 入って.'
  },
  {
    o: 7,
    tag: 'Vています (Cư trú)',
    vi: 'Tôi đang sống ở thành phố Osaka.',
    hint: 'わたしは おおさかに すんで います。',
    ja: '私は大阪に住んでいます。',
    kana: 'わたしはおおさかにすんでいます。',
    exp: 'Trạng thái sinh sống lâu dài dùng 住んでいます.'
  },
  {
    o: 8,
    tag: 'Vています (Hôn nhân)',
    vi: 'Anh Santos đã kết hôn rồi.',
    hint: 'サントスさんは けっこんして います。',
    ja: 'サントスさんは結婚しています。',
    kana: 'さんとすさんはけっこんしています。',
    exp: 'Đã kết hôn (trạng thái hiện tại) dùng 結婚しています.'
  },
  {
    o: 9,
    tag: 'Vています (Sở hữu)',
    vi: 'Bạn có mang theo máy ảnh không?',
    hint: 'カメラを もって いますか。',
    ja: 'カメラを持っていますか。',
    kana: 'かめらをもっていますか。',
    exp: 'Có sở hữu / đang mang theo dùng 持っています.'
  },
  {
    o: 10,
    tag: '知っています (Khẳng định)',
    vi: 'Tôi biết số điện thoại của anh Miller.',
    hint: 'ミラーさんの でんわばんごうを しって います。',
    ja: 'ミラーさんの電話番号を知っています。',
    kana: 'みらーさんのでんわばんごうをしっています。',
    exp: 'Biết dùng 知っています.'
  },
  {
    o: 11,
    tag: '知りません (Phủ định)',
    vi: 'Tôi không biết địa chỉ đó.',
    hint: 'その じゅうしょを しりません。',
    ja: 'その住所を知りません。',
    kana: 'そのじゅうしょをしりません。',
    exp: 'Bẫy phủ định của 知っています là 知りません (không dùng 知っていません).'
  },
  {
    o: 12,
    tag: 'Vています (Nghề nghiệp)',
    vi: 'Chị gái tôi làm việc ở ngân hàng.',
    hint: 'あねは ぎんこうで はたらいて います。',
    ja: '姉は銀行で働いています。',
    kana: 'あねはぎんこうではたらいています。',
    exp: 'Nghề nghiệp dùng Vています.'
  },
  {
    o: 13,
    tag: 'Vています (Sản xuất)',
    vi: 'Công ty IMC sản xuất phần mềm máy tính.',
    hint: 'IMCは パソコンの ソフトを つくって います。',
    ja: 'IMCはパソコンのソフトを作っています。',
    kana: 'いーえむしーはぱそこんのそふとをつくっています。',
    exp: 'Sản phẩm chủ lực của công ty dùng 作っています.'
  },
  {
    o: 14,
    tag: 'Vています (Bán hàng)',
    vi: 'Ở siêu thị đó có bán gạo Việt Nam.',
    hint: 'あの スーパーで ベトナムの こめを うって います。',
    ja: 'あのスーパーでベトナムの米を売っています。',
    kana: 'あのすーぱーでべとなむのこめをうっています。',
    exp: '売っています = có bày bán.'
  },
  {
    o: 15,
    tag: 'Vても いいですか',
    vi: 'Tôi xem quyển tài liệu này được không?',
    hint: 'この しりょうを みても いいですか。',
    ja: 'この資料を見てもいいですか。',
    kana: 'このしりょうをみてもいいですか。',
    exp: '見ます -> 見て + もいいですか.'
  }
]);
