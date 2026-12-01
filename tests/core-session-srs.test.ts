import { describe, expect, it } from 'vitest';
import { buildVocabChunks } from '../src/core/session/chunk-builder';
import {
  advanceOrResetSession,
  createStudySession,
  submitSessionAnswer,
  toggleSessionKanji
} from '../src/core/session/session-machine';
import { shuffleArray } from '../src/core/session/shuffle';
import { calculateLessonMastery } from '../src/core/srs/mastery-calculator';
import { isVocabDueForReview, updateVocabSrs } from '../src/core/srs/srs-scheduler';
import type { VocabItem } from '../src/types/vocab';

function makeVocabList(count: number): VocabItem[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `l1-${idx + 1}`,
    lessonId: 1,
    order: idx + 1,
    kana: `ことば${idx + 1}`,
    kanji: `言葉${idx + 1}`,
    altJapanese: [],
    meaningVi: `nghĩa ${idx + 1}`,
    acceptedMeaningsVi: [`nghĩa ${idx + 1}`]
  }));
}

describe('chunk-builder & shuffle', () => {
  it('splits 28 items into groups of 10, 10, and 8', () => {
    const chunks = buildVocabChunks(makeVocabList(28));
    expect(chunks).toHaveLength(3);
    expect(chunks.map((c) => c.items.length)).toEqual([10, 10, 8]);
  });

  it('shuffles without mutating input array', () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(original, () => 0.25);
    expect(original).toEqual([1, 2, 3, 4, 5]);
    expect(shuffled).toHaveLength(5);
    expect(shuffled.sort()).toEqual(original);
  });
});

describe('session-machine advance flow', () => {
  it('toggles kanji visibility and advances on correct answers', () => {
    const items = makeVocabList(2);
    let state = createStudySession({
      lessonId: 1,
      chunkIndex: 0,
      mode: 'chunk',
      direction: 'ja-to-vi',
      shuffle: false,
      showKanji: true,
      items
    });
    state = toggleSessionKanji(state);
    expect(state.showKanji).toBe(false);
    state = advanceOrResetSession(submitSessionAnswer(state, 'nghĩa 1'));
    expect(state.currentIndex).toBe(1);
    state = advanceOrResetSession(submitSessionAnswer(state, 'nghĩa 2'));
    expect(state.status).toBe('completed');
  });
});

describe('session-machine zero-mistake rule', () => {
  it('resets the entire session to card 0 when any word is answered wrong', () => {
    const items = makeVocabList(3);
    let state = createStudySession({
      lessonId: 1,
      chunkIndex: 0,
      mode: 'chunk',
      direction: 'ja-to-vi',
      shuffle: false,
      showKanji: true,
      items
    });
    state = advanceOrResetSession(submitSessionAnswer(state, 'nghĩa 1'));
    expect(state.currentIndex).toBe(1);
    state = submitSessionAnswer(state, 'sai hoàn toàn');
    expect(state.status).toBe('revealed-wrong');
    expect(state.wrongVocabIds).toEqual(['l1-2']);
    state = advanceOrResetSession(state);
    expect(state.currentIndex).toBe(0);
    expect(state.status).toBe('prompting');
    expect(state.resetCount).toBe(1);
  });
});

describe('SRS & Mastery', () => {
  it('progresses intervals 1 -> 3 -> 7 days and resets to 0 on mistake', () => {
    const now = 1_700_000_000_000;
    let p = updateVocabSrs(undefined, 'l1-1', true, 'ja-to-vi', now);
    expect(p.intervalDays).toBe(1);
    p = updateVocabSrs(p, 'l1-1', true, 'ja-to-vi', now);
    expect(p.intervalDays).toBe(3);
    expect(isVocabDueForReview(p, now + 4 * 86_400_000)).toBe(true);
    p = updateVocabSrs(p, 'l1-1', false, 'ja-to-vi', now);
    expect(p.srsLevel).toBe(0);
    expect(p.intervalDays).toBe(0);
    expect(p.mistakeCount).toBe(1);
  });

  it('calculates lesson mastery percentage accurately', () => {
    const items = makeVocabList(10);
    const summary = calculateLessonMastery(
      1,
      items,
      {},
      {
        lessonId: 1,
        passedChunksJaToVi: [0],
        passedChunksViToJa: [0],
        passedFullLesson: true,
        passedKanji: true,
        passedSentenceIds: ['s1', 's2']
      },
      2
    );
    expect(summary.percent).toBe(100);
  });
});
