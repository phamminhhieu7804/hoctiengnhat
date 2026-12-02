import { buildLessonSentences } from './sentence-helper';

export const LESSON_25_SENTENCES = buildLessonSentences(25, [
  {
    o: 1,
    tag: 'Vたら (Điều kiện giả định)',
    vi: 'Nếu ngày mai trời mưa thì tôi sẽ không ra ngoài.',
    hint: 'あした あめが ふったら、でかけません。',
    ja: '明日雨が降ったら、出かけません。',
    kana: 'あしたあめがふったら、でかけません。',
    exp: 'Thể た (降った) + ら = Nếu...'
  },
  {
    o: 2,
    tag: 'Vなかったら',
    vi: 'Nếu không có thời gian thì đừng xem tivi.',
    hint: 'じかんが なかったら、テレビを みないで ください。',
    ja: '時間がなかったら、テレビを見ないでください。',
    kana: 'じかんがなかったら、てれびをみないでください。',
    exp: 'Phủ định quá khứ ngắn (なかった) + ら.'
  },
  {
    o: 3,
    tag: 'Vたら (Sau khi)',
    vi: 'Sau khi đến nhà ga thì hãy gọi điện cho tôi nhé.',
    hint: 'えきに ついたら、でんわを して ください。',
    ja: '駅に着いたら、電話をしてください。',
    kana: 'えきについたら、でんわをしてください。',
    exp: 'Hành động chắc xảy ra dùng Vたら nghĩa "sau khi".'
  },
  {
    o: 4,
    tag: 'Tính từ い + かったら',
    vi: 'Nếu giá rẻ thì tôi sẽ mua chiếc máy tính này.',
    hint: 'やすかったら、この パソコンを かいます。',
    ja: '安かったら、このパソコンを買います。',
    kana: 'やすかったら、このぱそこんをかいます。',
    exp: '安い -> 安かった + ら.'
  },
  {
    o: 5,
    tag: 'いい -> よかったら',
    vi: 'Nếu thời tiết đẹp thì cùng đi dạo nhé.',
    hint: 'てんきが よかったら、さんぽしましょう。',
    ja: '天気がよかったら、散歩しましょう。',
    kana: 'てんきがよかったら、さんぽしましょう。',
    exp: 'いい -> よかったら.'
  },
  {
    o: 6,
    tag: 'Danh từ/A-な + だったら',
    vi: 'Nếu ngày mai rảnh rỗi thì đi uống cà phê nhé?',
    hint: 'あした ひまだったら、コーヒーを のみに いきませんか。',
    ja: '明日暇だったら、コーヒーを飲みに行きませんか。',
    kana: 'あしたひまだったら、こーひーをのみにいきませんか。',
    exp: 'N/A-な + だったら.'
  },
  {
    o: 7,
    tag: 'Nếu 100 triệu yên',
    vi: 'Nếu có 100 triệu yên tôi muốn đi du lịch vòng quanh thế giới.',
    hint: 'もし １おくえん あったら、りょこうしたいです。',
    ja: 'もし１億円あったら、旅行したいです。',
    kana: 'もし１おくえんあったら、りょこうしたいです。',
    exp: 'もし đi cặp với ～たら.'
  },
  {
    o: 8,
    tag: 'Vても (Nhượng bộ)',
    vi: 'Cho dù suy nghĩ bao nhiêu đi nữa cũng không hiểu.',
    hint: 'いくら かんがえても、わかりません。',
    ja: 'いくら考えても、わかりません。',
    kana: 'いくらかんがえても、わかりません。',
    exp: 'いくら đi cặp với Vても.'
  },
  {
    o: 9,
    tag: 'Vても (Dù bật điều hòa)',
    vi: 'Cho dù bật điều hòa phòng vẫn nóng.',
    hint: 'エアコンを つけても、へやは あついです。',
    ja: 'エアコンをつけても、部屋は暑いです。',
    kana: 'えあこんをつけても、へやはあついです。',
    exp: 'つけて + も = dù đã bật.'
  },
  {
    o: 10,
    tag: 'A-い + くても',
    vi: 'Dù đắt đi nữa tôi vẫn muốn mua quyển từ điển này.',
    hint: 'たかくても、この じしょが ほしいです。',
    ja: '高くても、この辞書が欲しいです。',
    kana: 'たかくても、このじしょがほしいです。',
    exp: '高い -> 高くても.'
  },
  {
    o: 11,
    tag: 'Danh từ + でも',
    vi: 'Dù là Chủ Nhật tôi vẫn phải đi làm.',
    hint: 'にちようびでも、はたらかなければ なりません。',
    ja: '日曜日でも、働かなければなりません。',
    kana: 'にちようびでも、はたらかなければなりません。',
    exp: 'Danh từ/A-な + でも.'
  },
  {
    o: 12,
    tag: 'Về quê',
    vi: 'Nếu lớn tuổi hơn tôi muốn sống ở nông thôn.',
    hint: 'としを とったら、いなかに すみたいです。',
    ja: '年を取ったら、田舎に住みたいです。',
    kana: 'としをとったら、いなかにすみたいです。',
    exp: '年をとります = già đi / có tuổi.'
  },
  {
    o: 13,
    tag: 'Chuyển công tác',
    vi: 'Nếu chuyển công tác sang Tokyo hãy giữ gìn sức khỏe nhé.',
    hint: 'とうきょうへ てんきんしたら、おげんきで。',
    ja: '東京へ転勤したら、お元気で。',
    kana: 'とうきょうへてんきんしたら、おげんきで。',
    exp: '転勤 = chuyển công tác.'
  },
  {
    o: 14,
    tag: 'Cố gắng',
    vi: 'Dù kỳ thi có khó tôi cũng sẽ cố gắng hết sức.',
    hint: 'しけんが むずかしくても、がんばります。',
    ja: '試験が難しくても、頑張ります。',
    kana: 'しけんがむずかしくても、がんばります。',
    exp: '頑張ります = cố gắng.'
  },
  {
    o: 15,
    tag: 'Lời cảm ơn chia tay',
    vi: 'Thời gian qua thật sự cảm ơn anh đã giúp đỡ rất nhiều.',
    hint: 'いろいろ おせわに なりました。',
    ja: 'いろいろお世話になりました。',
    kana: 'いろいろおせわになりました。',
    exp: 'Câu chào tri ân chuẩn mực khi kết thúc hành trình.'
  }
]);
