import type { GrammarKaiwaData } from '../../types/kaiwa';
import { CURATED_GRAMMAR_KAIWA_L18_B } from './grammar-kaiwa-l18-part2';

const CURATED_GRAMMAR_KAIWA_L18_A: Readonly<Record<string, GrammarKaiwaData>> = {
  'g18-1': {
    grammarId: 'g18-1',
    lessonId: 18,
    situationVi: 'Hỏi cách tra thể từ điển của động từ',
    turns: [
      {
        speaker: '佐藤',
        role: 'A',
        ja: '「運転します」の 辞書形は 何ですか。',
        kana: '「うんてんします」の じしょけいは なんですか。',
        vi: 'Thể từ điển của "unten shimasu" là gì vậy?',
        highlight: '辞書形'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'グループ3ですから、「運転する」です。',
        kana: 'ぐるーぷさんですから、「うんてんする」です。',
        vi: 'Vì là nhóm 3 nên là "unten suru".',
        highlight: '運転する'
      },
      {
        speaker: '佐藤',
        role: 'A',
        ja: 'じゃあ、「泳ぎます」と「借ります」は？',
        kana: 'じゃあ、「およぎます」と「かります」は？',
        vi: 'Vậy còn "oyogimasu" và "karimasu"?'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: '「泳ぐ」と「借りる」です。借りますは グループ2ですね。',
        kana: '「およぐ」と「かりる」です。かりますは ぐるーぷにですね。',
        vi: 'Là "oyogu" và "kariru". Karimasu thuộc nhóm 2 nhé.',
        highlight: '泳ぐ'
      }
    ],
    substitutions: ['書きます → 書く', '待ちます → 待つ', '帰ります → 帰る'],
    replyPrompt: {
      ja: '「洗います」の 辞書形は 何ですか。',
      vi: 'Thể từ điển của 「洗います」(rửa) là gì?',
      ideas: [
        {
          labelJa: '洗う (Nhóm I)',
          answerJa: '洗うです。',
          answerKana: 'あらうです。',
          answerVi: 'Là あらう (đổi い → う).'
        },
        {
          labelJa: '弾きます → 弾く',
          answerJa: '弾くです。',
          answerKana: 'ひくです。',
          answerVi: 'Là ひく (đổi き → く).'
        },
        {
          labelJa: '集めます → 集める',
          answerJa: '集めるです。',
          answerKana: 'あつめるです。',
          answerVi: 'Là あつめる (Nhóm II bỏ ます + る).'
        }
      ],
      tipVi:
        'Nhóm I đổi hàng い sang hàng う; Nhóm II bỏ ます thêm る; Nhóm III: します→する, きます→くる.'
    }
  },
  'g18-2': {
    grammarId: 'g18-2',
    lessonId: 18,
    situationVi: 'Nói về khả năng & thanh toán bằng thẻ',
    turns: [
      {
        speaker: '佐藤',
        role: 'A',
        ja: 'ミラーさんは 漢字を 読む ことが できますか。',
        kana: 'みらーさんは かんじを よむ ことが できますか。',
        vi: 'Anh Miller có thể đọc được chữ Hán không?',
        highlight: 'ことが できますか'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'はい、すこし 読む ことが できます。でも まだ 難しいです。',
        kana: 'はい、すこし よむ ことが できます。でも まだ むずかしいです。',
        vi: 'Vâng, tôi đọc được một chút. Nhưng vẫn còn khó.',
        highlight: 'ことが できます'
      },
      {
        speaker: '佐藤',
        role: 'A',
        ja: 'じゃ、ここで カードで 払う ことが できますか。',
        kana: 'じゃ、ここで かーどで はらう ことが できますか。',
        vi: 'Vậy ở đây có thể thanh toán bằng thẻ được không?',
        highlight: 'ことが できますか'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'いいえ、できません。現金で お願いします。',
        kana: 'いいえ、できません。げんきんで おねがいします。',
        vi: 'Không, không được ạ. Xin thanh toán bằng tiền mặt.'
      }
    ],
    substitutions: ['ピアノを 弾く', '車を 運転する', '古い 切手を 集める'],
    replyPrompt: {
      ja: '何か できる ことが ありますか。',
      vi: 'Bạn có thể làm được việc gì không?',
      ideas: [
        {
          labelJa: 'ピアノを 弾く',
          answerJa: 'はい、ピアノを ひく ことが できます。',
          answerKana: 'はい、ぴあのを ひく ことが できます。',
          answerVi: 'Vâng, tôi có thể chơi đàn piano.'
        },
        {
          labelJa: '車を 運転する',
          answerJa: 'はい、車を うんてんする ことが できます。',
          answerKana: 'はい、くるまを うんてんする ことが できます。',
          answerVi: 'Vâng, tôi có thể lái xe ô tô.'
        },
        {
          labelJa: '漢字を 読む',
          answerJa: 'はい、漢字を よむ ことが できます。',
          answerKana: 'はい、かんじを よむ ことが できます。',
          answerVi: 'Vâng, tôi có thể đọc chữ Hán.'
        },
        {
          labelJa: '歌を 歌う',
          answerJa: 'はい、歌を うたう ことが できます。',
          answerKana: 'はい、うたを うたう ことが できます。',
          answerVi: 'Vâng, tôi có thể hát.'
        }
      ],
      tipVi: 'Động từ nối với ことが できます phải bỏ ます về thể từ điển (弾きます → 弾く).'
    }
  },
  'g18-3': {
    grammarId: 'g18-3',
    lessonId: 18,
    situationVi: 'Trò chuyện về sở thích cá nhân',
    turns: [
      {
        speaker: '先生',
        role: 'A',
        ja: 'サントスさんの 趣味は 何ですか。',
        kana: 'さんとすさんの しゅみは なんですか。',
        vi: 'Sở thích của anh Santos là gì?',
        highlight: '趣味は'
      },
      {
        speaker: 'サントス',
        role: 'B',
        ja: 'わたしの 趣味は 写真を 撮る ことです。',
        kana: 'わたしの しゅみは しゃしんを とる ことです。',
        vi: 'Sở thích của tôi là chụp ảnh.',
        highlight: '撮る こと'
      },
      {
        speaker: '先生',
        role: 'A',
        ja: 'へえ、それは おもしろいですね。とくに 何を 撮りますか。',
        kana: 'へえ、それは おもしろいですね。とくに なにを とりますか。',
        vi: 'Thế á, hay thật nhỉ! Đặc biệt anh hay chụp gì?'
      },
      {
        speaker: 'サントス',
        role: 'B',
        ja: '動物や 古い お寺を 撮ります。',
        kana: 'どうぶつや ふるい おてらを とります。',
        vi: 'Tôi hay chụp động vật và chùa cổ.'
      }
    ],
    substitutions: ['古い 切手を 集める', '映画を 見る', '日記を 書く'],
    replyPrompt: {
      ja: 'あなたの 趣味は 何ですか。',
      vi: 'Sở thích của bạn là gì?',
      ideas: [
        {
          labelJa: '映画を 見る',
          answerJa: 'わたしの 趣味は 映画を みる ことです。',
          answerKana: 'わたしの しゅみは えいがを みる ことです。',
          answerVi: 'Sở thích của tôi là xem phim.'
        },
        {
          labelJa: '切手を 集める',
          answerJa: 'わたしの 趣味は 古い 切手を あつめる ことです。',
          answerKana: 'わたしの しゅみは ふるい きってを あつめる ことです。',
          answerVi: 'Sở thích của tôi là sưu tầm tem cũ.'
        },
        {
          labelJa: '日記を 書く',
          answerJa: 'わたしの 趣味は 日記を かく ことです。',
          answerKana: 'わたしの しゅみは にっきを かく ことです。',
          answerVi: 'Sở thích của tôi là viết nhật ký.'
        }
      ],
      tipVi: 'Danh từ hóa hành động sở thích dùng V(từ điển) + こと です.'
    }
  }
};

export const CURATED_GRAMMAR_KAIWA_L18: Readonly<Record<string, GrammarKaiwaData>> = {
  ...CURATED_GRAMMAR_KAIWA_L18_A,
  ...CURATED_GRAMMAR_KAIWA_L18_B
};
