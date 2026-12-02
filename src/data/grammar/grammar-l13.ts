import type { GrammarPoint } from '../../types/curriculum';

export const GRAMMAR_L13: readonly GrammarPoint[] = [
  {
    id: 'g13-1',
    pattern: 'N が 欲しいです (ほしいです)',
    meaningVi: 'Muốn có N (Đồ vật / Người)',
    explanationVi:
      'Diễn tả mong muốn sở hữu của bản thân người nói (hoặc hỏi người nghe). 欲しい là tính từ đuôi い nên chia phủ định là ほしくないです, quá khứ là ほしかったです. Đối tượng mong muốn đi kèm trợ từ が.',
    examples: [
      {
        ja: 'わたしは 新しい 車が ほしいです。',
        kana: 'わたしは あたらしい くるまが ほしいです。',
        vi: 'Tôi muốn có một chiếc xe hơi mới.'
      },
      {
        ja: '子どもが ほしいですか。― いいえ、今は ほしくないです。',
        kana: 'こどもが ほしいですか。― いいえ、いまは ほしくないです。',
        vi: 'Bạn có muốn có con không? — Không, bây giờ tôi chưa muốn.'
      },
      {
        ja: 'いま いちばん 何が ほしいですか。― お金と 時間が ほしいです。',
        kana: 'いま いちばん なにが ほしいですか。― おかねと じかんが ほしいです。',
        vi: 'Bây giờ bạn muốn có gì nhất? — Tôi muốn có tiền và thời gian.'
      }
    ],
    drill: {
      promptJa: 'わたしは 広い 部屋（　） ほしいです。',
      promptVi: 'Tôi muốn có một căn phòng rộng.',
      options: ['を', 'が', 'に', 'で'],
      correctIndex: 1,
      hintVi: 'Đối tượng mong muốn sở hữu trước ほしい luôn đi với trợ từ が.'
    }
  },
  {
    id: 'g13-2',
    pattern: 'V (bỏ ます) + たいです',
    meaningVi: 'Muốn làm hành động V',
    explanationVi:
      'Động từ bỏ ます cộng thêm たいです diễn tả mong muốn thực hiện hành động của người nói (chia như tính từ đuôi い: 〜たくないです / 〜たかったです). Tân ngữ có thể dùng が hoặc を; các trợ từ khác (へ, に, で) giữ nguyên.',
    examples: [
      {
        ja: 'わたしは 沖縄へ 行きたいです。',
        kana: 'わたしは おきなわへ いきたいです。',
        vi: 'Tôi muốn đi Okinawa.'
      },
      {
        ja: 'てんぷらを（が） 食べたいです。',
        kana: 'てんぷらを（が） たべたいです。',
        vi: 'Tôi muốn ăn món Tempura.'
      },
      {
        ja: 'きょうは 疲れたから、何も したくないです。',
        kana: 'きょうは つかれたから、なにも したくないです。',
        vi: 'Hôm nay mệt rồi nên tôi không muốn làm gì cả.'
      }
    ],
    drill: {
      promptJa: '今晩は 早く うちへ （　）。',
      promptVi: 'Tối nay tôi muốn về nhà sớm.',
      options: ['帰りますたいです', '帰りたいです', '帰ってたいです', '帰るたいです'],
      correctIndex: 1,
      hintVi: 'Lấy động từ thể ます bỏ ます (帰り) rồi gắn thẳng たいです.'
    }
  },
  {
    id: 'g13-3',
    pattern: '[Địa điểm] へ [V bỏ ます / N] に 行きます / 来ます / 帰ります',
    meaningVi: 'Đi / Đến / Về [Địa điểm] để làm gì',
    explanationVi:
      'Trợ từ に đứng sau động từ thể ます (bỏ ます) hoặc danh từ hành động (買い物, 見物, 食事) để chỉ mục đích của hành động di chuyển (行きます, 来ます, 帰ります).',
    examples: [
      {
        ja: '神戸へ インド料理を 食べに 行きます。',
        kana: 'こうべへ いんどりょうりを たべに いきます。',
        vi: 'Tôi đi Kobe để ăn món Ấn Độ.'
      },
      {
        ja: 'デパートへ 買い物に 行きました。',
        kana: 'でぱーとへ かいものに いきました。',
        vi: 'Tôi đã đi trung tâm thương mại để mua sắm.'
      },
      {
        ja: '日本へ 経済の 勉強に 来ました。',
        kana: 'にほんへ けいざいの べんきょうに きました。',
        vi: 'Tôi đã đến Nhật Bản để học kinh tế.'
      }
    ],
    drill: {
      promptJa: '美術館へ 日本の 絵を （　） 行きます。',
      promptVi: 'Tôi đi bảo tàng mỹ thuật để xem tranh Nhật Bản.',
      options: ['見ますに', '見てに', '見に', '見るに'],
      correctIndex: 2,
      hintVi: 'Lấy động từ 見ます bỏ ます thành 見 rồi thêm trợ từ chỉ mục đích に.'
    }
  },
  {
    id: 'g13-4',
    pattern: 'どこか / 何か',
    meaningVi: 'Đâu đó / Cái gì đó (Phiếm chỉ)',
    explanationVi:
      'Kết hợp nghi vấn từ với か tạo thành từ phiếm chỉ: どこか (nơi nào đó), 何か (cái gì đó). Lưu ý các trợ từ へ và を thường được lược bỏ sau どこか và 何か.',
    examples: [
      {
        ja: '冬休みは どこか 行きましたか。― ええ、北海道へ 行きました。',
        kana: 'ふゆやすみは どこか いきましたか。― ええ、ほっかいどうへ いきました。',
        vi: 'Kỳ nghỉ đông bạn có đi đâu đó không? — Có, tôi đã đi Hokkaido.'
      },
      {
        ja: 'のどが 渇きましたから、何か 飲みたいです。',
        kana: 'のどが かわきましたから、なにか のみたいです。',
        vi: 'Vì khát nước nên tôi muốn uống cái gì đó.'
      },
      {
        ja: 'あした どこか 遊びに 行きませんか。',
        kana: 'あした どこか あそびに いきませんか。',
        vi: 'Ngày mai đi đâu đó chơi không?'
      }
    ],
    drill: {
      promptJa: 'おなかが すきましたから、（　） 食べましょう。',
      promptVi: 'Vì đói bụng rồi nên chúng ta ăn cái gì đó đi.',
      options: ['何も', '何か', 'どこか', 'だれか'],
      correctIndex: 1,
      hintVi: 'Câu khẳng định/rủ rê "cái gì đó" dùng 何か (không dùng 何も vốn đi với phủ định).'
    }
  },
  {
    id: 'g13-5',
    pattern: 'ご〜 (Tiền tố kính trọng)',
    meaningVi: 'Thêm ご trước danh từ Hán-Nhật',
    explanationVi:
      'Bên cạnh お (thường đi với từ thuần Nhật), tiền tố ご gắn trước một số từ gốc Hán (ご主人, ご家族, ご注文) để biểu thị sự trang trọng với người nghe.',
    examples: [
      {
        ja: 'ご注文は どちらに なさいますか。',
        kana: 'ごちゅうもんは どちらに なさいますか。',
        vi: 'Quý khách muốn gọi món nào ạ?'
      },
      {
        ja: 'ご家族は どちらに いらっしゃいますか。',
        kana: 'ごかぞくは どちらに いらっしゃいますか。',
        vi: 'Gia đình anh đang ở đâu ạ?'
      },
      {
        ja: 'ご主人は どんな 仕事を して いますか。',
        kana: 'ごしゅじんは どんな しごとを して いますか。',
        vi: 'Chồng chị làm công việc gì thế ạ?'
      }
    ],
    drill: {
      promptJa: 'Từ nào sau đây đi đúng với tiền tố lịch sự 「ご〜」?',
      promptVi: 'Nhận biết từ Hán-Nhật đi với ご vs thuần Nhật đi với お.',
      options: ['ごなまえ', 'ごかぞく', 'ごみやげ', 'ごちゃ'],
      correctIndex: 1,
      hintVi: 'ご家族 (gia đình Hán-Nhật) đi với ご; お名前・おみやげ・お茶 đi với お.'
    }
  }
];
