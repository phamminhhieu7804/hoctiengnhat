import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildListeningQueue,
  checkListeningAnswer,
  isInstantListeningMatch
} from '../src/core/vocab/vocab-listening';
import { LessonVocabStepPanel } from '../src/features/lessons/LessonVocabStepPanel';
import { VocabListeningOverlay } from '../src/features/lessons/VocabListeningOverlay';
import { createInitialDatabaseState } from '../src/storage/defaults';
import type { VocabItem } from '../src/types/vocab';

const SAMPLE_VOCAB: readonly VocabItem[] = [
  {
    id: 'v1-1',
    lessonId: 1,
    order: 1,
    kana: 'がくせい',
    kanji: '学生',
    altJapanese: [],
    meaningVi: 'học sinh, sinh viên',
    acceptedMeaningsVi: ['học sinh', 'sinh viên']
  },
  {
    id: 'v1-2',
    lessonId: 1,
    order: 2,
    kana: 'せんせい',
    kanji: '先生',
    altJapanese: [],
    meaningVi: 'giáo viên',
    acceptedMeaningsVi: ['giáo viên']
  }
];

function stubSpeech() {
  const speak = vi.fn();
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: { cancel: vi.fn(), speak }
  });
  Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', {
    configurable: true,
    value: vi.fn().mockImplementation((text: string) => ({ text, lang: '', rate: 1 }))
  });
  return speak;
}

describe('vocab-listening core helpers', () => {
  it('grades kana, kanji, and romaji accurately and preserves queue size', () => {
    const word = SAMPLE_VOCAB[0];
    expect(buildListeningQueue(SAMPLE_VOCAB, false).map((w) => w.id)).toEqual(['v1-1', 'v1-2']);
    expect(buildListeningQueue(SAMPLE_VOCAB, true)).toHaveLength(2);
    expect(checkListeningAnswer('がくせい', word, false).isCorrect).toBe(true);
    expect(checkListeningAnswer('学生', word, false).isCorrect).toBe(true);
    expect(checkListeningAnswer('gakusei', word, true).isCorrect).toBe(true);
    expect(checkListeningAnswer('せんせい', word, false).isCorrect).toBe(false);
    expect(isInstantListeningMatch('がく', word, false)).toBe(false);
    expect(isInstantListeningMatch('がくせい', word, false)).toBe(true);
  });
});

describe('VocabListeningOverlay manual check', () => {
  beforeEach(() => {
    stubSpeech();
  });

  it('shows wrong feedback on manual Kiểm tra and allows retry and summary', () => {
    render(<VocabListeningOverlay lessonId={1} vocab={[SAMPLE_VOCAB[0]]} romajiEnabled={true} autoPlayAudio={false} onClose={vi.fn()} />);
    fireEvent.change(screen.getByPlaceholderText(/わたし hoặc watashi/i), { target: { value: 'まちがい' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kiểm tra' }));
    expect(screen.getByText(/Chưa đúng/i)).toBeInTheDocument();
    expect(screen.getByText('学生')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Gõ lại' }));
    fireEvent.change(screen.getByPlaceholderText(/わたし hoặc watashi/i), { target: { value: 'gakusei' } });
    expect(screen.getByText(/Chính xác!/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Xem kết quả' }));
    expect(screen.getByText('0/1')).toBeInTheDocument();
  });
});

describe('LessonVocabStepPanel integration', () => {
  beforeEach(() => {
    stubSpeech();
  });

  it('auto-detects exact match and opens from lesson vocab step', () => {
    render(<LessonVocabStepPanel lessonId={1} db={createInitialDatabaseState()} progress={undefined} vocab={SAMPLE_VOCAB} direction="ja-to-vi" shuffle={false} showKanji={true} onChangeDirection={vi.fn()} onToggleShuffle={vi.fn()} onToggleKanji={vi.fn()} onStartChunk={vi.fn()} onStartFullLesson={vi.fn()} onJumpKanjiSection={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /Nghe & gõ từ vựng/i }));
    expect(screen.getByRole('dialog', { name: /Nghe và gõ từ vựng Bài 1/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Nghe từ vựng' }));
    fireEvent.click(screen.getByRole('button', { name: /Gợi ý nghĩa Việt/i }));
    const isFirstStudent = screen.getByText(/Nghĩa:/i).textContent?.includes('học sinh');
    fireEvent.change(screen.getByPlaceholderText(/わたし hoặc watashi/i), { target: { value: isFirstStudent ? 'がくせい' : 'せんせい' } });
    expect(screen.getByText(/Chính xác!/i)).toBeInTheDocument();
  });
});
