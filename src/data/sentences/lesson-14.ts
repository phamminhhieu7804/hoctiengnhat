import { buildLessonSentences } from './sentence-helper';

export const LESSON_14_SENTENCES = buildLessonSentences(14, [
  {
    o: 1,
    tag: 'Vてください',
    vi: 'Xin hãy đợi một chút.',
    hint: 'ちょっと まって ください。',
    ja: 'ちょっと待ってください。',
    kana: 'ちょっとまってください。',
    exp: '待(ま)ちます thuộc nhóm I đuôi ち -> 待って.'
  },
  {
    o: 2,
    tag: 'Vてください',
    vi: 'Xin hãy viết tên ở đây.',
    hint: 'ここに なまえを かいて ください。',
    ja: 'ここに名前を書いてください。',
    kana: 'ここになまえをかいてください。',
    exp: '書(か)きます đuôi き -> 書いて.'
  },
  {
    o: 3,
    tag: 'Vてください',
    vi: 'Xin hãy mở cửa sổ ra.',
    hint: 'まどを あけて ください。',
    ja: '窓を開けてください。',
    kana: 'まどをあけてください。',
    exp: '開(あ)けます thuộc nhóm II -> 開けて.'
  },
  {
    o: 4,
    tag: 'Vてください',
    vi: 'Xin hãy bật điều hòa lên.',
    hint: 'エアコンを つけて ください。',
    ja: 'エアコンをつけてください。',
    kana: 'えあこんをつけてください。',
    exp: 'つけます thuộc nhóm II -> つけて.'
  },
  {
    o: 5,
    tag: 'Vてください',
    vi: 'Xin hãy rẽ phải ở đèn tín hiệu kia.',
    hint: 'あの しんごうを みぎへ まがって ください。',
    ja: 'あの信号を右へ曲がってください。',
    kana: 'あのしんごうをみぎへまがってください。',
    exp: '曲がります đuôi り -> 曲がって.'
  },
  {
    o: 6,
    tag: 'Vています (Đang diễn ra)',
    vi: 'Bây giờ trời đang mưa.',
    hint: 'いま あめが ふって います。',
    ja: '今雨が降っています。',
    kana: 'いまあめがふっています。',
    exp: '降ります -> 降っています (đang mưa).'
  },
  {
    o: 7,
    tag: 'Vています (Đang diễn ra)',
    vi: 'Anh Miller đang gọi điện thoại.',
    hint: 'ミラーさんは でんわを かけて います。',
    ja: 'ミラーさんは電話をかけています。',
    kana: 'みらーさんはでんわをかけています。',
    exp: 'かけます -> かけています.'
  },
  {
    o: 8,
    tag: 'Vています (Đang diễn ra)',
    vi: 'Bây giờ tôi đang học tiếng Nhật.',
    hint: 'いま にほんごを べんきょうして います。',
    ja: '今日本語を勉強しています。',
    kana: 'いまにほんごをべんきょうしています。',
    exp: '勉強します (Nhóm III) -> 勉強しています.'
  },
  {
    o: 9,
    tag: 'Vましょうか (Đề nghị giúp)',
    vi: 'Để tôi xách hành lý giúp anh nhé?',
    hint: 'にもつを もちましょうか。',
    ja: '荷物を持ちましょうか。',
    kana: 'にもつをもちましょうか。',
    exp: 'Vましょうか dùng khi chủ động đề nghị giúp đỡ ai.'
  },
  {
    o: 10,
    tag: 'Vましょうか',
    vi: 'Để tôi đón anh ở nhà ga nhé?',
    hint: 'えきまで むかえに いきましょうか。',
    ja: '駅まで迎えに行きましょうか。',
    kana: 'えきまでむかえにいきましょうか。',
    exp: '迎えに行きます + ましょうか.'
  },
  {
    o: 11,
    tag: 'Ngoại lệ 行きます',
    vi: 'Xin hãy đi thẳng con đường này.',
    hint: 'この みちを まっすぐ いって ください。',
    ja: 'この道をまっすぐ行ってください。',
    kana: 'このみちをまっすぐいってください。',
    exp: '行きます chia ngoại lệ thành いって.'
  },
  {
    o: 12,
    tag: 'Nhóm II đặc biệt',
    vi: 'Xin hãy cho tôi xem hộ chiếu.',
    hint: 'パスポートを みせて ください。',
    ja: 'パスポートを見せてください。',
    kana: 'ぱすぽーとをみせてください。',
    exp: '見せます -> 見せて.'
  },
  {
    o: 13,
    tag: 'Vてください',
    vi: 'Xin hãy chỉ cho tôi địa chỉ.',
    hint: 'じゅうしょを おしえて ください。',
    ja: '住所を教えてください。',
    kana: 'じゅうしょをおしえてください。',
    exp: '教えます -> 教えて.'
  },
  {
    o: 14,
    tag: 'Vています',
    vi: 'Chị Karina đang uống cà phê.',
    hint: 'カリナさんは コーヒーを のんで います。',
    ja: 'カリナさんはコーヒーを飲んでいます。',
    kana: 'かりなさんはこーひーをのんでいます。',
    exp: '飲みます đuôi み -> 飲んで.'
  },
  {
    o: 15,
    tag: 'Vてください',
    vi: 'Xin hãy nói chậm hơn một chút.',
    hint: 'もうすこし ゆっくり はなして ください。',
    ja: 'もう少しゆっくり話してください。',
    kana: 'もうすこしゆっくりはなしてください。',
    exp: '話します đuôi し -> 話して.'
  }
]);
