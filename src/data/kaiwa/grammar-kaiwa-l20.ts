import type { GrammarKaiwaData } from '../../types/kaiwa';
import { buildKaiwa } from './kaiwa-entry-helper';

export const CURATED_GRAMMAR_KAIWA_L20: Readonly<Record<string, GrammarKaiwaData>> = {
  'g20-1': buildKaiwa(
    'g20-1',
    20,
    'Hai bạn cùng nhau ôn chuyển thể thông thường',
    [
      ['健太', 'A', 'きのうは 寒くなかったし、天気も 悪くなかったね。', 'きのうは さむくなかったし、てんきも わるくなかったね。', 'Hôm qua trời không lạnh mà thời tiết cũng không tệ nhỉ.', '寒くなかった'],
      ['さくら', 'B', 'うん、いい 天気だったよ。おとといは 雨だったのにね。', 'うん、いい てんきだったよ。おとといは あめだったのにね。', 'Ừ, thời tiết đẹp lắm. Vậy mà hôm kia trời mưa đấy.', '雨だった'],
      ['健太', 'A', 'あしたの パーティー、田中さんは 来ないの？', 'あしたの ぱーてぃー、たなかさんは こないの？', 'Tiệc ngày mai anh Tanaka không đến à?', '来ない'],
      ['さくら', 'B', '忙しいから 行かないって。残念だね。', 'いそがしいから いかないって。ざんねんだね。', 'Anh ấy bảo bận nên không đi. Tiếc thật.', '行かない']
    ],
    ['忙しい / 忙しくない', '暇だ / 暇じゃない', '行った / 行かなかった'],
    {
      ja: '「きのうは 休みじゃありませんでした」を 普通形に して ください。',
      vi: 'Hãy chuyển câu 「きのうは 休みじゃありませんでした」 sang thể thông thường.',
      ideas: [
        ['休みじゃなかった', 'きのうは 休みじゃなかった。', 'きのうは やすみじゃなかった。', 'Hôm qua không phải ngày nghỉ.'],
        ['雨だった', 'きのうは 雨だった。', 'きのうは あめだった。', 'Hôm qua trời mưa.'],
        ['行かなかった', 'きのうは 学校へ 行かなかった。', 'きのうは がっこうへ いかなかった。', 'Hôm qua tôi không đi học.']
      ],
      tipVi: 'Tính từ い chỉ cần bỏ です. Danh từ và Aな đổi sang だ / じゃない / だった / じゃなかった.'
    }
  ),
  'g20-2': buildKaiwa(
    'g20-2',
    20,
    'Phân biệt cách nói với sếp và với bạn thân',
    [
      ['鈴木', 'A', '（上司に）課長、あしたは 午後から 東京へ 行きます。', '（じょうしに）かちょう、あしたは ごごから とうきょうへ いきます。', '(Nói với sếp) Trưởng phòng ơi, chiều mai tôi đi Tokyo ạ.', '行きます'],
      ['課長', 'B', 'わかりました。気をつけて 行って ください。', 'わかりました。きをつけて いって ください。', 'Tôi biết rồi. Anh đi cẩn thận nhé.'],
      ['鈴木', 'A', '（友達に）なあ、あした 午後から 東京へ 行くんだ。', '（ともだちに）なあ、あした ごごから とうきょうへ いくんだ。', '(Nói với bạn) Này, chiều mai tớ đi Tokyo đấy.', '行く'],
      ['健太', 'B', 'へえ、いいな。おみやげ、買って きてよ！', 'へえ、いいな。おみやげ、かって きてよ！', 'Thế à, thích thế. Mua quà về cho tớ nhé!']
    ],
    ['行きます ↔ 行く', '飲みませんか ↔ 飲まない？', 'そうです ↔ そうだよ'],
    {
      ja: '友達に「わたしは コーヒーを 飲みます」と 言う とき、どう 言いますか。',
      vi: 'Khi nói với bạn thân câu "Tôi uống cà phê", bạn sẽ nói thế nào?',
      ideas: [
        ['ぼくは コーヒー 飲む', 'ぼくは コーヒー、飲むよ。', 'ぼくは こーひー、のむよ。', 'Tớ uống cà phê nhé.'],
        ['わたしは コーヒー', 'わたしは コーヒー、きみは？', 'わたしは こーひー、きみは？', 'Tớ cà phê, còn cậu?'],
        ['紅茶に する', 'わたしは 紅茶に する。', 'わたしは こうちゃに する。', 'Tớ chọn hồng trà.']
      ],
      tipVi: 'Dùng thể lịch sự với sếp, người mới quen, khách hàng. Dùng thể thông thường với bạn thân và gia đình.'
    }
  ),
  'g20-3': buildKaiwa(
    'g20-3',
    20,
    'Rủ bạn đi chơi cuối tuần bằng thể thông thường',
    [
      ['健太', 'A', 'さくら、あした 暇？', 'さくら、あした ひま？', 'Sakura, ngày mai cậu rảnh không?', '暇？'],
      ['さくら', 'B', 'ううん、午前中は ちょっと 用事が ある。午後は 大丈夫だけど。', 'ううん、ごぜんちゅうは ちょっと ようじが ある。ごごは だいじょうぶだけど。', 'Không, buổi sáng tớ có chút việc. Chiều thì được.', 'ううん'],
      ['健太', 'A', 'じゃあ、映画 見に 行かない？ 新しい アニメ、もう 見た？', 'じゃあ、えいが みに いかない？ あたらしい あにめ、もう みた？', 'Vậy đi xem phim không? Phim anime mới cậu xem chưa?', '見た？'],
      ['さくら', 'B', 'ううん、まだ 見てない。ぜひ 行きたい！', 'ううん、まだ みてない。ぜひ いきたい！', 'Chưa, tớ vẫn chưa xem. Tớ rất muốn đi!']
    ],
    ['あした 休み？', '試験、難しかった？', '国へ 帰るの？'],
    {
      ja: '友達に「きのうの テスト、簡単だった？」と 聞かれました。',
      vi: 'Bạn thân hỏi bạn: "Bài kiểm tra hôm qua dễ không?"',
      ideas: [
        ['うん、簡単だった', 'うん、とても 簡単だったよ。', 'うん、とても かんたんだったよ。', 'Ừ, dễ lắm.'],
        ['ううん、難しかった', 'ううん、けっこう 難しかったよ。', 'ううん、けっこう むずかしかったよ。', 'Không, khá khó đấy.'],
        ['まあまあだった', 'まあまあだった。きみは？', 'まあまあだった。きみは？', 'Cũng bình thường. Còn cậu?']
      ],
      tipVi: 'Hỏi thân mật bỏ か và lên giọng cuối câu. Với N và Aな hiện tại khẳng định phải bỏ cả だ.'
    }
  ),
  'g20-4': buildKaiwa(
    'g20-4',
    20,
    'Nhắn tin/gọi điện hỏi thăm bạn buổi tối',
    [
      ['ミラー', 'A', 'もしもし、今 何 してる？', 'もしもし、いま なに してる？', 'Alo, giờ cậu đang làm gì thế?', '何 してる？'],
      ['健太', 'B', 'テレビ 見てるよ。ミラーさんは もう ごはん 食べた？', 'てれび みてるよ。みらーさんは もう ごはん たべた？', 'Tớ đang xem tivi. Miller ăn cơm chưa?', '見てる'],
      ['ミラー', 'A', 'ううん、まだ 食べてない。これから カレー 作るけど、来る？', 'ううん、まだ たべてない。これから かれー つくるけど、くる？', 'Chưa, tớ chưa ăn. Giờ tớ định nấu cà ri, cậu qua không?', '食べてない'],
      ['健太', 'B', 'わあ、行く！ 途中で 飲み物 買って いくね。', 'わあ、いく！ とちゅうで のみもの かって いくね。', 'Ồ, tớ qua ngay! Trên đường tớ mua nước mang qua nhé.']
    ],
    ['音楽 聞いてる', '宿題 もう やった？', '番号 知ってる？'],
    {
      ja: '友達から「今 何 してる？」と 聞かれました。',
      vi: 'Bạn hỏi: "Giờ cậu đang làm gì thế?"',
      ideas: [
        ['勉強してる', '家で 日本語 勉強してるよ。', 'いえで にほんご べんきょうしてるよ。', 'Ở nhà tớ đang học tiếng Nhật.'],
        ['まだ 会社にいる', 'まだ 会社に いる。もうすぐ 帰るよ。', 'まだ かいしゃに いる。もうすぐ かえるよ。', 'Tớ vẫn ở công ty. Sắp về rồi.'],
        ['音楽 聞いてる', '部屋で 音楽 聞いてる。', 'へやで おんがく きいてる。', 'Tớ đang nghe nhạc trong phòng.']
      ],
      tipVi: 'Trong hội thoại thân mật, thường bỏ trợ từ を/は/が khi rõ nghĩa và rút gọn Vている thành Vてる.'
    }
  ),
  'g20-5': buildKaiwa(
    'g20-5',
    20,
    'Nhận xét quán ăn mới và rủ đi ăn cùng',
    [
      ['さくら', 'A', '駅前の 新しい ラーメン屋、もう 行った？', 'えきまえの あたらしい らーめんや、もう いった？', 'Cậu đã đi quán ramen mới trước ga chưa?'],
      ['健太', 'B', 'うん、先週 行ったよ。ちょっと 辛いけど、すごく おいしかった。', 'うん、せんしゅう いったよ。ちょっと からいけど、すごく おいしかった。', 'Ừ, tuần trước tớ đi rồi. Hơi cay nhưng ngon lắm.', '辛いけど'],
      ['さくら', 'A', 'へえ。今度 行って みたいんだけど、一緒に どう？', 'へえ。こんど いって みたいんだけど、いっしょに どう？', 'Thế à. Lần tới tớ muốn đi thử, đi cùng không?', 'みたいんだけど'],
      ['健太', 'B', 'いいね。土日は 込むけど、平日なら 空いてるよ。', 'いいね。どにちは こむけど、へいじつなら あいてるよ。', 'Hay đấy. Cuối tuần thì đông nhưng ngày thường thì vắng.']
    ],
    ['高いけど おいしい', '忙しいけど 楽しい', '雨が 降ってるけど 行く'],
    {
      ja: '今 住んで いる 町は どうですか。',
      vi: 'Thị trấn bạn đang sống hiện nay thế nào?',
      ideas: [
        ['静かだけど 不便', '静かだけど、ちょっと 不便だよ。', 'しずかだけど、ちょっと ふべんだよ。', 'Yên tĩnh nhưng hơi bất tiện.'],
        ['物価は 高いけど 住みやすい', '物価は 高いけど、住みやすいよ。', 'ぶっかは たかいけど、すみやすいよ。', 'Vật giá đắt nhưng dễ sống.'],
        ['遠いけど きれい', '駅から 遠いけど、きれいだよ。', 'えきから とおいけど、きれいだよ。', 'Xa ga nhưng sạch đẹp.']
      ],
      tipVi: 'Dùng thể thông thường + けど trong hội thoại thay cho が để nối hai ý tương phản hoặc mở lời tự nhiên.'
    }
  )
};
