import { buildLessonSentences } from './sentence-helper';

export const LESSON_23_SENTENCES = buildLessonSentences(23, [
  {
    o: 1,
    tag: 'Vる とき (Trước khi)',
    vi: 'Khi đi mượn sách ở thư viện thì cần thẻ.',
    hint: 'としょかんで ほんを かりるとき、カードが いります。',
    ja: '図書館で本を借りるとき、カードが要ります。',
    kana: 'としょかんでほんをかりるとき、かーどがいります。',
    exp: 'Xảy ra trước hoặc tại lúc chuẩn bị làm -> Vる とき.'
  },
  {
    o: 2,
    tag: 'Vた とき (Sau khi)',
    vi: 'Lúc về đến nhà thì nói "Tôi đã về".',
    hint: 'うちに かえったとき、「ただいま」と いいます。',
    ja: '家に帰ったとき、「ただいま」と言います。',
    kana: 'うちにかえったとき、「ただいま」といいます。',
    exp: 'Sau khi hoàn tất việc về nhà mới nói -> Vた とき.'
  },
  {
    o: 3,
    tag: 'Vる とき vs Vた とき',
    vi: 'Khi chuẩn bị về nước tôi đã mua chiếc túi này.',
    hint: 'くにへ かえるとき、この かばんを かいました。',
    ja: '国へ帰るとき、このかばんを買いました。',
    kana: 'くにへかえるとき、このかばんをかいました。',
    exp: 'Mua trước khi về nước -> 帰るとき (không phải 帰ったとき).'
  },
  {
    o: 4,
    tag: 'Tính từ + とき',
    vi: 'Những lúc buồn ngủ tôi uống cà phê.',
    hint: 'ねむいとき、コーヒーを のみます。',
    ja: '眠いとき、コーヒーを飲みます。',
    kana: 'ねむいとき、こーひーをのみます。',
    exp: 'Tính từ い + とき.'
  },
  {
    o: 5,
    tag: 'Danh từ + の とき',
    vi: 'Lúc 20 tuổi tôi đã đến Nhật Bản.',
    hint: 'はたちのとき、にほんへ きました。',
    ja: '二十歳のとき、日本へ来ました。',
    kana: 'はたちのとき、にほんへきました。',
    exp: 'Danh từ + の + とき.'
  },
  {
    o: 6,
    tag: 'Tính từ な + な とき',
    vi: 'Khi rảnh rỗi tôi dọn dẹp phòng.',
    hint: 'ひまなとき、へやを そうじします。',
    ja: '暇なとき、部屋を掃除します。',
    kana: 'ひまなとき、へやをそうじします。',
    exp: 'Tính từ な giữ な trước とき.'
  },
  {
    o: 7,
    tag: 'Điều kiện と (Máy móc)',
    vi: 'Hễ nhấn nút này là tiền thừa sẽ đi ra.',
    hint: 'この ボタンを おすと、おつりが でます。',
    ja: 'このボタンを押すと、お釣りが出ます。',
    kana: 'このぼたんをおすと、おつりがでます。',
    exp: 'Kết quả tất yếu máy móc dùng Vると.'
  },
  {
    o: 8,
    tag: 'Điều kiện と (Xoay núm)',
    vi: 'Hễ xoay cái núm này thì âm lượng sẽ to lên.',
    hint: 'これを まわすと、おとが おおきく なります。',
    ja: 'これを回すと、音が大きくなります。',
    kana: 'これをまわすと、おとがおおきくなります。',
    exp: '回します -> 回すと.'
  },
  {
    o: 9,
    tag: 'Điều kiện と (Chỉ đường)',
    vi: 'Hễ rẽ phải ở ngã tư kia là có nhà ga.',
    hint: 'あの こうさてんを みぎへ まがると、えきが あります。',
    ja: 'あの交差点を右へ曲がると、駅があります。',
    kana: 'あのこうさてんをみぎへまがると、えきがあります。',
    exp: 'Chỉ đường cố định dùng と.'
  },
  {
    o: 10,
    tag: 'Điều kiện と (Qua cầu)',
    vi: 'Đi thẳng rồi băng qua cây cầu đó là thấy bưu điện.',
    hint: 'あのはしを わたると、ゆうびんきょくが あります。',
    ja: 'あの橋を渡ると、郵便局があります。',
    kana: 'あのはしをわたると、ゆうびんきょくがあります。',
    exp: '渡ります -> 渡ると.'
  },
  {
    o: 11,
    tag: 'Điều kiện と (Tự nhiên)',
    vi: 'Cứ hễ đến mùa xuân là hoa anh đào nở.',
    hint: 'はるに なると、さくらが さきます。',
    ja: '春になると、桜が咲きます。',
    kana: 'はるになると、さくらがさきます。',
    exp: 'Quy luật tự nhiên dùng と.'
  },
  {
    o: 12,
    tag: 'Vない と',
    vi: 'Nếu không vặn chặt thì nước sẽ chảy ra.',
    hint: 'きをつけないと、あぶないです。',
    ja: '気をつけないと、危ないです。',
    kana: 'きをつけないと、あぶないです。',
    exp: 'Thể ない + と.'
  },
  {
    o: 13,
    tag: 'Hỏng hóc',
    vi: 'Khi máy bị hỏng thì đừng chạm vào nhé.',
    hint: 'こしょうのとき、さわらないで ください。',
    ja: '故障のとき、触らないでください。',
    kana: 'こしょうのとき、さわらないでください。',
    exp: '故障 (danh từ) + のとき.'
  },
  {
    o: 14,
    tag: 'Góc đường',
    vi: 'Rẽ trái ở góc đường kia.',
    hint: 'あのかどを ひだりへ まがって ください。',
    ja: 'あの角を左へ曲がってください。',
    kana: 'あのかどをひだりへまがってください。',
    exp: 'Đi qua/rẽ ở ngã tư/góc đường dùng trợ từ を.'
  },
  {
    o: 15,
    tag: 'Cô đơn',
    vi: 'Những lúc cô đơn tôi gọi điện cho mẹ.',
    hint: 'さびしいとき、ははに でんわを かけます。',
    ja: '寂しいとき、母に電話をかけます。',
    kana: 'さびしいとき、ははにでんわをかけます。',
    exp: '寂しい = buồn cô đơn.'
  }
]);
