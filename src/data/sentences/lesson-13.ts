import { buildLessonSentences } from './sentence-helper';

export const LESSON_13_SENTENCES = buildLessonSentences(13, [
  {
    o: 1,
    tag: 'N が ほしいです',
    vi: 'Bây giờ tôi muốn có một chiếc máy ảnh mới.',
    hint: 'いま あたらしい カメラ が ほしい です。',
    ja: '今新しいカメラが欲しいです。',
    kana: 'いまあたらしいカメラがほしいです。',
    alt: ['私は今新しいカメラが欲しいです'],
    exp: 'ほしい là tính từ đuôi い, đối tượng mong muốn đi với trợ từ が.'
  },
  {
    o: 2,
    tag: 'N が ほしくないです',
    vi: 'Tôi không muốn có xe ô tô.',
    hint: 'くるま が ほしくない です。',
    ja: '私は車が欲しくないです。',
    kana: 'わたしはくるまがほしくないです。',
    alt: ['車が欲しくないです'],
    exp: 'Phủ định của ほしい là ほしくないです.'
  },
  {
    o: 3,
    tag: 'Vたいです (Muốn làm gì)',
    vi: 'Cuối tuần tôi muốn đi bơi ở bể bơi.',
    hint: 'しゅうまつ プール で およぎたい です。',
    ja: '週末プールで泳ぎたいです。',
    kana: 'しゅうまつプールでおよぎたいです。',
    alt: ['週末にプールで泳ぎたいです'],
    exp: 'Động từ bỏ ます + たいです diễn đạt mong muốn làm hành động.'
  },
  {
    o: 4,
    tag: 'Vたいです',
    vi: 'Hôm nay vì đã mệt rồi nên tôi không muốn làm việc gì cả.',
    hint: 'きょう は つかれました から、なにも したくない です。',
    ja: '今日は疲れましたから、何もしたくないです。',
    kana: 'きょうはつかれましたから、なにもしたくないです。',
    alt: [],
    exp: 'Trạng thái đã mệt dùng 疲れました; phủ định của Vたい là Vたくない.'
  },
  {
    o: 5,
    tag: 'Vたくないです',
    vi: 'Vì đang khát nên tôi muốn uống nước lạnh.',
    hint: 'のど が かわきました から、つめたい みず が のみたい です / を のみたい です。',
    ja: 'のどがかわきましたから、冷たい水を飲みたいです。',
    kana: 'のどがかわきましたから、つめたいみずをのみたいです。',
    alt: ['のどがかわきましたから冷たい水が飲みたいです'],
    exp: 'Vたい có thể dùng trợ từ を hoặc が cho tân ngữ; khát nước là のどがかわきました.'
  },
  {
    o: 6,
    tag: 'お腹がすきました',
    vi: 'Vì đói bụng rồi nên tôi muốn ăn cơm thịt bò.',
    hint: 'おなか が すきました から、ぎゅうどん を たべたい です。',
    ja: 'おなかがすきましたから、牛どんを食べたいです。',
    kana: 'おなかがすきましたから、ぎゅうどんをたべたいです。',
    alt: ['おなかがすきましたから牛どんが食べたいです'],
    exp: 'Đang đói dùng quá khứ おなかがすきました.'
  },
  {
    o: 7,
    tag: 'Địa điểm へ V(bỏ ます) に 行きます',
    vi: 'Tôi đi đến siêu thị để mua sắm.',
    hint: 'スーパー へ かいもの に いきます / かいものに 行きます。',
    ja: 'スーパーへ買い物に行きます。',
    kana: 'スーパーへかいものにいきます。',
    alt: ['スーパーに買い物に行きます'],
    exp: 'Mục đích di chuyển: N(hành động) hoặc V(bỏ ます) + に 行きます.'
  },
  {
    o: 8,
    tag: 'Địa điểm へ V(bỏ ます) に 来ます',
    vi: 'Tôi đã đến Nhật Bản để học mỹ thuật.',
    hint: 'びじゅつ の べんきょう に にほん へ きました / びじゅつ を べんきょうし に きました。',
    ja: '日本へ美術を勉強しに来ました。',
    kana: 'にほんへびじゅつをべんきょうしにきました。',
    alt: ['美術の勉強に日本へ来ました', '日本に美術を勉強しに来ました'],
    exp: '勉強します bỏ ます còn 勉強し + に 来ました.'
  },
  {
    o: 9,
    tag: 'Địa điểm へ V(bỏ ます) に 行きます',
    vi: 'Ngày mai tôi sẽ đi ra sông để câu cá.',
    hint: 'あした かわ へ つり に いきます。',
    ja: '明日川へ釣りに行きます。',
    kana: 'あしたかわへつりにいきます。',
    alt: ['あした川に釣りに行きます'],
    exp: '釣り (câu cá) là danh từ chỉ hành động nên ghép trực tiếp với に 行きます.'
  },
  {
    o: 10,
    tag: '迎えます (Đón)',
    vi: 'Tôi ra sân bay để đón bạn.',
    hint: 'くうこう へ ともだち を むかえ に いきます。',
    ja: '空港へ友達を迎えに行きます。',
    kana: 'くうこうへともだちをむかえにいきます。',
    alt: ['空港に友達を迎えに行きます'],
    exp: '迎えます bỏ ます thành 迎え + に 行きます.'
  },
  {
    o: 11,
    tag: '公園を散歩します',
    vi: 'Sáng Chủ nhật tôi muốn đi dạo ở công viên.',
    hint: 'にちようび の あさ こうえん を さんぽしたい です。',
    ja: '日曜日の朝公園を散歩したいです。',
    kana: 'にちようびのあさこうえんをさんぽしたいです。',
    alt: [],
    exp: 'Đi dạo trong công viên dùng trợ từ を: 公園を散歩します.'
  },
  {
    o: 12,
    tag: 'どこか / なにか',
    vi: 'Tết bạn có muốn đi đâu đó không? — Tôi muốn đi trượt tuyết.',
    hint: 'おしょうがつ どこか へ いきたい ですか。スキー に いきたい です。',
    ja: 'お正月どこかへ行きたいですか。スキーに行きたいです。',
    kana: 'おしょうがつどこかへいきたいですか。スキーにいきたいです。',
    alt: ['お正月どこかに行きたいですか。スキーに行きたいです。'],
    exp: 'どこか (nơi nào đó) không cần trợ từ へ cũng được hoặc dùng どこかへ.'
  },
  {
    o: 13,
    tag: 'なにか + Vたい',
    vi: 'Bạn có muốn uống cái gì đó không? — Vâng, cho tôi trà xanh.',
    hint: 'なにか のみたい ですか。はい、おちゃ を おねがいします。',
    ja: '何か飲みたいですか。はい、お茶をお願いします。',
    kana: 'なにかにのみたいですか。はい、おちゃをおねがいします。',
    alt: ['何か飲みたいですかはいお茶をください', 'なにかのみたいですかはいおちゃをおねがいします'],
    exp: '何か (cái gì đó) đứng làm tân ngữ không cần trợ từ を.'
  },
  {
    o: 14,
    tag: '広い / 狭い / 結婚します',
    vi: 'Sau khi kết hôn, tôi muốn sống trong căn phòng rộng.',
    hint: 'けっこん したい / ひろい へや が ほしい です。',
    ja: '結婚したいです。そして広い部屋が欲しいです。',
    kana: 'けっこんしたいです。そしてひろいへやがほしいです。',
    alt: [],
    exp: '結婚します (kết hôn) -> 結婚したいです (muốn kết hôn).'
  },
  {
    o: 15,
    tag: 'Giao tiếp nhà hàng',
    vi: 'Xin quý khách vui lòng đợi một chút. Thanh toán riêng ạ?',
    hint: 'しょうしょう おまち ください。べつべつ に しますか。',
    ja: '少々お待ちください。別々にしますか。',
    kana: 'しょうしょうおまちください。べつべつにしますか。',
    alt: ['お待ちください。別々にお願いします。'],
    exp: 'Mẫu câu nhà hàng cuối Bài 13: 少々お待ちください và 別々に.'
  }
]);
