import type { GrammarKaiwaData } from '../../types/kaiwa';

export const CURATED_GRAMMAR_KAIWA_L18_B: Readonly<Record<string, GrammarKaiwaData>> = {
  'g18-4': {
    grammarId: 'g18-4',
    lessonId: 18,
    situationVi: 'Thói quen trước khi đi ngủ & trước bữa ăn',
    turns: [
      {
        speaker: '山田',
        role: 'A',
        ja: 'ミラーさんは 寝る 前に、何を しますか。',
        kana: 'みらーさんは ねる まえに、なにを しますか。',
        vi: 'Trước khi ngủ anh Miller làm gì?',
        highlight: '寝る 前に'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'いつも 日記を 書きます。ときどき 本も 読みます。',
        kana: 'いつも にっきを かきます。ときどき ほんも よみます。',
        vi: 'Tôi luôn viết nhật ký. Thỉnh thoảng tôi cũng đọc sách.'
      },
      {
        speaker: '山田',
        role: 'A',
        ja: '日本へ 来る 前に、日本語を 勉強しましたか。',
        kana: 'にほんへ くる まえに、にほんごを べんきょうしましたか。',
        vi: 'Trước khi đến Nhật anh đã học tiếng Nhật chưa?',
        highlight: '来る 前に'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'はい、3か月 前に 勉強を 始めました。',
        kana: 'はい、さんかげつ まえに べんきょうを はじめました。',
        vi: 'Vâng, tôi bắt đầu học cách đây 3 tháng.',
        highlight: '前に'
      }
    ],
    substitutions: ['食事の 前に', '出かける 前に', 'ホテルを 予約する 前に'],
    replyPrompt: {
      ja: 'きのう 寝る 前に、何を しましたか。',
      vi: 'Hôm qua trước khi đi ngủ bạn đã làm gì?',
      ideas: [
        {
          labelJa: '日記を 書きました',
          answerJa: '寝る まえに、日記を かきました。',
          answerKana: 'ねる まえに、にっきを かきました。',
          answerVi: 'Trước khi ngủ tôi đã viết nhật ký.'
        },
        {
          labelJa: '歯を みがきました',
          answerJa: '寝る まえに、はを みがきました。',
          answerKana: 'ねる まえに、はを みがきました。',
          answerVi: 'Trước khi ngủ tôi đã đánh răng.'
        },
        {
          labelJa: '音楽を 聞きました',
          answerJa: '寝る まえに、おんがくを ききました。',
          answerKana: 'ねる まえに、おんがくを ききました。',
          answerVi: 'Trước khi ngủ tôi đã nghe nhạc.'
        }
      ],
      tipVi: 'Dù vế 2 ở quá khứ, động từ trước 前に luôn giữ nguyên dạng từ điển Vる.'
    }
  },
  'g18-5': {
    grammarId: 'g18-5',
    lessonId: 18,
    situationVi: 'Than phiền chuyện khó làm nhanh',
    turns: [
      {
        speaker: 'ミラー',
        role: 'A',
        ja: '漢字を なかなか 覚える ことが できません。',
        kana: 'かんじを なかなか おぼえる ことが できません。',
        vi: 'Chữ Hán mãi mà tôi không nhớ nổi.',
        highlight: 'なかなか'
      },
      {
        speaker: '佐藤',
        role: 'B',
        ja: 'そうですか。毎日 すこしずつ 書いて みて ください。',
        kana: 'そうですか。まいにち すこしずつ かいて みて ください。',
        vi: 'Vậy à. Mỗi ngày thử viết một chút xem sao.'
      },
      {
        speaker: 'ミラー',
        role: 'A',
        ja: 'はい。あ、バスも なかなか 来ませんね。',
        kana: 'はい。あ、ばすも なかなか きませんね。',
        vi: 'Vâng. À, xe buýt cũng mãi chưa tới nhỉ.',
        highlight: 'なかなか'
      },
      {
        speaker: '佐藤',
        role: 'B',
        ja: 'ほんとうですね。タクシーに 乗りましょうか。',
        kana: 'ほんとうですね。たくしーに のりましょうか。',
        vi: 'Đúng thật đấy. Mình bắt taxi nhé?'
      }
    ],
    substitutions: [
      '馬を 見る ことが できません',
      '新聞を 読む ことが できません',
      'バスが 来ません'
    ],
    replyPrompt: {
      ja: '日本語の 勉強で、難しい ことは 何ですか。',
      vi: 'Khi học tiếng Nhật, điều gì mãi khó thực hiện với bạn?',
      ideas: [
        {
          labelJa: '漢字を 覚える',
          answerJa: '漢字を なかなか おぼえる ことが できません。',
          answerKana: 'かんじを なかなか おぼえる ことが できません。',
          answerVi: 'Mãi mà tôi không nhớ được chữ Hán.'
        },
        {
          labelJa: '新聞を 読む',
          answerJa: '新聞を なかなか よむ ことが できません。',
          answerKana: 'しんぶんを なかなか よむ ことが できません。',
          answerVi: 'Mãi mà tôi khó đọc được báo.'
        }
      ],
      tipVi: 'なかなか luôn đi kèm động từ thể phủ định (〜ません / 〜ことが できません).'
    }
  },
  'g18-6': {
    grammarId: 'g18-6',
    lessonId: 18,
    situationVi: 'Bày tỏ mong muốn và mời bạn nhiệt tình',
    turns: [
      {
        speaker: '佐藤',
        role: 'A',
        ja: 'ミラーさんは 北海道へ 行った ことが ありますか。',
        kana: 'みらーさんは ほっかいどうへ いった ことが ありますか。',
        vi: 'Anh Miller đã từng đi Hokkaido chưa?'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'いいえ、まだです。ぜひ 行きたいです！',
        kana: 'いいえ、まだです。ぜひ いきたいです！',
        vi: 'Chưa, tôi nhất định muốn đi!',
        highlight: 'ぜひ'
      },
      {
        speaker: '佐藤',
        role: 'A',
        ja: '暇な とき、ぜひ うちへ 遊びに 来て ください。',
        kana: 'ひまな とき、ぜひ うちへ あそびに きて ください。',
        vi: 'Khi nào rảnh, nhất định hãy đến nhà tôi chơi nhé.',
        highlight: 'ぜひ'
      },
      {
        speaker: 'ミラー',
        role: 'B',
        ja: 'ありがとうございます。ぜひ 行きます！',
        kana: 'ありがとうございます。ぜひ いきます！',
        vi: 'Cảm ơn anh. Nhất định tôi sẽ đến!'
      }
    ],
    substitutions: ['日本の お祭りを 見たいです', 'うちへ 来て ください', '写真を 撮りたいです'],
    replyPrompt: {
      ja: '今度、一緒に 映画を 見ませんか。',
      vi: 'Lần tới cùng đi xem phim nhé?',
      ideas: [
        {
          labelJa: 'ぜひ 行きたいです',
          answerJa: 'ええ、ぜひ いきたいです！',
          answerKana: 'ええ、ぜひ いきたいです！',
          answerVi: 'Vâng, nhất định tôi muốn đi!'
        },
        {
          labelJa: 'ぜひ お願いします',
          answerJa: 'ありがとうございます。ぜひ おねがいします。',
          answerKana: 'ありがとうございます。ぜひ おねがいします。',
          answerVi: 'Cảm ơn, nhất định nhờ bạn nhé.'
        }
      ],
      tipVi: 'ぜひ thường kết hợp với mong muốn (〜たいです) hoặc lời mời (〜てください).'
    }
  }
};
