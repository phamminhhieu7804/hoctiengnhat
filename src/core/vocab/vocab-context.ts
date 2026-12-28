import { getLessonGuide } from '../../data/guides';
import { KANJI_MAP } from '../../data/kanji';
import { getSentencesByLesson } from '../../data/sentences';
import type { VocabItem } from '../../types/vocab';

export interface VocabHanVietBreakdown {
  readonly full: string;
  readonly chars: readonly { char: string; hanViet: string; meaningVi: string }[];
}

export interface VocabContextExample {
  readonly ja: string;
  readonly kana?: string;
  readonly vi: string;
  readonly sourceLabel: string;
}

/**
 * Resolves Han-Viet readings for each Kanji character inside a vocabulary word.
 */
export function getVocabHanVietBreakdown(kanjiText: string | null): VocabHanVietBreakdown | null {
  if (!kanjiText) return null;
  const chars: { char: string; hanViet: string; meaningVi: string }[] = [];
  for (const ch of kanjiText) {
    const entry = KANJI_MAP.get(ch);
    if (entry?.hanViet) {
      chars.push({
        char: ch,
        hanViet: entry.hanViet,
        meaningVi: entry.meaningVi
      });
    }
  }
  if (chars.length === 0) return null;
  return {
    full: chars.map((c) => c.hanViet).join(' '),
    chars
  };
}

/**
 * Finds a real example sentence from the word's own lesson grammar examples or translation bank.
 */
export function findVocabContextExample(vocab: VocabItem): VocabContextExample | null {
  const keys = [vocab.kanji, vocab.kana]
    .filter((x): x is string => Boolean(x))
    .map((x) =>
      x
        .replace(/[〜~。]/g, '')
        .replace(/(ます|します|です)$/u, '')
        .trim()
    )
    .filter((x) => x.length >= 2);
  if (keys.length === 0) return null;

  const guide = getLessonGuide(vocab.lessonId);
  if (guide) {
    for (const gp of guide.grammarPoints) {
      for (const ex of gp.examples) {
        if (keys.some((k) => ex.ja.includes(k) || (ex.kana?.includes(k) ?? false))) {
          return {
            ja: ex.ja,
            kana: ex.kana,
            vi: ex.vi,
            sourceLabel: `Ví dụ trong Bài ${vocab.lessonId}`
          };
        }
      }
    }
  }
  const sents = getSentencesByLesson(vocab.lessonId);
  for (const s of sents) {
    if (keys.some((k) => s.canonicalJa.includes(k) || s.canonicalKana.includes(k))) {
      return {
        ja: s.canonicalJa,
        kana: s.canonicalKana,
        vi: s.promptVi,
        sourceLabel: `Câu dịch Bài ${vocab.lessonId}`
      };
    }
  }
  return null;
}
