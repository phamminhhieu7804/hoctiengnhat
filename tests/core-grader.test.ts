import { describe, expect, it } from 'vitest';
import { gradeJapaneseSentence, gradeJapaneseVocab } from '../src/core/grader/grade-japanese';
import { gradeVietnameseMeaning } from '../src/core/grader/grade-meaning';
import { normalizeJapanese, normalizeVietnamese } from '../src/core/grader/normalize';
import { romajiToHiragana } from '../src/core/grader/romaji-to-kana';
import type { TranslationSentence } from '../src/types/sentence';
import type { VocabItem } from '../src/types/vocab';

const sampleVocab: VocabItem = {
  id: 'l1-10',
  lessonId: 1,
  order: 10,
  kana: 'がくせい',
  kanji: '学生',
  altJapanese: [],
  meaningVi: 'học sinh, sinh viên',
  acceptedMeaningsVi: ['học sinh', 'sinh viên', 'học sinh sinh viên']
};

const sampleWithNote: VocabItem = {
  id: 'l1-8',
  lessonId: 1,
  order: 8,
  kana: 'せんせい',
  kanji: '先生',
  altJapanese: [],
  meaningVi: 'thầy/cô (không dùng khi giới thiệu về nghề giáo viên của chính mình)',
  acceptedMeaningsVi: ['thầy', 'cô', 'thầy cô', 'giáo viên']
};

const sampleSentence: TranslationSentence = {
  id: 's1-1',
  lessonId: 1,
  order: 1,
  grammarTag: 'N1 は N2 です',
  promptVi: 'Tôi là sinh viên.',
  hintVi: 'わたし は がくせい です。',
  canonicalJa: '私は学生です。',
  canonicalKana: 'わたしはがくせいです。',
  acceptedJa: ['わたしは学生です', '私はがくせいです'],
  explanationVi: 'は đánh dấu chủ đề, です kết thúc câu khẳng định lịch sự.'
};

describe('normalize & romaji', () => {
  it('normalizes Vietnamese while preserving diacritics', () => {
    expect(normalizeVietnamese('  Học Sinh (ghi chú)! ')).toBe('học sinh');
    expect(normalizeJapanese(' 私は　学生です。 ')).toBe('私は学生です');
  });

  it('converts Romaji including double consonants and n', () => {
    expect(romajiToHiragana('sensei')).toBe('せんせい');
    expect(romajiToHiragana('kippu')).toBe('きっぷ');
    expect(romajiToHiragana("kon'ban")).toBe('こんばん');
    expect(romajiToHiragana('ko-hi-')).toBe('こーひー');
  });
});

describe('gradeVietnameseMeaning', () => {
  it('accepts individual synonyms and ignores parenthetical textbook notes', () => {
    expect(gradeVietnameseMeaning('sinh viên', sampleVocab).isCorrect).toBe(true);
    expect(gradeVietnameseMeaning('Học sinh', sampleVocab).isCorrect).toBe(true);
    expect(gradeVietnameseMeaning('thầy', sampleWithNote).isCorrect).toBe(true);
    expect(gradeVietnameseMeaning('cô', sampleWithNote).isCorrect).toBe(true);
  });

  it('rejects wrong diacritics or wrong meaning', () => {
    expect(gradeVietnameseMeaning('sinh vien', sampleVocab).isCorrect).toBe(false);
    expect(gradeVietnameseMeaning('bác sĩ', sampleVocab).isCorrect).toBe(false);
    expect(gradeVietnameseMeaning('   ', sampleVocab).isCorrect).toBe(false);
  });
});

describe('gradeJapaneseVocab & gradeJapaneseSentence', () => {
  it('accepts kana, kanji, and romaji mode for vocab', () => {
    expect(gradeJapaneseVocab('がくせい', sampleVocab).isCorrect).toBe(true);
    expect(gradeJapaneseVocab('学生', sampleVocab).isCorrect).toBe(true);
    expect(gradeJapaneseVocab('gakusei', sampleVocab, true).isCorrect).toBe(true);
    expect(gradeJapaneseVocab('sensei', sampleVocab, true).isCorrect).toBe(false);
  });

  it('grades translation sentences across kana, kanji, and romaji', () => {
    expect(gradeJapaneseSentence('私は学生です。', sampleSentence).isCorrect).toBe(true);
    expect(gradeJapaneseSentence('わたしはがくせいです', sampleSentence).isCorrect).toBe(true);
    expect(gradeJapaneseSentence('watashi ha gakusei desu', sampleSentence, true).isCorrect).toBe(
      true
    );
    expect(gradeJapaneseSentence('わたしはいしゃです', sampleSentence).isCorrect).toBe(false);
  });
});
